(function (global) {
  const STORAGE_KEY = 'clinic_queue_lang';

  const translations = {
    en: {
      pageTitleReception: 'Clinic Queue — Reception Desk',
      pageTitleDisplay: 'Clinic Queue — Waiting Room Display',
      brandTitle: 'Clinic Queue',
      receptionSub: 'Reception Desk',
      displaySub: 'Waiting Room',
      langToggleLabel: 'العربية',
      langToggleAria: 'Switch language to Arabic',
      openDisplay: 'Waiting Room Display',

      connecting: 'Connecting...',
      reconnecting: 'Reconnecting...',
      live: 'Live',
      disconnected: 'Disconnected',

      statWaiting: 'Waiting',
      statConfirmed: 'Confirmed',
      statInRoom: 'In Room',
      statCompleted: 'Completed',
      callNext: 'Call Next Patient',

      newReservation: 'New Reservation',
      autoAssigns: 'Auto-assigns next ticket',
      patientNameLabel: 'Patient name',
      patientNamePlaceholder: 'e.g. Sara Ahmed',
      phoneLabel: 'Phone',
      optional: '(optional)',
      phonePlaceholder: 'e.g. +20 100 000 0000',
      reasonLabel: 'Reason / Visit type',
      reasonPlaceholder: 'e.g. Follow-up, Consultation',
      priorityLabel: 'Priority',
      priorityNormal: 'Normal',
      priorityUrgent: 'Urgent (Move up)',
      initialStatusLabel: 'Initial status',
      statusWaiting: 'Waiting',
      statusConfirmed: 'Confirmed',
      statusInRoom: 'In Room',
      statusCompleted: 'Completed',
      urgentBadge: 'Urgent',
      addToQueue: 'Add to Queue',
      clearCompleted: 'Clear completed',
      resetQueue: 'Reset queue',

      liveQueue: 'Live Queue',
      reorderHint: 'Drag rows or use arrow buttons to reorder',
      filterActive: 'Active',
      filterAll: 'All',
      filterCompleted: 'Completed',

      nowInRoom: 'Now in room',
      consultation: 'Consultation',
      markCompleted: 'Mark Completed',
      emptyTitle: 'No patients in this view',
      emptyText: 'Add a new reservation on the left to start the real-time queue.',

      confirmAction: 'Confirm',
      sendInAction: 'Send In',
      completeAction: 'Complete',
      dragToReorder: 'Drag to reorder',
      moveUp: 'Move up',
      moveDown: 'Move down',
      removeReservation: 'Remove reservation',
      walkIn: 'Walk-in reservation',
      addedAt: 'Added',

      toastEnterName: 'Please enter a patient name.',
      toastAdded: (name) => `Added ${name} to the queue.`,
      toastCleared: 'Cleared completed visits.',
      toastReset: 'Queue has been reset.',
      toastError: 'Queue action failed.',
      confirmReset: 'Reset the entire queue and restart ticket numbers at #1?',

      chimeOn: 'Chime on',
      chimeOff: 'Chime off',
      nowServing: 'Now Serving',
      stageEmptySubtitle: 'Waiting for next patient to be called',
      stageProceedSubtitle: 'Please proceed to the consultation room',
      upNext: 'Up Next',
      waitingCount: (count) => `${count} waiting`,
      upNextEmpty: 'No patients currently waiting.',
    },
    ar: {
      pageTitleReception: 'طابور العيادة — مكتب الاستقبال',
      pageTitleDisplay: 'طابور العيادة — شاشة الانتظار',
      brandTitle: 'طابور العيادة',
      receptionSub: 'مكتب الاستقبال',
      displaySub: 'غرفة الانتظار',
      langToggleLabel: 'English',
      langToggleAria: 'تغيير اللغة إلى الإنجليزية',
      openDisplay: 'شاشة الانتظار',

      connecting: 'جارٍ الاتصال...',
      reconnecting: 'جارٍ إعادة الاتصال...',
      live: 'متصل مباشر',
      disconnected: 'غير متصل',

      statWaiting: 'في الانتظار',
      statConfirmed: 'مؤكد',
      statInRoom: 'داخل الكشف',
      statCompleted: 'مكتمل',
      callNext: 'استدعاء المريض التالي',

      newReservation: 'حجز جديد',
      autoAssigns: 'ترقيم تلقائي للتذكرة',
      patientNameLabel: 'اسم المريض',
      patientNamePlaceholder: 'مثال: سارة أحمد',
      phoneLabel: 'رقم الهاتف',
      optional: '(اختياري)',
      phonePlaceholder: '+20 100 000 0000',
      reasonLabel: 'سبب الزيارة / نوع الكشف',
      reasonPlaceholder: 'مثال: كشف، متابعة',
      priorityLabel: 'الأولوية',
      priorityNormal: 'عادي',
      priorityUrgent: 'عاجل (تقديم الدور)',
      initialStatusLabel: 'الحالة المبدئية',
      statusWaiting: 'في الانتظار',
      statusConfirmed: 'مؤكد',
      statusInRoom: 'داخل الكشف',
      statusCompleted: 'مكتمل',
      urgentBadge: 'عاجل',
      addToQueue: 'إضافة إلى الطابور',
      clearCompleted: 'مسح المكتمل',
      resetQueue: 'إعادة تعيين الطابور',

      liveQueue: 'الطابور المباشر',
      reorderHint: 'اسحب الصفوف أو استخدم الأسهم لإعادة الترتيب',
      filterActive: 'النشط',
      filterAll: 'الكل',
      filterCompleted: 'المكتمل',

      nowInRoom: 'داخل غرفة الكشف الآن',
      consultation: 'كشف طبي',
      markCompleted: 'إنهاء الكشف',
      emptyTitle: 'لا يوجد مرضى في هذه القائمة',
      emptyText: 'أضف حجزًا جديدًا من النموذج لبدء الطابور المباشر.',

      confirmAction: 'تأكيد الحضور',
      sendInAction: 'دخول الكشف',
      completeAction: 'إنهاء',
      dragToReorder: 'اسحب لإعادة الترتيب',
      moveUp: 'تحريك لأعلى',
      moveDown: 'تحريك لأسفل',
      removeReservation: 'حذف الحجز',
      walkIn: 'حجز بالحضور',
      addedAt: 'أُضيف',

      toastEnterName: 'يرجى إدخال اسم المريض.',
      toastAdded: (name) => `تمت إضافة ${name} إلى الطابور.`,
      toastCleared: 'تم مسح الزيارات المكتملة.',
      toastReset: 'تمت إعادة تعيين الطابور.',
      toastError: 'حدث خطأ أثناء تنفيذ العملية.',
      confirmReset: 'هل تريد إعادة تعيين الطابور بالكامل وبدء الأرقام من جديد؟',

      chimeOn: 'التنبيه الصوتي يعمل',
      chimeOff: 'التنبيه الصوتي متوقف',
      nowServing: 'يُخدَم الآن',
      stageEmptySubtitle: 'في انتظار استدعاء المريض التالي',
      stageProceedSubtitle: 'يرجى التفضل بالدخول إلى غرفة الكشف',
      upNext: 'التالي في الدور',
      waitingCount: (count) => {
        if (count === 0) return 'لا يوجد انتظار';
        if (count === 1) return 'مريض واحد';
        if (count === 2) return 'مريضان';
        if (count <= 10) return `${count} مرضى`;
        return `${count} مريضًا`;
      },
      upNextEmpty: 'لا يوجد مرضى في الانتظار حاليًا.',
    },
  };

  function getInitialLang() {
    try {
      const params = new URLSearchParams(window.location.search);
      const fromQuery = params.get('lang');
      if (fromQuery === 'ar' || fromQuery === 'en') {
        localStorage.setItem(STORAGE_KEY, fromQuery);
        return fromQuery;
      }
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved === 'ar' || saved === 'en') return saved;
    } catch (err) {
      // Ignore storage errors.
    }
    // Default to Arabic since the user requested full Arabic support.
    return 'ar';
  }

  let currentLang = getInitialLang();

  function applyDocumentDirection(lang) {
    const html = document.documentElement;
    html.lang = lang;
    html.dir = lang === 'ar' ? 'rtl' : 'ltr';
  }

  function t(key, arg) {
    const dict = translations[currentLang] || translations.en;
    const value = dict[key];
    if (typeof value === 'function') return value(arg);
    return value !== undefined ? value : key;
  }

  function applyStaticTranslations() {
    applyDocumentDirection(currentLang);

    const page = document.body.classList.contains('body-display') ? 'display' : 'reception';
    document.title = t(page === 'display' ? 'pageTitleDisplay' : 'pageTitleReception');

    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const key = el.getAttribute('data-i18n');
      if (key) el.textContent = t(key);
    });

    document.querySelectorAll('[data-i18n-placeholder]').forEach((el) => {
      const key = el.getAttribute('data-i18n-placeholder');
      if (key) el.setAttribute('placeholder', t(key));
    });

    document.querySelectorAll('[data-i18n-title]').forEach((el) => {
      const key = el.getAttribute('data-i18n-title');
      if (key) el.setAttribute('title', t(key));
    });

    document.querySelectorAll('[data-i18n-aria]').forEach((el) => {
      const key = el.getAttribute('data-i18n-aria');
      if (key) el.setAttribute('aria-label', t(key));
    });

    const toggleBtn = document.getElementById('langToggleBtn');
    if (toggleBtn) {
      toggleBtn.setAttribute('aria-label', t('langToggleAria'));
      const label = toggleBtn.querySelector('.lang-toggle-label');
      if (label) label.textContent = t('langToggleLabel');
    }

    const displayLink = document.getElementById('openDisplayLink');
    if (displayLink) {
      displayLink.setAttribute('href', `/display?lang=${currentLang}`);
    }
  }

  function setLang(lang) {
    currentLang = lang === 'en' ? 'en' : 'ar';
    try {
      localStorage.setItem(STORAGE_KEY, currentLang);
    } catch (err) {
      // Ignore storage errors.
    }
    applyStaticTranslations();
    window.dispatchEvent(new CustomEvent('langchange', { detail: { lang: currentLang } }));
  }

  function toggleLang() {
    setLang(currentLang === 'ar' ? 'en' : 'ar');
  }

  applyDocumentDirection(currentLang);

  global.ClinicI18n = {
    getLang: () => currentLang,
    setLang,
    toggleLang,
    t,
    applyStaticTranslations,
    formatTime(iso) {
      if (!iso) return '';
      const date = new Date(iso);
      if (Number.isNaN(date.getTime())) return '';
      return date.toLocaleTimeString(currentLang === 'ar' ? 'ar-EG' : 'en-US', {
        hour: '2-digit',
        minute: '2-digit',
      });
    },
    formatClock(date) {
      return date.toLocaleTimeString(currentLang === 'ar' ? 'ar-EG' : 'en-US', {
        hour: '2-digit',
        minute: '2-digit',
      });
    },
  };
})(window);
