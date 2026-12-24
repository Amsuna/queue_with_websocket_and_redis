(function () {
  const socket = io();
  const i18n = window.ClinicI18n;
  const t = i18n.t;

  const state = {
    items: [],
    stats: { total: 0, waiting: 0, confirmed: 0, in_room: 0, completed: 0 },
    current: null,
    nextUp: null,
    filter: 'active',
    dragTicket: null,
    connectionState: 'connecting',
  };

  const els = {
    connectionStatus: document.getElementById('connectionStatus'),
    connectionLabel: document.getElementById('connectionLabel'),
    langToggleBtn: document.getElementById('langToggleBtn'),
    statWaiting: document.getElementById('statWaiting'),
    statConfirmed: document.getElementById('statConfirmed'),
    statInRoom: document.getElementById('statInRoom'),
    statCompleted: document.getElementById('statCompleted'),
    callNextBtn: document.getElementById('callNextBtn'),
    form: document.getElementById('addReservationForm'),
    nameInput: document.getElementById('patientName'),
    phoneInput: document.getElementById('patientPhone'),
    reasonInput: document.getElementById('visitReason'),
    prioritySelect: document.getElementById('visitPriority'),
    statusSelect: document.getElementById('initialStatus'),
    clearCompletedBtn: document.getElementById('clearCompletedBtn'),
    resetQueueBtn: document.getElementById('resetQueueBtn'),
    nowServingBanner: document.getElementById('nowServingBanner'),
    currentTicket: document.getElementById('currentTicket'),
    currentName: document.getElementById('currentName'),
    currentReason: document.getElementById('currentReason'),
    completeCurrentBtn: document.getElementById('completeCurrentBtn'),
    queueList: document.getElementById('queueList'),
    emptyState: document.getElementById('emptyState'),
    toastRegion: document.getElementById('toastRegion'),
    filterTabs: Array.from(document.querySelectorAll('.filter-tab')),
  };

  function showToast(message, isError) {
    const toast = document.createElement('div');
    toast.className = isError ? 'toast is-error' : 'toast';
    toast.textContent = message;
    els.toastRegion.appendChild(toast);
    setTimeout(() => toast.remove(), 3200);
  }

  function updateConnectionLabel() {
    if (state.connectionState === 'online') {
      els.connectionStatus.dataset.state = 'online';
      els.connectionLabel.textContent = t('live');
    } else if (state.connectionState === 'offline') {
      els.connectionStatus.dataset.state = 'offline';
      els.connectionLabel.textContent = t('disconnected');
    } else if (state.connectionState === 'reconnecting') {
      els.connectionStatus.dataset.state = 'connecting';
      els.connectionLabel.textContent = t('reconnecting');
    } else {
      els.connectionStatus.dataset.state = 'connecting';
      els.connectionLabel.textContent = t('connecting');
    }
  }

  function statusLabel(status) {
    switch (status) {
      case 'in_room':
        return t('statusInRoom');
      case 'confirmed':
        return t('statusConfirmed');
      case 'completed':
        return t('statusCompleted');
      default:
        return t('statusWaiting');
    }
  }

  function getFilteredItems() {
    if (state.filter === 'active') {
      return state.items.filter((i) => i.status !== 'completed');
    }
    if (state.filter === 'completed') {
      return state.items.filter((i) => i.status === 'completed');
    }
    return state.items;
  }

  function emitReorder(orderedTickets) {
    socket.emit('rearrange_reservation', { order: orderedTickets });
  }

  function moveItem(ticket, direction) {
    const list = state.items.map((i) => String(i.arrange_number));
    const idx = list.indexOf(String(ticket));
    if (idx === -1) return;

    const targetIdx = idx + direction;
    if (targetIdx < 0 || targetIdx >= list.length) return;

    const [moved] = list.splice(idx, 1);
    list.splice(targetIdx, 0, moved);
    emitReorder(list);
  }

  function renderBanner() {
    if (state.current) {
      els.nowServingBanner.hidden = false;
      els.currentTicket.textContent = String(state.current.ticket);
      els.currentName.textContent = state.current.name;
      els.currentReason.textContent = state.current.reason || t('consultation');
    } else {
      els.nowServingBanner.hidden = true;
    }
  }

  function renderQueue() {
    els.statWaiting.textContent = String(state.stats.waiting || 0);
    els.statConfirmed.textContent = String(state.stats.confirmed || 0);
    els.statInRoom.textContent = String(state.stats.in_room || 0);
    els.statCompleted.textContent = String(state.stats.completed || 0);
    els.callNextBtn.disabled = !state.nextUp;
    els.clearCompletedBtn.disabled = (state.stats.completed || 0) === 0;

    renderBanner();

    const visible = getFilteredItems();
    els.queueList.innerHTML = '';

    if (visible.length === 0) {
      els.emptyState.hidden = false;
      return;
    }
    els.emptyState.hidden = true;

    visible.forEach((item, index) => {
      const card = document.createElement('article');
      card.className = `queue-card is-${item.status.replace('_', '-')}`;
      card.draggable = true;
      card.dataset.ticket = String(item.arrange_number);

      card.addEventListener('dragstart', (event) => {
        state.dragTicket = String(item.arrange_number);
        card.classList.add('is-dragging');
        event.dataTransfer.effectAllowed = 'move';
        event.dataTransfer.setData('text/plain', state.dragTicket);
      });

      card.addEventListener('dragend', () => {
        state.dragTicket = null;
        card.classList.remove('is-dragging');
        document
          .querySelectorAll('.queue-card.is-drag-over')
          .forEach((el) => el.classList.remove('is-drag-over'));
      });

      card.addEventListener('dragover', (event) => {
        event.preventDefault();
        if (state.dragTicket && state.dragTicket !== card.dataset.ticket) {
          card.classList.add('is-drag-over');
        }
      });

      card.addEventListener('dragleave', () => {
        card.classList.remove('is-drag-over');
      });

      card.addEventListener('drop', (event) => {
        event.preventDefault();
        card.classList.remove('is-drag-over');
        const dragged = state.dragTicket || event.dataTransfer.getData('text/plain');
        const target = card.dataset.ticket;
        if (!dragged || dragged === target) return;

        const order = state.items.map((i) => String(i.arrange_number));
        const fromIdx = order.indexOf(dragged);
        const toIdx = order.indexOf(target);
        if (fromIdx === -1 || toIdx === -1) return;

        const [moved] = order.splice(fromIdx, 1);
        order.splice(toIdx, 0, moved);
        emitReorder(order);
      });

      const main = document.createElement('div');
      main.className = 'card-main';

      const handle = document.createElement('div');
      handle.className = 'drag-handle';
      handle.title = t('dragToReorder');
      handle.innerHTML =
        '<svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><circle cx="9" cy="6" r="1.6"/><circle cx="15" cy="6" r="1.6"/><circle cx="9" cy="12" r="1.6"/><circle cx="15" cy="12" r="1.6"/><circle cx="9" cy="18" r="1.6"/><circle cx="15" cy="18" r="1.6"/></svg>';

      const badge = document.createElement('span');
      badge.className = 'ticket-badge';
      badge.dir = 'ltr';
      badge.textContent = String(item.ticket);

      const info = document.createElement('div');
      info.className = 'patient-info';

      const nameRow = document.createElement('div');
      nameRow.className = 'patient-name-row';

      const name = document.createElement('span');
      name.className = 'patient-name';
      name.dir = 'auto';
      name.textContent = item.name;
      nameRow.appendChild(name);

      const pill = document.createElement('span');
      pill.className = `status-pill status-${item.status}`;
      pill.textContent = statusLabel(item.status);
      nameRow.appendChild(pill);

      if (item.priority === 'urgent') {
        const urgentPill = document.createElement('span');
        urgentPill.className = 'status-pill priority-urgent';
        urgentPill.textContent = t('urgentBadge');
        nameRow.appendChild(urgentPill);
      }

      const meta = document.createElement('div');
      meta.className = 'patient-meta';
      const parts = [];
      if (item.reason) parts.push(item.reason);
      if (item.phone) parts.push(item.phone);
      const timeStr = i18n.formatTime(item.created_at);
      if (timeStr) parts.push(`${t('addedAt')} ${timeStr}`);
      meta.textContent = parts.join(' • ') || t('walkIn');

      info.appendChild(nameRow);
      info.appendChild(meta);

      main.appendChild(handle);
      main.appendChild(badge);
      main.appendChild(info);

      const actions = document.createElement('div');
      actions.className = 'card-actions';

      if (item.status === 'waiting') {
        const confirmBtn = document.createElement('button');
        confirmBtn.type = 'button';
        confirmBtn.className = 'btn btn-ghost btn-sm';
        confirmBtn.textContent = t('confirmAction');
        confirmBtn.addEventListener('click', () => {
          socket.emit('confirm_reservation', { arrange_number: item.arrange_number });
        });
        actions.appendChild(confirmBtn);
      }

      if (item.status === 'waiting' || item.status === 'confirmed') {
        const sendInBtn = document.createElement('button');
        sendInBtn.type = 'button';
        sendInBtn.className = 'btn btn-teal btn-sm';
        sendInBtn.textContent = t('sendInAction');
        sendInBtn.addEventListener('click', () => {
          socket.emit('is_in', { arrange_number: item.arrange_number });
        });
        actions.appendChild(sendInBtn);
      }

      if (item.status === 'in_room') {
        const completeBtn = document.createElement('button');
        completeBtn.type = 'button';
        completeBtn.className = 'btn btn-primary btn-sm';
        completeBtn.textContent = t('completeAction');
        completeBtn.addEventListener('click', () => {
          socket.emit('complete_reservation', { arrange_number: item.arrange_number });
        });
        actions.appendChild(completeBtn);
      }

      const reorder = document.createElement('div');
      reorder.className = 'reorder-controls';

      const upBtn = document.createElement('button');
      upBtn.type = 'button';
      upBtn.className = 'btn-icon';
      upBtn.title = t('moveUp');
      upBtn.setAttribute('aria-label', `${t('moveUp')} ${item.name}`);
      upBtn.disabled = index === 0;
      upBtn.innerHTML =
        '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><polyline points="18 15 12 9 6 15"/></svg>';
      upBtn.addEventListener('click', () => moveItem(item.arrange_number, -1));

      const downBtn = document.createElement('button');
      downBtn.type = 'button';
      downBtn.className = 'btn-icon';
      downBtn.title = t('moveDown');
      downBtn.setAttribute('aria-label', `${t('moveDown')} ${item.name}`);
      downBtn.disabled = index === visible.length - 1;
      downBtn.innerHTML =
        '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><polyline points="6 9 12 15 18 9"/></svg>';
      downBtn.addEventListener('click', () => moveItem(item.arrange_number, 1));

      const removeBtn = document.createElement('button');
      removeBtn.type = 'button';
      removeBtn.className = 'btn-icon btn-icon-danger';
      removeBtn.title = t('removeReservation');
      removeBtn.setAttribute('aria-label', `${t('removeReservation')} ${item.name}`);
      removeBtn.innerHTML =
        '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>';
      removeBtn.addEventListener('click', () => {
        socket.emit('remove_reservation', { arrange_number: item.arrange_number });
      });

      reorder.appendChild(upBtn);
      reorder.appendChild(downBtn);
      reorder.appendChild(removeBtn);

      actions.appendChild(reorder);
      card.appendChild(main);
      card.appendChild(actions);
      els.queueList.appendChild(card);
    });
  }

  // Initial static translation pass
  i18n.applyStaticTranslations();

  if (els.langToggleBtn) {
    els.langToggleBtn.addEventListener('click', () => i18n.toggleLang());
  }

  window.addEventListener('langchange', () => {
    updateConnectionLabel();
    renderQueue();
  });

  // Form submit
  els.form.addEventListener('submit', (event) => {
    event.preventDefault();
    const name = els.nameInput.value.trim();
    if (!name) {
      showToast(t('toastEnterName'), true);
      els.nameInput.focus();
      return;
    }

    socket.emit('add_new_reservation', {
      name,
      phone: els.phoneInput.value.trim(),
      reason: els.reasonInput.value.trim(),
      priority: els.prioritySelect.value,
      status: els.statusSelect.value,
    });

    els.form.reset();
    els.nameInput.focus();
    showToast(t('toastAdded', name));
  });

  // Top actions
  els.callNextBtn.addEventListener('click', () => {
    socket.emit('call_next');
  });

  els.completeCurrentBtn.addEventListener('click', () => {
    if (state.current) {
      socket.emit('complete_reservation', {
        arrange_number: state.current.arrange_number,
      });
    }
  });

  els.clearCompletedBtn.addEventListener('click', () => {
    socket.emit('clear_completed');
    showToast(t('toastCleared'));
  });

  els.resetQueueBtn.addEventListener('click', () => {
    if (state.items.length === 0) return;
    if (window.confirm(t('confirmReset'))) {
      socket.emit('reset_queue');
      showToast(t('toastReset'));
    }
  });

  // Filter tabs
  els.filterTabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      state.filter = tab.dataset.filter;
      els.filterTabs.forEach((tEl) => {
        const active = tEl === tab;
        tEl.classList.toggle('is-active', active);
        tEl.setAttribute('aria-selected', String(active));
      });
      renderQueue();
    });
  });

  // Socket events
  socket.on('connect', () => {
    state.connectionState = 'online';
    updateConnectionLabel();
  });

  socket.on('disconnect', () => {
    state.connectionState = 'offline';
    updateConnectionLabel();
  });

  socket.on('reconnecting', () => {
    state.connectionState = 'reconnecting';
    updateConnectionLabel();
  });

  socket.on('queue_updated', (queue) => {
    state.items = queue.items || [];
    state.stats = queue.stats || state.stats;
    state.current = queue.current || null;
    state.nextUp = queue.nextUp || null;
    renderQueue();
  });

  socket.on('queue_error', (err) => {
    showToast((err && err.message) || t('toastError'), true);
  });
})();
