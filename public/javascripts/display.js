(function () {
  const socket = io();
  const i18n = window.ClinicI18n;
  const t = i18n.t;

  let soundEnabled = false;
  let audioCtx = null;
  let lastServingTicket = null;
  let lastQueue = { items: [], current: null };
  let connectionState = 'connecting';

  const els = {
    connection: document.getElementById('displayConnection'),
    connectionLabel: document.getElementById('displayConnectionLabel'),
    langToggleBtn: document.getElementById('langToggleBtn'),
    liveClock: document.getElementById('liveClock'),
    soundToggleBtn: document.getElementById('soundToggleBtn'),
    soundToggleLabel: document.getElementById('soundToggleLabel'),
    soundMuteLine1: document.getElementById('soundMuteLine1'),
    soundMuteLine2: document.getElementById('soundMuteLine2'),
    servingStage: document.getElementById('servingStage'),
    stageEmpty: document.getElementById('stageEmpty'),
    stageActive: document.getElementById('stageActive'),
    stageTicket: document.getElementById('stageTicket'),
    stageName: document.getElementById('stageName'),
    stageReason: document.getElementById('stageReason'),
    waitingCount: document.getElementById('waitingCount'),
    upNextList: document.getElementById('upNextList'),
    upNextEmpty: document.getElementById('upNextEmpty'),
  };

  function updateClock() {
    els.liveClock.textContent = i18n.formatClock(new Date());
  }

  function updateConnectionLabel() {
    if (connectionState === 'online') {
      els.connection.dataset.state = 'online';
      els.connectionLabel.textContent = t('live');
    } else if (connectionState === 'offline') {
      els.connection.dataset.state = 'offline';
      els.connectionLabel.textContent = t('disconnected');
    } else if (connectionState === 'reconnecting') {
      els.connection.dataset.state = 'connecting';
      els.connectionLabel.textContent = t('reconnecting');
    } else {
      els.connection.dataset.state = 'connecting';
      els.connectionLabel.textContent = t('connecting');
    }
  }

  function updateSoundLabel() {
    els.soundToggleLabel.textContent = soundEnabled ? t('chimeOn') : t('chimeOff');
  }

  function playChime() {
    if (!soundEnabled) return;
    try {
      const AudioContextClass = window.AudioContext || window.webkitAudioContext;
      if (!audioCtx) audioCtx = new AudioContextClass();
      if (audioCtx.state === 'suspended') audioCtx.resume();

      const now = audioCtx.currentTime;
      const notes = [659.25, 880]; // E5 -> A5 gentle clinic chime
      notes.forEach((freq, idx) => {
        const osc = audioCtx.createOscillator();
        const gain = audioCtx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(freq, now + idx * 0.16);
        gain.gain.setValueAtTime(0.001, now + idx * 0.16);
        gain.gain.exponentialRampToValueAtTime(0.18, now + idx * 0.16 + 0.03);
        gain.gain.exponentialRampToValueAtTime(0.001, now + idx * 0.16 + 0.55);
        osc.connect(gain);
        gain.connect(audioCtx.destination);
        osc.start(now + idx * 0.16);
        osc.stop(now + idx * 0.16 + 0.6);
      });
    } catch (err) {
      // Audio playback may be blocked before user gesture.
    }
  }

  function pulseStage() {
    els.servingStage.classList.remove('is-called');
    void els.servingStage.offsetWidth;
    els.servingStage.classList.add('is-called');
  }

  function renderDisplay(queue) {
    lastQueue = queue || { items: [], current: null };
    const current = lastQueue.current || null;
    const waitingItems = (lastQueue.items || []).filter(
      (i) => i.status === 'waiting' || i.status === 'confirmed'
    );

    if (current) {
      els.stageEmpty.hidden = true;
      els.stageActive.hidden = false;
      els.stageTicket.textContent = String(current.ticket);
      els.stageName.textContent = current.name;
      els.stageReason.textContent = current.reason || t('stageProceedSubtitle');

      if (lastServingTicket !== current.ticket) {
        lastServingTicket = current.ticket;
        pulseStage();
        playChime();
      }
    } else {
      lastServingTicket = null;
      els.stageEmpty.hidden = false;
      els.stageActive.hidden = true;
    }

    const count = waitingItems.length;
    els.waitingCount.textContent = t('waitingCount', count);
    els.upNextList.innerHTML = '';

    if (count === 0) {
      els.upNextEmpty.hidden = false;
      return;
    }
    els.upNextEmpty.hidden = true;

    waitingItems.slice(0, 8).forEach((item, index) => {
      const li = document.createElement('li');
      li.className = index === 0 ? 'up-next-item is-first' : 'up-next-item';

      const left = document.createElement('div');
      left.className = 'up-next-left';

      const ticket = document.createElement('span');
      ticket.className = 'up-next-ticket';
      ticket.dir = 'ltr';
      ticket.textContent = String(item.ticket);

      const name = document.createElement('span');
      name.className = 'up-next-name';
      name.dir = 'auto';
      name.textContent = item.name;

      left.appendChild(ticket);
      left.appendChild(name);

      const pill = document.createElement('span');
      pill.className =
        item.priority === 'urgent'
          ? 'status-pill priority-urgent'
          : `status-pill status-${item.status}`;
      pill.textContent =
        item.priority === 'urgent'
          ? t('urgentBadge')
          : item.status === 'confirmed'
          ? t('statusConfirmed')
          : t('statusWaiting');

      li.appendChild(left);
      li.appendChild(pill);
      els.upNextList.appendChild(li);
    });
  }

  // Initial static translation pass
  i18n.applyStaticTranslations();
  updateSoundLabel();
  updateClock();

  if (els.langToggleBtn) {
    els.langToggleBtn.addEventListener('click', () => i18n.toggleLang());
  }

  window.addEventListener('langchange', () => {
    updateConnectionLabel();
    updateSoundLabel();
    updateClock();
    renderDisplay(lastQueue);
  });

  els.soundToggleBtn.addEventListener('click', () => {
    soundEnabled = !soundEnabled;
    els.soundToggleBtn.setAttribute('aria-pressed', String(soundEnabled));
    updateSoundLabel();
    els.soundMuteLine1.style.display = soundEnabled ? 'none' : '';
    els.soundMuteLine2.style.display = soundEnabled ? 'none' : '';
    if (soundEnabled) playChime();
  });

  socket.on('connect', () => {
    connectionState = 'online';
    updateConnectionLabel();
  });

  socket.on('disconnect', () => {
    connectionState = 'offline';
    updateConnectionLabel();
  });

  socket.on('reconnecting', () => {
    connectionState = 'reconnecting';
    updateConnectionLabel();
  });

  socket.on('queue_updated', renderDisplay);
  socket.on('patient_called', () => {
    pulseStage();
    playChime();
  });

  setInterval(updateClock, 15000);
})();
