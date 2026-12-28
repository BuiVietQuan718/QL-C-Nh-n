(() => {
  'use strict';

  const STORAGE_KEY = 'qqn_personal_os_v1';
  const THEME_KEY = 'qqn_theme_v1';
  const GIST_SYNC_KEY = 'qqn_github_sync_v1';

  const EXPENSE_CATEGORIES = [
    'Ăn uống',
    'Di chuyển / Xăng xe',
    'Gửi xe',
    'Công việc / Tiếp khách',
    'Thể thao / Sức khỏe',
    'Hóa đơn / Nhà cửa',
    'Mua sắm',
    'Khác'
  ];

  const SPORT_TYPES = [
    { name: 'Chạy bộ', icon: '🏃', calPerMin: 10 },
    { name: 'Gym / Thể hình', icon: '🏋️', calPerMin: 7 },
    { name: 'Cầu lông', icon: '🏸', calPerMin: 8 },
    { name: 'Đá bóng', icon: '⚽', calPerMin: 9 },
    { name: 'Đạp xe', icon: '🚴', calPerMin: 8 },
    { name: 'Bơi lội', icon: '🏊', calPerMin: 9 },
    { name: 'Yoga / Giãn cơ', icon: '🧘', calPerMin: 4 }
  ];

  const LOCATION_TYPES = {
    office: { label: 'Văn phòng', badge: 'badge-primary' },
    home: { label: 'Tại nhà (WFH)', badge: 'badge-success' },
    client: { label: 'Khách hàng / Site', badge: 'badge-warning' },
    sport: { label: 'Phòng tập / Sân thể thao', badge: 'badge-purple' }
  };

  const todayISO = () => {
    const d = new Date();
    const tzOffset = d.getTimezoneOffset() * 60000;
    return new Date(d.getTime() - tzOffset).toISOString().slice(0, 10);
  };

  const offsetDateISO = (daysAgo) => {
    const d = new Date();
    d.setDate(d.getDate() - daysAgo);
    const tzOffset = d.getTimezoneOffset() * 60000;
    return new Date(d.getTime() - tzOffset).toISOString().slice(0, 10);
  };

  const uid = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 7);

  const escapeHtml = (str = '') =>
    String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');

  const formatVND = (amount) =>
    new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(amount || 0);

  const formatHours = (mins) => {
    const h = Math.floor(mins / 60);
    const m = Math.round(mins % 60);
    if (h === 0) return `${m} phút`;
    return m === 0 ? `${h} giờ` : `${h}g ${m}p`;
  };

  const createSeedState = () => {
    const t0 = todayISO();
    const t1 = offsetDateISO(1);
    const t2 = offsetDateISO(2);
    const t3 = offsetDateISO(4);

    return {
      locations: [
        {
          id: 'loc-office',
          name: 'Văn phòng Quận 1',
          type: 'office',
          address: 'Số 12 Lê Duẩn, Bến Nghé, Quận 1, TP.HCM',
          commuteMins: 25,
          notes: 'Gửi xe hầm B2, thẻ nhân viên tầng 8'
        },
        {
          id: 'loc-home',
          name: 'Nhà riêng (WFH)',
          type: 'home',
          address: 'Khu dân cư Bình Thạnh, TP.HCM',
          commuteMins: 0,
          notes: 'Làm việc từ xa & họp online'
        },
        {
          id: 'loc-client',
          name: 'Công trình / Khách hàng Thủ Đức',
          type: 'client',
          address: 'Khu Công Nghệ Cao, TP. Thủ Đức',
          commuteMins: 40,
          notes: 'Liên hệ anh Minh - Bảo vệ cổng số 2'
        },
        {
          id: 'loc-gym',
          name: 'Sân cầu lông & Gym Fit24',
          type: 'sport',
          address: 'Đường Điện Biên Phủ, Bình Thạnh',
          commuteMins: 12,
          notes: 'Mang theo vợt & bình nước'
        }
      ],
      workSessions: [
        {
          id: 'ws-1',
          date: t0,
          title: 'Xử lý báo cáo tuần & họp đội ngũ',
          locationId: 'loc-office',
          startTime: '08:30',
          endTime: '12:00',
          durationMins: 210,
          notes: 'Hoàn thành đúng tiến độ'
        },
        {
          id: 'ws-2',
          date: t1,
          title: 'Khảo sát hiện trường & nghiệm thu',
          locationId: 'loc-client',
          startTime: '09:00',
          endTime: '17:30',
          durationMins: 510,
          notes: 'Tăng ca 30 phút làm biên bản'
        },
        {
          id: 'ws-3',
          date: t2,
          title: 'Lập kế hoạch & phát triển tính năng',
          locationId: 'loc-home',
          startTime: '08:45',
          endTime: '17:00',
          durationMins: 495,
          notes: 'WFH hiệu suất cao'
        }
      ],
      tasks: [
        { id: 'tk-1', title: 'Gửi báo cáo chi phí công tác tháng', priority: 'high', dueDate: t0, done: false },
        { id: 'tk-2', title: 'Chuẩn bị tài liệu họp khách hàng Thủ Đức', priority: 'medium', dueDate: offsetDateISO(-1), done: false },
        { id: 'tk-3', title: 'Kiểm tra lịch bảo dưỡng xe máy', priority: 'low', dueDate: t1, done: true }
      ],
      transactions: [
        { id: 'tr-1', date: t0, type: 'expense', category: 'Ăn uống', amount: 55000, locationId: 'loc-office', note: 'Cơm trưa văn phòng' },
        { id: 'tr-2', date: t0, type: 'expense', category: 'Gửi xe', amount: 10000, locationId: 'loc-office', note: 'Gửi xe hầm B2' },
        { id: 'tr-3', date: t1, type: 'expense', category: 'Di chuyển / Xăng xe', amount: 90000, locationId: 'loc-client', note: 'Đổ xăng đi Thủ Đức' },
        { id: 'tr-4', date: t1, type: 'expense', category: 'Công việc / Tiếp khách', amount: 165000, locationId: 'loc-client', note: 'Cà phê trao đổi với khách hàng' },
        { id: 'tr-5', date: t2, type: 'expense', category: 'Thể thao / Sức khỏe', amount: 120000, locationId: 'loc-gym', note: 'Tiền sân cầu lông nhóm' },
        { id: 'tr-6', date: t3, type: 'income', category: 'Khác', amount: 2500000, locationId: '', note: 'Thưởng hoàn thành dự án' }
      ],
      workouts: [
        { id: 'wo-1', date: t0, sport: 'Chạy bộ', durationMins: 35, detail: '5.2 km', intensity: 'Trung bình', locationId: 'loc-gym', calories: 350 },
        { id: 'wo-2', date: t2, sport: 'Cầu lông', durationMins: 75, detail: '3 set đấu đôi', intensity: 'Cao', locationId: 'loc-gym', calories: 600 },
        { id: 'wo-3', date: t3, sport: 'Gym / Thể hình', durationMins: 55, detail: 'Ngực + Vai', intensity: 'Cao', locationId: 'loc-gym', calories: 385 }
      ],
      settings: {
        monthlyBudget: 8000000,
        weeklyWorkoutSessionsGoal: 4,
        weeklyWorkoutMinsGoal: 180
      },
      activeTimer: null
    };
  };

  let state = loadState();
  let currentView = 'dashboard';
  let taskFilter = 'all';
  let selectedDashboardDate = todayISO();
  let timerInterval = null;

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) {
        const seed = createSeedState();
        localStorage.setItem(STORAGE_KEY, JSON.stringify(seed));
        return seed;
      }
      const parsed = JSON.parse(raw);
      return {
        locations: parsed.locations || [],
        workSessions: parsed.workSessions || [],
        tasks: parsed.tasks || [],
        transactions: parsed.transactions || [],
        workouts: parsed.workouts || [],
        settings: {
          monthlyBudget: 8000000,
          weeklyWorkoutSessionsGoal: 4,
          weeklyWorkoutMinsGoal: 180,
          ...(parsed.settings || {})
        },
        activeTimer: parsed.activeTimer || null
      };
    } catch {
      return createSeedState();
    }
  }

  function saveState() {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    scheduleAutoSync();
  }

  // ==================== GITHUB GIST SYNC ====================
  let autoSyncTimer = null;

  function getSyncConfig() {
    try {
      return JSON.parse(localStorage.getItem(GIST_SYNC_KEY) || '{}');
    } catch {
      return {};
    }
  }

  function saveSyncConfig(cfg) {
    localStorage.setItem(GIST_SYNC_KEY, JSON.stringify(cfg));
  }

  function scheduleAutoSync() {
    const cfg = getSyncConfig();
    if (!cfg.autoSync || !cfg.token || !cfg.gistId) return;
    clearTimeout(autoSyncTimer);
    autoSyncTimer = setTimeout(() => {
      pushToGitHubGist(true);
    }, 1500);
  }

  async function pushToGitHubGist(silent = false) {
    const cfg = getSyncConfig();
    if (!cfg.token) {
      if (!silent) showToast('Vui lòng nhập GitHub Token trước!');
      return;
    }
    const payload = {
      description: 'Quản Lý Cá Nhân QQN - Dữ liệu đồng bộ',
      public: false,
      files: {
        'qqn-personal-os-data.json': {
          content: JSON.stringify(state, null, 2)
        }
      }
    };
    const isUpdate = Boolean(cfg.gistId);
    const url = isUpdate ? `https://api.github.com/gists/${cfg.gistId}` : 'https://api.github.com/gists';
    try {
      const res = await fetch(url, {
        method: isUpdate ? 'PATCH' : 'POST',
        headers: {
          Authorization: `Bearer ${cfg.token}`,
          Accept: 'application/vnd.github+json',
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(payload)
      });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const data = await res.json();
      saveSyncConfig({ ...cfg, gistId: data.id, lastSync: new Date().toLocaleString('vi-VN') });
      if (!silent) showToast('Đã đồng bộ dữ liệu lên GitHub!');
    } catch (err) {
      if (!silent) showToast(`Lỗi đồng bộ GitHub: ${err.message}`);
    }
  }

  async function pullFromGitHubGist() {
    const cfg = getSyncConfig();
    if (!cfg.token || !cfg.gistId) {
      showToast('Cần nhập đủ GitHub Token và Gist ID!');
      return;
    }
    try {
      const res = await fetch(`https://api.github.com/gists/${cfg.gistId}`, {
        headers: {
          Authorization: `Bearer ${cfg.token}`,
          Accept: 'application/vnd.github+json'
        }
      });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const data = await res.json();
      const file = data.files['qqn-personal-os-data.json'] || Object.values(data.files)[0];
      if (!file || !file.content) throw new Error('Không tìm thấy dữ liệu trong Gist');
      const parsed = JSON.parse(file.content);
      if (!parsed.locations || !parsed.transactions) throw new Error('Dữ liệu không hợp lệ');
      state = parsed;
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
      saveSyncConfig({ ...cfg, lastSync: new Date().toLocaleString('vi-VN') });
      renderCurrentView();
      showToast('Đã tải dữ liệu từ GitHub về máy này!');
    } catch (err) {
      showToast(`Lỗi tải từ GitHub: ${err.message}`);
    }
  }

  // Helpers
  const getLocationName = (id) => {
    if (!id) return '—';
    const found = state.locations.find((l) => l.id === id);
    return found ? found.name : 'Không rõ';
  };

  const getWeekStartISO = () => {
    const d = new Date();
    const day = d.getDay();
    const diff = day === 0 ? -6 : 1 - day; // Monday start
    d.setDate(d.getDate() + diff);
    const tzOffset = d.getTimezoneOffset() * 60000;
    return new Date(d.getTime() - tzOffset).toISOString().slice(0, 10);
  };

  const getCurrentMonthPrefix = () => todayISO().slice(0, 7);

  // Toast
  function showToast(message) {
    const container = document.getElementById('toastContainer');
    const el = document.createElement('div');
    el.className = 'toast';
    el.textContent = message;
    container.appendChild(el);
    setTimeout(() => el.remove(), 2600);
  }

  // Modal
  function openModal(title, htmlContent) {
    document.getElementById('modalTitle').textContent = title;
    document.getElementById('modalBody').innerHTML = htmlContent;
    document.getElementById('modalBackdrop').classList.remove('hidden');
  }

  function closeModal() {
    document.getElementById('modalBackdrop').classList.add('hidden');
    document.getElementById('modalBody').innerHTML = '';
  }

  // Theme
  function initTheme() {
    const saved = localStorage.getItem(THEME_KEY) || 'light';
    applyTheme(saved);
  }

  function applyTheme(theme) {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem(THEME_KEY, theme);
    const isDark = theme === 'dark';
    const icon = isDark ? '☀️' : '🌙';
    const label = isDark ? 'Chế độ sáng' : 'Chế độ tối';
    document.getElementById('themeIcon').textContent = icon;
    document.getElementById('themeLabel').textContent = label;
    document.getElementById('mobileThemeBtn').textContent = icon;
  }

  function toggleTheme() {
    const current = document.documentElement.getAttribute('data-theme') || 'light';
    applyTheme(current === 'dark' ? 'light' : 'dark');
  }

  // Navigation
  const VIEW_TITLES = {
    dashboard: 'Tổng quan hôm nay',
    work: 'Thời gian công việc & Đầu việc',
    locations: 'Địa chỉ làm việc',
    expenses: 'Chi tiêu & Ngân sách',
    sports: 'Thể thao & Sức khỏe'
  };

  function switchView(viewName) {
    currentView = viewName;
    document.querySelectorAll('.view').forEach((v) => v.classList.remove('active'));
    const target = document.getElementById(`view-${viewName}`);
    if (target) target.classList.add('active');

    document.querySelectorAll('.nav-item, .bottom-nav-item').forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.view === viewName);
    });

    document.getElementById('pageTitle').textContent = VIEW_TITLES[viewName] || 'Quản Lý QQN';
    renderCurrentView();
  }

  function renderCurrentView() {
    updateTimerUI();
    if (currentView === 'dashboard') renderDashboard();
    else if (currentView === 'work') renderWorkView();
    else if (currentView === 'locations') renderLocationsView();
    else if (currentView === 'expenses') renderExpensesView();
    else if (currentView === 'sports') renderSportsView();
  }

  // Live Work Timer
  function startWorkTimer() {
    if (state.activeTimer) return;
    const locationId = document.getElementById('checkinLocation').value || '';
    const title = document.getElementById('checkinTitle').value.trim() || 'Phiên làm việc';
    state.activeTimer = {
      startMs: Date.now(),
      locationId,
      title
    };
    saveState();
    updateTimerUI();
    showToast('Đã bắt đầu bấm giờ làm việc!');
  }

  function stopWorkTimer() {
    if (!state.activeTimer) return;
    const elapsedMs = Date.now() - state.activeTimer.startMs;
    const durationMins = Math.max(1, Math.round(elapsedMs / 60000));
    const startDate = new Date(state.activeTimer.startMs);
    const endDate = new Date();
    const fmtTime = (d) => d.toTimeString().slice(0, 5);

    state.workSessions.unshift({
      id: uid(),
      date: todayISO(),
      title: state.activeTimer.title,
      locationId: state.activeTimer.locationId,
      startTime: fmtTime(startDate),
      endTime: fmtTime(endDate),
      durationMins,
      notes: 'Chấm công trực tiếp'
    });

    state.activeTimer = null;
    saveState();
    updateTimerUI();
    renderCurrentView();
    showToast(`Đã lưu ca làm (${formatHours(durationMins)})`);
  }

  function formatDurationClock(ms) {
    const totalSec = Math.max(0, Math.floor(ms / 1000));
    const h = String(Math.floor(totalSec / 3600)).padStart(2, '0');
    const m = String(Math.floor((totalSec % 3600) / 60)).padStart(2, '0');
    const s = String(totalSec % 60).padStart(2, '0');
    return `${h}:${m}:${s}`;
  }

  function updateTimerUI() {
    const timer = state.activeTimer;
    const sidebarBox = document.getElementById('sidebarTimerBox');
    const workDisplay = document.getElementById('workTimerDisplay');
    const badge = document.getElementById('workStatusBadge');
    const startBtn = document.getElementById('startWorkBtn');
    const stopBtn = document.getElementById('stopWorkBtn');

    if (timer) {
      const clockStr = formatDurationClock(Date.now() - timer.startMs);
      sidebarBox.classList.remove('hidden');
      document.getElementById('sidebarTimerLabel').textContent = timer.title;
      document.getElementById('sidebarTimerClock').textContent = clockStr;
      if (workDisplay) workDisplay.textContent = clockStr;
      if (badge) {
        badge.textContent = 'Đang làm việc';
        badge.className = 'badge badge-success';
      }
      if (startBtn) startBtn.classList.add('hidden');
      if (stopBtn) stopBtn.classList.remove('hidden');
    } else {
      sidebarBox.classList.add('hidden');
      if (workDisplay) workDisplay.textContent = '00:00:00';
      if (badge) {
        badge.textContent = 'Sẵn sàng';
        badge.className = 'badge';
      }
      if (startBtn) startBtn.classList.remove('hidden');
      if (stopBtn) stopBtn.classList.add('hidden');
    }
  }

  const shiftDateISO = (isoStr, deltaDays) => {
    const [y, m, d] = isoStr.split('-').map(Number);
    const dt = new Date(y, m - 1, d + deltaDays);
    const tzOffset = dt.getTimezoneOffset() * 60000;
    return new Date(dt.getTime() - tzOffset).toISOString().slice(0, 10);
  };

  // ==================== DASHBOARD (DAILY DETAIL) ====================
  function renderDashboard() {
    const d0 = selectedDashboardDate || todayISO();
    const isToday = d0 === todayISO();
    const picker = document.getElementById('dashboardDatePicker');
    if (picker && picker.value !== d0) picker.value = d0;

    const dateBadge = document.getElementById('dashboardDateBadge');
    if (dateBadge) {
      dateBadge.textContent = isToday ? 'Hôm nay' : d0;
      dateBadge.className = isToday ? 'badge badge-success' : 'badge badge-primary';
    }

    const weekStart = getWeekStartISO();
    const monthPrefix = d0.slice(0, 7);

    // Day-specific data
    const daySessions = state.workSessions.filter((w) => w.date === d0);
    const dayWorkMins = daySessions.reduce((sum, w) => sum + w.durationMins, 0);
    const dayTasks = state.tasks.filter((tk) => tk.dueDate === d0);

    const dayTransactions = state.transactions.filter((tr) => tr.date === d0);
    const dayExpense = dayTransactions.filter((tr) => tr.type === 'expense').reduce((s, tr) => s + tr.amount, 0);
    const dayIncome = dayTransactions.filter((tr) => tr.type === 'income').reduce((s, tr) => s + tr.amount, 0);
    const dailyBudgetNorm = Math.round((state.settings.monthlyBudget || 0) / 30);

    const dayWorkouts = state.workouts.filter((wo) => wo.date === d0);
    const daySportMins = dayWorkouts.reduce((s, wo) => s + wo.durationMins, 0);
    const dayCalories = dayWorkouts.reduce((s, wo) => s + (wo.calories || 0), 0);

    // Unique locations visited on d0
    const dayLocIds = new Set([
      ...daySessions.map((w) => w.locationId).filter(Boolean),
      ...dayTransactions.map((t) => t.locationId).filter(Boolean),
      ...dayWorkouts.map((wo) => wo.locationId).filter(Boolean)
    ]);
    if (isToday && state.activeTimer?.locationId) dayLocIds.add(state.activeTimer.locationId);

    const dayLocNames = [...dayLocIds].map((id) => getLocationName(id));
    const totalCommuteMins = [...dayLocIds].reduce((sum, id) => {
      const loc = state.locations.find((l) => l.id === id);
      return sum + (loc?.commuteMins || 0);
    }, 0);

    document.getElementById('dashboardKpis').innerHTML = `
      <div class="kpi-card">
        <div class="kpi-top"><span>Giờ làm ngày ${d0}</span><div class="kpi-icon badge-primary">⏱️</div></div>
        <div class="kpi-value">${formatHours(dayWorkMins)}</div>
        <div class="kpi-sub">${daySessions.length} ca làm · ${dayTasks.filter((t) => t.done).length}/${dayTasks.length} việc xong</div>
      </div>
      <div class="kpi-card">
        <div class="kpi-top"><span>Địa điểm trong ngày</span><div class="kpi-icon badge-warning">📍</div></div>
        <div class="kpi-value" style="font-size:1.1rem;line-height:1.35">${
          dayLocNames.length ? escapeHtml(dayLocNames.join(', ')) : 'Chưa ghi nhận'
        }</div>
        <div class="kpi-sub">${dayLocIds.size} địa điểm · ~${totalCommuteMins}p di chuyển</div>
      </div>
      <div class="kpi-card">
        <div class="kpi-top"><span>Chi tiêu trong ngày</span><div class="kpi-icon badge-danger">💰</div></div>
        <div class="kpi-value">${formatVND(dayExpense)}</div>
        <div class="kpi-sub">Thu: ${formatVND(dayIncome)} · Định mức ~${formatVND(dailyBudgetNorm)}/ngày</div>
      </div>
      <div class="kpi-card">
        <div class="kpi-top"><span>Thể thao trong ngày</span><div class="kpi-icon badge-success">🏃</div></div>
        <div class="kpi-value">${dayWorkouts.length} buổi (${daySportMins}p)</div>
        <div class="kpi-sub">Tiêu thụ: ${dayCalories.toLocaleString('vi-VN')} kcal</div>
      </div>
    `;

    // 1. Work & Tasks of selected day
    const workItems = [
      ...daySessions.map((w) => ({
        badge: `${w.startTime || '--'} - ${w.endTime || '--'}`,
        icon: '💼',
        title: w.title,
        sub: `${getLocationName(w.locationId)} · ${formatHours(w.durationMins)}${w.notes ? ' · ' + w.notes : ''}`
      })),
      ...dayTasks.map((tk) => ({
        badge: tk.done ? 'Đã xong' : 'Cần làm',
        badgeClass: tk.done ? 'badge-success' : 'badge-warning',
        icon: tk.done ? '☑️' : '⬜',
        title: tk.title,
        sub: `Độ ưu tiên: ${tk.priority === 'high' ? 'Cao' : tk.priority === 'medium' ? 'Trung bình' : 'Thấp'}`
      }))
    ];

    document.getElementById('todayTimeline').innerHTML = workItems.length
      ? workItems
          .map(
            (item) => `
          <div class="list-item">
            <div class="list-item-main">
              <div class="list-item-title"><span>${item.icon}</span> ${escapeHtml(item.title)}</div>
              <div class="list-item-sub">${escapeHtml(item.sub)}</div>
            </div>
            <span class="badge ${item.badgeClass || ''}">${escapeHtml(item.badge)}</span>
          </div>`
          )
          .join('')
      : `<div class="empty-state">Không có ca làm việc hoặc đầu việc nào trong ngày ${d0}.</div>`;

    // 2. Daily Transactions breakdown
    const dailyTransEl = document.getElementById('dailyTransactionsArea');
    if (dayTransactions.length) {
      const dayCatTotals = {};
      dayTransactions
        .filter((t) => t.type === 'expense')
        .forEach((t) => {
          dayCatTotals[t.category] = (dayCatTotals[t.category] || 0) + t.amount;
        });

      const catSummaryHtml = Object.entries(dayCatTotals)
        .sort((a, b) => b[1] - a[1])
        .map(
          ([cat, val]) =>
            `<span class="badge">${escapeHtml(cat)}: <strong>${formatVND(val)}</strong></span>`
        )
        .join(' ');

      dailyTransEl.innerHTML =
        (catSummaryHtml ? `<div style="display:flex;flex-wrap:wrap;gap:6px;margin-bottom:6px">${catSummaryHtml}</div>` : '') +
        dayTransactions
          .map(
            (tr) => `
          <div class="list-item">
            <div class="list-item-main">
              <div class="list-item-title">${escapeHtml(tr.note || tr.category)}</div>
              <div class="list-item-sub">${escapeHtml(tr.category)}${
              tr.locationId ? ' · 📍 ' + escapeHtml(getLocationName(tr.locationId)) : ''
            }</div>
            </div>
            <strong class="badge ${tr.type === 'income' ? 'badge-success' : 'badge-danger'}">
              ${tr.type === 'income' ? '+' : '-'}${formatVND(tr.amount)}
            </strong>
          </div>`
          )
          .join('');
    } else {
      dailyTransEl.innerHTML = `<div class="empty-state">Không có khoản thu/chi nào trong ngày ${d0}.</div>`;
    }

    // 3. Daily Sports & Locations
    const sportsAndLocEl = document.getElementById('dailySportsAndLocArea');
    const sportHtml = dayWorkouts.map(
      (wo) => `
      <div class="list-item">
        <div class="list-item-main">
          <div class="list-item-title">🏅 ${escapeHtml(wo.sport)} · ${wo.durationMins} phút</div>
          <div class="list-item-sub">${escapeHtml(wo.detail || wo.intensity)} · 📍 ${escapeHtml(getLocationName(wo.locationId))}</div>
        </div>
        <span class="badge badge-purple">${wo.calories || 0} kcal</span>
      </div>`
    );

    const locHtml = [...dayLocIds].map((id) => {
      const loc = state.locations.find((l) => l.id === id);
      if (!loc) return '';
      return `
      <div class="list-item">
        <div class="list-item-main">
          <div class="list-item-title">📍 ${escapeHtml(loc.name)}</div>
          <div class="list-item-sub">${escapeHtml(loc.address)}</div>
        </div>
        <span class="badge">${loc.commuteMins || 0}p đi lại</span>
      </div>`;
    });

    const combinedHtml = [...sportHtml, ...locHtml].join('');
    sportsAndLocEl.innerHTML = combinedHtml
      ? combinedHtml
      : `<div class="empty-state">Chưa có buổi tập hoặc địa điểm nào được ghi nhận trong ngày ${d0}.</div>`;

    // 4. Cross-module insights & Weekly context
    const weekWorkouts = state.workouts.filter((w) => w.date >= weekStart);
    const weekSportMins = weekWorkouts.reduce((sum, w) => sum + w.durationMins, 0);
    const monthExpense = state.transactions
      .filter((tr) => tr.date.startsWith(monthPrefix) && tr.type === 'expense')
      .reduce((sum, tr) => sum + tr.amount, 0);
    const budgetPct = state.settings.monthlyBudget
      ? Math.round((monthExpense / state.settings.monthlyBudget) * 100)
      : 0;

    const insights = [
      {
        icon: '📊',
        title: `Tỷ trọng chi tiêu ngày ${d0} so với tháng`,
        sub: `Ngày này chi ${formatVND(dayExpense)} (Tháng ${monthPrefix}: ${formatVND(monthExpense)} · ${budgetPct}% ngân sách).`
      },
      {
        icon: '⚖️',
        title:
          dayWorkMins >= 480 && dayWorkouts.length === 0
            ? `Ngày ${d0} làm việc cường độ cao (${formatHours(dayWorkMins)}) và chưa vận động`
            : `Cân bằng ngày ${d0}: ${formatHours(dayWorkMins)} làm việc · ${daySportMins} phút thể thao`,
        sub: `Tuần này đã tập ${weekWorkouts.length}/${state.settings.weeklyWorkoutSessionsGoal} buổi (${weekSportMins} phút).`
      },
      {
        icon: '⚡',
        title: `Chuỗi duy trì thể thao hiện tại: ${calculateStreak()} ngày`,
        sub: `Mục tiêu tuần: ${state.settings.weeklyWorkoutMinsGoal} phút vận động.`
      }
    ];

    document.getElementById('crossInsights').innerHTML = insights
      .map(
        (ins) => `
      <div class="list-item">
        <div class="list-item-main">
          <div class="list-item-title"><span>${ins.icon}</span> ${escapeHtml(ins.title)}</div>
          <div class="list-item-sub">${escapeHtml(ins.sub)}</div>
        </div>
      </div>`
      )
      .join('');
  }

  // ==================== WORK VIEW ====================
  function renderWorkView() {
    const locSelect = document.getElementById('checkinLocation');
    locSelect.innerHTML =
      `<option value="">-- Chọn địa điểm --</option>` +
      state.locations.map((l) => `<option value="${l.id}">${escapeHtml(l.name)}</option>`).join('');

    if (state.activeTimer) {
      locSelect.value = state.activeTimer.locationId || '';
      document.getElementById('checkinTitle').value = state.activeTimer.title || '';
    }

    // Tasks
    const filteredTasks = state.tasks.filter((t) => {
      if (taskFilter === 'todo') return !t.done;
      if (taskFilter === 'done') return t.done;
      return true;
    });

    const taskListEl = document.getElementById('taskList');
    taskListEl.innerHTML = filteredTasks.length
      ? filteredTasks
          .map(
            (t) => `
        <div class="task-item ${t.done ? 'done' : ''}">
          <input type="checkbox" class="task-checkbox" data-toggle-task="${t.id}" ${t.done ? 'checked' : ''} />
          <div class="list-item-main">
            <div class="list-item-title task-title-text">${escapeHtml(t.title)}</div>
            <div class="list-item-sub">
              Hạn: ${t.dueDate || 'Không có'} ·
              <span class="badge ${t.priority === 'high' ? 'badge-danger' : t.priority === 'medium' ? 'badge-warning' : ''}">
                ${t.priority === 'high' ? 'Ưu tiên cao' : t.priority === 'medium' ? 'Trung bình' : 'Thấp'}
              </span>
            </div>
          </div>
          <button class="btn-icon-sm" data-del-task="${t.id}" title="Xóa">🗑</button>
        </div>`
          )
          .join('')
      : `<div class="empty-state">Không có đầu việc nào trong mục này.</div>`;

    // Work sessions table
    const weekStart = getWeekStartISO();
    const weekMins = state.workSessions.filter((w) => w.date >= weekStart).reduce((s, w) => s + w.durationMins, 0);
    document.getElementById('workHoursSummary').innerHTML = `<span class="badge badge-primary">Tuần này: ${formatHours(weekMins)}</span>`;

    const sorted = [...state.workSessions].sort((a, b) => b.date.localeCompare(a.date));
    document.getElementById('workSessionsBody').innerHTML = sorted.length
      ? sorted
          .map(
            (w) => `
        <tr>
          <td>${w.date}</td>
          <td><strong>${escapeHtml(w.title)}</strong></td>
          <td>${escapeHtml(getLocationName(w.locationId))}</td>
          <td class="mono">${w.startTime || '--'} - ${w.endTime || '--'}</td>
          <td><span class="badge badge-primary">${formatHours(w.durationMins)}</span></td>
          <td>${escapeHtml(w.notes || '')}</td>
          <td><button class="btn-icon-sm" data-del-work="${w.id}" title="Xóa">🗑</button></td>
        </tr>`
          )
          .join('')
      : `<tr><td colspan="7"><div class="empty-state">Chưa có ca làm việc nào được lưu.</div></td></tr>`;
  }

  // ==================== LOCATIONS VIEW ====================
  function renderLocationsView() {
    const query = (document.getElementById('locationSearch').value || '').toLowerCase().trim();
    const filtered = state.locations.filter(
      (l) => l.name.toLowerCase().includes(query) || l.address.toLowerCase().includes(query)
    );

    const grid = document.getElementById('locationsGrid');
    grid.innerHTML = filtered.length
      ? filtered
          .map((loc) => {
            const meta = LOCATION_TYPES[loc.type] || LOCATION_TYPES.office;
            const totalMins = state.workSessions
              .filter((w) => w.locationId === loc.id)
              .reduce((s, w) => s + w.durationMins, 0);
            const totalSpend = state.transactions
              .filter((t) => t.locationId === loc.id && t.type === 'expense')
              .reduce((s, t) => s + t.amount, 0);
            const mapUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(loc.address)}`;

            return `
          <div class="card location-card">
            <div class="card-header" style="margin-bottom:4px">
              <h2>${escapeHtml(loc.name)}</h2>
              <span class="badge ${meta.badge}">${meta.label}</span>
            </div>
            <div class="list-item-sub">📍 ${escapeHtml(loc.address)}</div>
            <div class="list-item-sub">🚗 Di chuyển ước tính: <strong>${loc.commuteMins || 0} phút</strong></div>
            ${loc.notes ? `<div class="list-item-sub">📝 ${escapeHtml(loc.notes)}</div>` : ''}
            <div class="location-stats">
              <div><small style="color:var(--text-muted)">Tổng giờ làm</small><br><strong>${formatHours(totalMins)}</strong></div>
              <div><small style="color:var(--text-muted)">Chi phí gắn kết</small><br><strong>${formatVND(totalSpend)}</strong></div>
            </div>
            <div class="location-actions">
              <a class="btn btn-outline btn-xs" href="${mapUrl}" target="_blank" rel="noopener">🗺️ Chỉ đường</a>
              <button class="btn btn-outline btn-xs" data-edit-loc="${loc.id}">✏️ Sửa</button>
              <button class="btn btn-ghost btn-xs" data-del-loc="${loc.id}">🗑 Xóa</button>
            </div>
          </div>`;
          })
          .join('')
      : `<div class="empty-state" style="grid-column:1/-1">Không tìm thấy địa điểm phù hợp.</div>`;
  }

  // ==================== EXPENSES VIEW ====================
  function renderExpensesView() {
    const monthInput = document.getElementById('expenseMonthFilter');
    if (!monthInput.value) monthInput.value = getCurrentMonthPrefix();
    const selectedMonth = monthInput.value;

    const catFilter = document.getElementById('expenseCategoryFilter');
    if (catFilter.options.length <= 1) {
      EXPENSE_CATEGORIES.forEach((c) => {
        const opt = document.createElement('option');
        opt.value = c;
        opt.textContent = c;
        catFilter.appendChild(opt);
      });
    }
    const selectedCat = catFilter.value;

    const monthTrans = state.transactions.filter((t) => t.date.startsWith(selectedMonth));
    const totalExpense = monthTrans.filter((t) => t.type === 'expense').reduce((s, t) => s + t.amount, 0);
    const totalIncome = monthTrans.filter((t) => t.type === 'income').reduce((s, t) => s + t.amount, 0);
    const budget = state.settings.monthlyBudget || 0;
    const remaining = budget - totalExpense;
    const pct = budget ? Math.round((totalExpense / budget) * 100) : 0;

    document.getElementById('expenseKpis').innerHTML = `
      <div class="kpi-card">
        <div class="kpi-top"><span>Tổng chi (${selectedMonth})</span><div class="kpi-icon badge-danger">💸</div></div>
        <div class="kpi-value">${formatVND(totalExpense)}</div>
        <div class="kpi-sub">${monthTrans.filter((t) => t.type === 'expense').length} giao dịch chi</div>
      </div>
      <div class="kpi-card">
        <div class="kpi-top"><span>Tổng thu (${selectedMonth})</span><div class="kpi-icon badge-success">💵</div></div>
        <div class="kpi-value">${formatVND(totalIncome)}</div>
        <div class="kpi-sub">Chênh lệch: ${formatVND(totalIncome - totalExpense)}</div>
      </div>
      <div class="kpi-card">
        <div class="kpi-top"><span>Ngân sách tháng</span><div class="kpi-icon badge-primary">🎯</div></div>
        <div class="kpi-value">${formatVND(budget)}</div>
        <div class="kpi-sub">Đã dùng ${pct}% hạn mức</div>
      </div>
      <div class="kpi-card">
        <div class="kpi-top"><span>Còn lại trong hạn mức</span><div class="kpi-icon ${remaining < 0 ? 'badge-danger' : 'badge-success'}">⚖️</div></div>
        <div class="kpi-value" style="color:${remaining < 0 ? 'var(--danger)' : 'var(--success)'}">${formatVND(remaining)}</div>
        <div class="kpi-sub">${remaining < 0 ? 'Đã vượt ngân sách!' : 'Trong tầm kiểm soát'}</div>
      </div>
    `;

    // Category breakdown
    const catTotals = {};
    monthTrans
      .filter((t) => t.type === 'expense')
      .forEach((t) => {
        catTotals[t.category] = (catTotals[t.category] || 0) + t.amount;
      });
    const sortedCats = Object.entries(catTotals).sort((a, b) => b[1] - a[1]);

    document.getElementById('expenseChartArea').innerHTML = sortedCats.length
      ? sortedCats
          .map(([cat, val]) => {
            const share = totalExpense ? Math.round((val / totalExpense) * 100) : 0;
            return `
          <div class="bar-row">
            <div class="bar-row-head"><span>${escapeHtml(cat)} (${share}%)</span><span>${formatVND(val)}</span></div>
            <div class="progress-track"><div class="progress-fill" style="width:${share}%"></div></div>
          </div>`;
          })
          .join('')
      : `<div class="empty-state">Chưa có khoản chi nào trong tháng ${selectedMonth}.</div>`;

    // By location
    const locTotals = {};
    monthTrans
      .filter((t) => t.type === 'expense')
      .forEach((t) => {
        const key = t.locationId ? getLocationName(t.locationId) : 'Không gắn địa điểm';
        locTotals[key] = (locTotals[key] || 0) + t.amount;
      });
    const sortedLocs = Object.entries(locTotals).sort((a, b) => b[1] - a[1]);
    document.getElementById('expenseByLocationArea').innerHTML = sortedLocs.length
      ? sortedLocs
          .map(
            ([locName, val]) => `
        <div class="list-item">
          <div class="list-item-main"><div class="list-item-title">📍 ${escapeHtml(locName)}</div></div>
          <strong>${formatVND(val)}</strong>
        </div>`
          )
          .join('')
      : `<div class="empty-state">Chưa có dữ liệu chi tiêu theo địa điểm.</div>`;

    // Table
    const tableRows = monthTrans
      .filter((t) => selectedCat === 'all' || t.category === selectedCat)
      .sort((a, b) => b.date.localeCompare(a.date));

    document.getElementById('transactionsBody').innerHTML = tableRows.length
      ? tableRows
          .map(
            (t) => `
        <tr>
          <td>${t.date}</td>
          <td><span class="badge ${t.type === 'income' ? 'badge-success' : 'badge-danger'}">${
              t.type === 'income' ? 'Thu' : 'Chi'
            }</span></td>
          <td>${escapeHtml(t.category)}</td>
          <td>${escapeHtml(t.note || '—')}</td>
          <td>${escapeHtml(getLocationName(t.locationId))}</td>
          <td><strong>${t.type === 'income' ? '+' : '-'}${formatVND(t.amount)}</strong></td>
          <td><button class="btn-icon-sm" data-del-trans="${t.id}" title="Xóa">🗑</button></td>
        </tr>`
          )
          .join('')
      : `<tr><td colspan="7"><div class="empty-state">Không có giao dịch nào phù hợp bộ lọc.</div></td></tr>`;
  }

  // ==================== SPORTS VIEW ====================
  function calculateStreak() {
    const dates = new Set(state.workouts.map((w) => w.date));
    let streak = 0;
    for (let i = 0; i < 30; i++) {
      const d = offsetDateISO(i);
      if (dates.has(d)) streak++;
      else if (i > 0) break;
    }
    return streak;
  }

  function renderSportsView() {
    const weekStart = getWeekStartISO();
    const monthPrefix = getCurrentMonthPrefix();
    const weekWorkouts = state.workouts.filter((w) => w.date >= weekStart);
    const weekMins = weekWorkouts.reduce((s, w) => s + w.durationMins, 0);
    const monthCalories = state.workouts
      .filter((w) => w.date.startsWith(monthPrefix))
      .reduce((s, w) => s + (w.calories || 0), 0);
    const streak = calculateStreak();

    document.getElementById('sportsKpis').innerHTML = `
      <div class="kpi-card">
        <div class="kpi-top"><span>Buổi tập tuần này</span><div class="kpi-icon badge-success">🏅</div></div>
        <div class="kpi-value">${weekWorkouts.length} / ${state.settings.weeklyWorkoutSessionsGoal}</div>
        <div class="kpi-sub">Mục tiêu hàng tuần</div>
      </div>
      <div class="kpi-card">
        <div class="kpi-top"><span>Thời lượng tuần này</span><div class="kpi-icon badge-purple">⏱️</div></div>
        <div class="kpi-value">${weekMins} phút</div>
        <div class="kpi-sub">Mục tiêu: ${state.settings.weeklyWorkoutMinsGoal} phút</div>
      </div>
      <div class="kpi-card">
        <div class="kpi-top"><span>Calo tiêu thụ (tháng)</span><div class="kpi-icon badge-warning">🔥</div></div>
        <div class="kpi-value">${monthCalories.toLocaleString('vi-VN')} kcal</div>
        <div class="kpi-sub">Ước tính theo bộ môn</div>
      </div>
      <div class="kpi-card">
        <div class="kpi-top"><span>Chuỗi duy trì</span><div class="kpi-icon badge-primary">⚡</div></div>
        <div class="kpi-value">${streak} ngày</div>
        <div class="kpi-sub">Tổng ${state.workouts.length} buổi đã lưu</div>
      </div>
    `;

    const pctSessions = Math.min(100, Math.round((weekWorkouts.length / Math.max(1, state.settings.weeklyWorkoutSessionsGoal)) * 100));
    const pctMins = Math.min(100, Math.round((weekMins / Math.max(1, state.settings.weeklyWorkoutMinsGoal)) * 100));
    document.getElementById('sportsGoalDetail').innerHTML = `
      <div class="chart-area">
        <div class="bar-row">
          <div class="bar-row-head"><span>Tiến độ số buổi</span><span>${pctSessions}%</span></div>
          <div class="progress-track"><div class="progress-fill" style="width:${pctSessions}%;background:var(--success)"></div></div>
        </div>
        <div class="bar-row">
          <div class="bar-row-head"><span>Tiến độ thời gian</span><span>${pctMins}%</span></div>
          <div class="progress-track"><div class="progress-fill" style="width:${pctMins}%;background:var(--purple)"></div></div>
        </div>
      </div>
    `;

    const bySport = {};
    state.workouts.forEach((w) => {
      if (!bySport[w.sport]) bySport[w.sport] = { count: 0, mins: 0 };
      bySport[w.sport].count += 1;
      bySport[w.sport].mins += w.durationMins;
    });

    document.getElementById('sportsBreakdown').innerHTML = Object.keys(bySport).length
      ? Object.entries(bySport)
          .sort((a, b) => b[1].mins - a[1].mins)
          .map(
            ([sport, info]) => `
        <div class="list-item">
          <div class="list-item-main">
            <div class="list-item-title">${escapeHtml(sport)}</div>
            <div class="list-item-sub">${info.count} buổi tập</div>
          </div>
          <strong>${info.mins} phút</strong>
        </div>`
          )
          .join('')
      : `<div class="empty-state">Chưa có dữ liệu bộ môn.</div>`;

    const sortedWorkouts = [...state.workouts].sort((a, b) => b.date.localeCompare(a.date));
    document.getElementById('workoutsBody').innerHTML = sortedWorkouts.length
      ? sortedWorkouts
          .map(
            (w) => `
        <tr>
          <td>${w.date}</td>
          <td><strong>${escapeHtml(w.sport)}</strong></td>
          <td>${w.durationMins} phút</td>
          <td>${escapeHtml(w.detail || '—')}</td>
          <td><span class="badge ${w.intensity === 'Cao' ? 'badge-danger' : 'badge-primary'}">${escapeHtml(w.intensity)}</span></td>
          <td>${escapeHtml(getLocationName(w.locationId))}</td>
          <td>${w.calories || 0} kcal</td>
          <td><button class="btn-icon-sm" data-del-workout="${w.id}" title="Xóa">🗑</button></td>
        </tr>`
          )
          .join('')
      : `<tr><td colspan="8"><div class="empty-state">Chưa có buổi tập nào.</div></td></tr>`;
  }

  // ==================== MODALS (CREATE / EDIT) ====================
  const locationOptionsHtml = (selectedId = '') =>
    `<option value="">-- Không chọn --</option>` +
    state.locations
      .map((l) => `<option value="${l.id}" ${l.id === selectedId ? 'selected' : ''}>${escapeHtml(l.name)}</option>`)
      .join('');

  function openQuickAddModal() {
    openModal(
      'Ghi nhanh hoạt động',
      `
      <div class="cards-grid" style="grid-template-columns:repeat(2,1fr);gap:10px">
        <button class="btn btn-outline" id="qaWork" style="justify-content:center;padding:16px">⏱️ Ca làm việc</button>
        <button class="btn btn-outline" id="qaTask" style="justify-content:center;padding:16px">✅ Đầu việc mới</button>
        <button class="btn btn-outline" id="qaExpense" style="justify-content:center;padding:16px">💰 Khoản thu / chi</button>
        <button class="btn btn-outline" id="qaSport" style="justify-content:center;padding:16px">🏃 Buổi tập thể thao</button>
      </div>
      `
    );
    document.getElementById('qaWork').onclick = openManualWorkModal;
    document.getElementById('qaTask').onclick = openTaskModal;
    document.getElementById('qaExpense').onclick = openTransactionModal;
    document.getElementById('qaSport').onclick = openWorkoutModal;
  }

  function openManualWorkModal() {
    openModal(
      'Nhập ca làm việc',
      `
      <form id="manualWorkForm">
        <div class="form-group">
          <label>Nội dung công việc</label>
          <input type="text" name="title" required placeholder="VD: Họp khách hàng, Code dự án..." />
        </div>
        <div class="form-row">
          <div class="form-group">
            <label>Ngày</label>
            <input type="date" name="date" value="${todayISO()}" required />
          </div>
          <div class="form-group">
            <label>Địa điểm làm việc</label>
            <select name="locationId">${locationOptionsHtml()}</select>
          </div>
        </div>
        <div class="form-row">
          <div class="form-group">
            <label>Giờ bắt đầu</label>
            <input type="time" name="startTime" value="08:30" required />
          </div>
          <div class="form-group">
            <label>Giờ kết thúc</label>
            <input type="time" name="endTime" value="17:30" required />
          </div>
        </div>
        <div class="form-group">
          <label>Ghi chú</label>
          <input type="text" name="notes" placeholder="Tùy chọn..." />
        </div>
        <div class="modal-footer">
          <button type="button" class="btn btn-outline" onclick="document.getElementById('modalCloseBtn').click()">Hủy</button>
          <button type="submit" class="btn btn-primary">Lưu ca làm</button>
        </div>
      </form>
      `
    );
    document.getElementById('manualWorkForm').onsubmit = (e) => {
      e.preventDefault();
      const fd = new FormData(e.target);
      const start = fd.get('startTime');
      const end = fd.get('endTime');
      const [sh, sm] = start.split(':').map(Number);
      const [eh, em] = end.split(':').map(Number);
      let mins = eh * 60 + em - (sh * 60 + sm);
      if (mins <= 0) mins = 60;
      state.workSessions.unshift({
        id: uid(),
        date: fd.get('date'),
        title: fd.get('title').trim(),
        locationId: fd.get('locationId'),
        startTime: start,
        endTime: end,
        durationMins: mins,
        notes: fd.get('notes').trim()
      });
      saveState();
      closeModal();
      renderCurrentView();
      showToast('Đã lưu ca làm việc!');
    };
  }

  function openTaskModal() {
    openModal(
      'Thêm đầu việc mới',
      `
      <form id="taskForm">
        <div class="form-group">
          <label>Tên đầu việc</label>
          <input type="text" name="title" required placeholder="VD: Nộp báo cáo chi phí..." />
        </div>
        <div class="form-row">
          <div class="form-group">
            <label>Hạn hoàn thành</label>
            <input type="date" name="dueDate" value="${todayISO()}" />
          </div>
          <div class="form-group">
            <label>Độ ưu tiên</label>
            <select name="priority">
              <option value="high">Cao</option>
              <option value="medium" selected>Trung bình</option>
              <option value="low">Thấp</option>
            </select>
          </div>
        </div>
        <div class="modal-footer">
          <button type="button" class="btn btn-outline" onclick="document.getElementById('modalCloseBtn').click()">Hủy</button>
          <button type="submit" class="btn btn-primary">Thêm đầu việc</button>
        </div>
      </form>
      `
    );
    document.getElementById('taskForm').onsubmit = (e) => {
      e.preventDefault();
      const fd = new FormData(e.target);
      state.tasks.unshift({
        id: uid(),
        title: fd.get('title').trim(),
        dueDate: fd.get('dueDate'),
        priority: fd.get('priority'),
        done: false
      });
      saveState();
      closeModal();
      renderCurrentView();
      showToast('Đã thêm đầu việc!');
    };
  }

  function openLocationModal(existing = null) {
    openModal(
      existing ? 'Sửa địa điểm làm việc' : 'Thêm địa điểm làm việc',
      `
      <form id="locationForm">
        <div class="form-row">
          <div class="form-group">
            <label>Tên địa điểm</label>
            <input type="text" name="name" required value="${escapeHtml(existing?.name || '')}" placeholder="VD: Văn phòng Quận 1" />
          </div>
          <div class="form-group">
            <label>Loại địa điểm</label>
            <select name="type">
              ${Object.entries(LOCATION_TYPES)
                .map(([k, v]) => `<option value="${k}" ${existing?.type === k ? 'selected' : ''}>${v.label}</option>`)
                .join('')}
            </select>
          </div>
        </div>
        <div class="form-group">
          <label>Địa chỉ cụ thể</label>
          <input type="text" name="address" required value="${escapeHtml(existing?.address || '')}" placeholder="Số nhà, đường, quận/huyện..." />
        </div>
        <div class="form-row">
          <div class="form-group">
            <label>Thời gian di chuyển (phút)</label>
            <input type="number" name="commuteMins" min="0" value="${existing?.commuteMins ?? 20}" />
          </div>
          <div class="form-group">
            <label>Ghi chú (gửi xe, liên hệ...)</label>
            <input type="text" name="notes" value="${escapeHtml(existing?.notes || '')}" />
          </div>
        </div>
        <div class="modal-footer">
          <button type="button" class="btn btn-outline" onclick="document.getElementById('modalCloseBtn').click()">Hủy</button>
          <button type="submit" class="btn btn-primary">Lưu địa điểm</button>
        </div>
      </form>
      `
    );
    document.getElementById('locationForm').onsubmit = (e) => {
      e.preventDefault();
      const fd = new FormData(e.target);
      const payload = {
        id: existing ? existing.id : uid(),
        name: fd.get('name').trim(),
        type: fd.get('type'),
        address: fd.get('address').trim(),
        commuteMins: Number(fd.get('commuteMins')) || 0,
        notes: fd.get('notes').trim()
      };
      if (existing) {
        const idx = state.locations.findIndex((l) => l.id === existing.id);
        if (idx !== -1) state.locations[idx] = payload;
      } else {
        state.locations.push(payload);
      }
      saveState();
      closeModal();
      renderCurrentView();
      showToast(existing ? 'Đã cập nhật địa điểm!' : 'Đã thêm địa điểm mới!');
    };
  }

  function openTransactionModal() {
    openModal(
      'Ghi nhận Thu / Chi',
      `
      <form id="transactionForm">
        <div class="form-row">
          <div class="form-group">
            <label>Loại giao dịch</label>
            <select name="type">
              <option value="expense">Khoản Chi (-)</option>
              <option value="income">Khoản Thu (+)</option>
            </select>
          </div>
          <div class="form-group">
            <label>Số tiền (VNĐ)</label>
            <input type="number" name="amount" min="1000" step="1000" required placeholder="50000" />
          </div>
        </div>
        <div class="form-row">
          <div class="form-group">
            <label>Danh mục</label>
            <select name="category">
              ${EXPENSE_CATEGORIES.map((c) => `<option value="${c}">${c}</option>`).join('')}
            </select>
          </div>
          <div class="form-group">
            <label>Ngày</label>
            <input type="date" name="date" value="${todayISO()}" required />
          </div>
        </div>
        <div class="form-group">
          <label>Gắn với địa điểm (tùy chọn)</label>
          <select name="locationId">${locationOptionsHtml()}</select>
        </div>
        <div class="form-group">
          <label>Mô tả / Ghi chú</label>
          <input type="text" name="note" placeholder="VD: Ăn trưa, đổ xăng đi gặp khách..." />
        </div>
        <div class="modal-footer">
          <button type="button" class="btn btn-outline" onclick="document.getElementById('modalCloseBtn').click()">Hủy</button>
          <button type="submit" class="btn btn-primary">Lưu giao dịch</button>
        </div>
      </form>
      `
    );
    document.getElementById('transactionForm').onsubmit = (e) => {
      e.preventDefault();
      const fd = new FormData(e.target);
      state.transactions.unshift({
        id: uid(),
        type: fd.get('type'),
        amount: Number(fd.get('amount')) || 0,
        category: fd.get('category'),
        date: fd.get('date'),
        locationId: fd.get('locationId'),
        note: fd.get('note').trim()
      });
      saveState();
      closeModal();
      renderCurrentView();
      showToast('Đã lưu giao dịch!');
    };
  }

  function openWorkoutModal() {
    openModal(
      'Ghi buổi tập thể thao',
      `
      <form id="workoutForm">
        <div class="form-row">
          <div class="form-group">
            <label>Bộ môn</label>
            <select name="sport">
              ${SPORT_TYPES.map((s) => `<option value="${s.name}">${s.icon} ${s.name}</option>`).join('')}
            </select>
          </div>
          <div class="form-group">
            <label>Ngày tập</label>
            <input type="date" name="date" value="${todayISO()}" required />
          </div>
        </div>
        <div class="form-row">
          <div class="form-group">
            <label>Thời lượng (phút)</label>
            <input type="number" name="durationMins" min="5" value="45" required />
          </div>
          <div class="form-group">
            <label>Cường độ</label>
            <select name="intensity">
              <option value="Nhẹ">Nhẹ</option>
              <option value="Trung bình" selected>Trung bình</option>
              <option value="Cao">Cao</option>
            </select>
          </div>
        </div>
        <div class="form-row">
          <div class="form-group">
            <label>Quãng đường / Chi tiết</label>
            <input type="text" name="detail" placeholder="VD: 5km, 4 hiệp..." />
          </div>
          <div class="form-group">
            <label>Địa điểm tập</label>
            <select name="locationId">${locationOptionsHtml('loc-gym')}</select>
          </div>
        </div>
        <div class="modal-footer">
          <button type="button" class="btn btn-outline" onclick="document.getElementById('modalCloseBtn').click()">Hủy</button>
          <button type="submit" class="btn btn-primary">Lưu buổi tập</button>
        </div>
      </form>
      `
    );
    document.getElementById('workoutForm').onsubmit = (e) => {
      e.preventDefault();
      const fd = new FormData(e.target);
      const sportName = fd.get('sport');
      const mins = Number(fd.get('durationMins')) || 30;
      const sportMeta = SPORT_TYPES.find((s) => s.name === sportName) || { calPerMin: 7 };
      state.workouts.unshift({
        id: uid(),
        date: fd.get('date'),
        sport: sportName,
        durationMins: mins,
        intensity: fd.get('intensity'),
        detail: fd.get('detail').trim(),
        locationId: fd.get('locationId'),
        calories: Math.round(mins * sportMeta.calPerMin)
      });
      saveState();
      closeModal();
      renderCurrentView();
      showToast('Đã ghi nhận buổi tập!');
    };
  }

  function openBudgetModal() {
    openModal(
      'Cài đặt ngân sách chi tiêu tháng',
      `
      <form id="budgetForm">
        <div class="form-group">
          <label>Hạn mức chi tiêu tháng (VNĐ)</label>
          <input type="number" name="monthlyBudget" min="0" step="100000" value="${state.settings.monthlyBudget}" required />
        </div>
        <div class="modal-footer">
          <button type="button" class="btn btn-outline" onclick="document.getElementById('modalCloseBtn').click()">Hủy</button>
          <button type="submit" class="btn btn-primary">Cập nhật</button>
        </div>
      </form>
      `
    );
    document.getElementById('budgetForm').onsubmit = (e) => {
      e.preventDefault();
      state.settings.monthlyBudget = Number(new FormData(e.target).get('monthlyBudget')) || 0;
      saveState();
      closeModal();
      renderCurrentView();
      showToast('Đã cập nhật ngân sách tháng!');
    };
  }

  function openSportsGoalModal() {
    openModal(
      'Mục tiêu thể thao hàng tuần',
      `
      <form id="sportsGoalForm">
        <div class="form-row">
          <div class="form-group">
            <label>Số buổi / tuần</label>
            <input type="number" name="sessions" min="1" max="14" value="${state.settings.weeklyWorkoutSessionsGoal}" required />
          </div>
          <div class="form-group">
            <label>Tổng phút / tuần</label>
            <input type="number" name="mins" min="15" step="15" value="${state.settings.weeklyWorkoutMinsGoal}" required />
          </div>
        </div>
        <div class="modal-footer">
          <button type="button" class="btn btn-outline" onclick="document.getElementById('modalCloseBtn').click()">Hủy</button>
          <button type="submit" class="btn btn-primary">Lưu mục tiêu</button>
        </div>
      </form>
      `
    );
    document.getElementById('sportsGoalForm').onsubmit = (e) => {
      e.preventDefault();
      const fd = new FormData(e.target);
      state.settings.weeklyWorkoutSessionsGoal = Number(fd.get('sessions')) || 3;
      state.settings.weeklyWorkoutMinsGoal = Number(fd.get('mins')) || 150;
      saveState();
      closeModal();
      renderCurrentView();
      showToast('Đã cập nhật mục tiêu thể thao!');
    };
  }

  function openDataModal() {
    const syncCfg = getSyncConfig();
    openModal(
      'Quản lý, Đồng bộ & Sao lưu dữ liệu',
      `
      <div style="display:flex;flex-direction:column;gap:14px">
        <div style="padding:12px;border:1px solid var(--border);border-radius:var(--radius-sm);background:var(--surface-2)">
          <strong style="display:block;margin-bottom:6px">☁️ Đồng bộ giữa Máy tính & Điện thoại (GitHub Gist)</strong>
          <p style="font-size:0.8rem;color:var(--text-muted);margin-bottom:10px">
            Dùng GitHub Personal Access Token (quyền <code>gist</code>) để đồng bộ dữ liệu bí mật giữa các thiết bị khi chạy trên GitHub Pages.
          </p>
          <div class="form-group">
            <label>GitHub Token (lưu riêng trên thiết bị này)</label>
            <input type="password" id="syncTokenInput" value="${escapeHtml(syncCfg.token || '')}" placeholder="ghp_xxxxxxxxxxxx" />
          </div>
          <div class="form-group">
            <label>Gist ID (để trống nếu tạo mới lần đầu)</label>
            <input type="text" id="syncGistIdInput" value="${escapeHtml(syncCfg.gistId || '')}" placeholder="VD: a1b2c3d4e5f6..." />
          </div>
          <label style="display:flex;align-items:center;gap:8px;font-size:0.82rem;margin-bottom:10px;cursor:pointer">
            <input type="checkbox" id="syncAutoCheck" style="width:auto" ${syncCfg.autoSync ? 'checked' : ''} />
            Tự động đẩy lên GitHub khi có thay đổi
          </label>
          ${syncCfg.lastSync ? `<div style="font-size:0.78rem;color:var(--text-muted);margin-bottom:8px">Lần đồng bộ cuối: ${escapeHtml(syncCfg.lastSync)}</div>` : ''}
          <div style="display:flex;gap:8px;flex-wrap:wrap">
            <button class="btn btn-primary btn-sm" id="gistPushBtn">⬆️ Đẩy lên GitHub</button>
            <button class="btn btn-outline btn-sm" id="gistPullBtn">⬇️ Tải từ GitHub</button>
          </div>
        </div>

        <button class="btn btn-outline" id="exportJsonBtn">⬇️ Tải xuống bản sao lưu (.json)</button>
        <label class="btn btn-outline" style="justify-content:center;cursor:pointer">
          ⬆️ Nhập dữ liệu từ file (.json)
          <input type="file" id="importJsonInput" accept="application/json" hidden />
        </label>
        <button class="btn btn-outline" id="resetSeedBtn">🔄 Nạp lại dữ liệu mẫu ban đầu</button>
        <button class="btn btn-danger" id="clearAllBtn">🗑 Xóa toàn bộ dữ liệu</button>
      </div>
      `
    );

    const persistSyncInputs = () => {
      const token = document.getElementById('syncTokenInput').value.trim();
      const gistId = document.getElementById('syncGistIdInput').value.trim();
      const autoSync = document.getElementById('syncAutoCheck').checked;
      saveSyncConfig({ ...getSyncConfig(), token, gistId, autoSync });
    };

    document.getElementById('syncAutoCheck').onchange = persistSyncInputs;
    document.getElementById('gistPushBtn').onclick = async () => {
      persistSyncInputs();
      await pushToGitHubGist(false);
      openDataModal();
    };
    document.getElementById('gistPullBtn').onclick = async () => {
      persistSyncInputs();
      await pullFromGitHubGist();
      closeModal();
    };

    document.getElementById('exportJsonBtn').onclick = () => {
      const blob = new Blob([JSON.stringify(state, null, 2)], { type: 'application/json' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `qqn-backup-${todayISO()}.json`;
      a.click();
      URL.revokeObjectURL(url);
      showToast('Đã xuất file sao lưu!');
    };

    document.getElementById('importJsonInput').onchange = (e) => {
      const file = e.target.files[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = () => {
        try {
          const parsed = JSON.parse(reader.result);
          if (!parsed.locations || !parsed.transactions) throw new Error('Invalid');
          state = parsed;
          saveState();
          closeModal();
          renderCurrentView();
          showToast('Đã khôi phục dữ liệu thành công!');
        } catch {
          showToast('File JSON không đúng định dạng!');
        }
      };
      reader.readAsText(file);
    };

    document.getElementById('resetSeedBtn').onclick = () => {
      state = createSeedState();
      saveState();
      closeModal();
      renderCurrentView();
      showToast('Đã nạp lại dữ liệu mẫu!');
    };

    document.getElementById('clearAllBtn').onclick = () => {
      state = {
        locations: [],
        workSessions: [],
        tasks: [],
        transactions: [],
        workouts: [],
        settings: { monthlyBudget: 5000000, weeklyWorkoutSessionsGoal: 3, weeklyWorkoutMinsGoal: 150 },
        activeTimer: null
      };
      saveState();
      closeModal();
      renderCurrentView();
      showToast('Đã xóa sạch dữ liệu!');
    };
  }

  // ==================== EVENT BINDINGS ====================
  function bindEvents() {
    // Navigation
    document.querySelectorAll('.nav-item, .bottom-nav-item').forEach((btn) => {
      btn.addEventListener('click', () => switchView(btn.dataset.view));
    });

    document.addEventListener('click', (e) => {
      const jump = e.target.closest('[data-jump]');
      if (jump) switchView(jump.dataset.jump);

      const toggleTask = e.target.closest('[data-toggle-task]');
      if (toggleTask) {
        const task = state.tasks.find((t) => t.id === toggleTask.dataset.toggleTask);
        if (task) {
          task.done = toggleTask.checked;
          saveState();
          renderWorkView();
        }
      }

      const delTask = e.target.closest('[data-del-task]');
      if (delTask) {
        state.tasks = state.tasks.filter((t) => t.id !== delTask.dataset.delTask);
        saveState();
        renderWorkView();
        showToast('Đã xóa đầu việc');
      }

      const delWork = e.target.closest('[data-del-work]');
      if (delWork) {
        state.workSessions = state.workSessions.filter((w) => w.id !== delWork.dataset.delWork);
        saveState();
        renderWorkView();
        showToast('Đã xóa ca làm việc');
      }

      const editLoc = e.target.closest('[data-edit-loc]');
      if (editLoc) {
        const loc = state.locations.find((l) => l.id === editLoc.dataset.editLoc);
        if (loc) openLocationModal(loc);
      }

      const delLoc = e.target.closest('[data-del-loc]');
      if (delLoc) {
        state.locations = state.locations.filter((l) => l.id !== delLoc.dataset.delLoc);
        saveState();
        renderLocationsView();
        showToast('Đã xóa địa điểm');
      }

      const delTrans = e.target.closest('[data-del-trans]');
      if (delTrans) {
        state.transactions = state.transactions.filter((t) => t.id !== delTrans.dataset.delTrans);
        saveState();
        renderExpensesView();
        showToast('Đã xóa giao dịch');
      }

      const delWorkout = e.target.closest('[data-del-workout]');
      if (delWorkout) {
        state.workouts = state.workouts.filter((w) => w.id !== delWorkout.dataset.delWorkout);
        saveState();
        renderSportsView();
        showToast('Đã xóa buổi tập');
      }
    });

    // Task filters
    document.getElementById('taskFilterPills').addEventListener('click', (e) => {
      const pill = e.target.closest('.pill');
      if (!pill) return;
      taskFilter = pill.dataset.filter;
      document.querySelectorAll('#taskFilterPills .pill').forEach((p) => p.classList.remove('active'));
      pill.classList.add('active');
      renderWorkView();
    });

    // Theme & Data
    document.getElementById('themeToggleBtn').onclick = toggleTheme;
    document.getElementById('mobileThemeBtn').onclick = toggleTheme;
    document.getElementById('dataMenuBtn').onclick = openDataModal;
    document.getElementById('mobileDataBtn').onclick = openDataModal;

    // Modals & Quick Actions
    document.getElementById('modalCloseBtn').onclick = closeModal;
    document.getElementById('modalBackdrop').addEventListener('click', (e) => {
      if (e.target.id === 'modalBackdrop') closeModal();
    });
    document.getElementById('quickAddBtn').onclick = openQuickAddModal;
    document.getElementById('startWorkBtn').onclick = startWorkTimer;
    document.getElementById('stopWorkBtn').onclick = stopWorkTimer;
    document.getElementById('sidebarStopBtn').onclick = stopWorkTimer;
    document.getElementById('openManualWorkBtn').onclick = openManualWorkModal;
    document.getElementById('addTaskBtn').onclick = openTaskModal;
    document.getElementById('addLocationBtn').onclick = () => openLocationModal(null);
    document.getElementById('addTransactionBtn').onclick = openTransactionModal;
    document.getElementById('editBudgetBtn').onclick = openBudgetModal;
    document.getElementById('addWorkoutBtn').onclick = openWorkoutModal;
    document.getElementById('editSportsGoalBtn').onclick = openSportsGoalModal;

    // Filters
    document.getElementById('dashboardDatePicker').addEventListener('change', (e) => {
      if (e.target.value) {
        selectedDashboardDate = e.target.value;
        renderDashboard();
      }
    });
    document.getElementById('prevDayBtn').onclick = () => {
      selectedDashboardDate = shiftDateISO(selectedDashboardDate, -1);
      renderDashboard();
    };
    document.getElementById('nextDayBtn').onclick = () => {
      selectedDashboardDate = shiftDateISO(selectedDashboardDate, 1);
      renderDashboard();
    };
    document.getElementById('dashboardTodayBtn').onclick = () => {
      selectedDashboardDate = todayISO();
      renderDashboard();
    };
    document.getElementById('locationSearch').addEventListener('input', renderLocationsView);
    document.getElementById('expenseMonthFilter').addEventListener('change', renderExpensesView);
    document.getElementById('expenseCategoryFilter').addEventListener('change', renderExpensesView);
  }

  // ==================== INIT ====================
  function init() {
    initTheme();
    const nowLabel = new Intl.DateTimeFormat('vi-VN', {
      weekday: 'long',
      day: '2-digit',
      month: '2-digit',
      year: 'numeric'
    }).format(new Date());
    document.getElementById('currentDateLabel').textContent = nowLabel;

    bindEvents();
    renderCurrentView();
    timerInterval = setInterval(updateTimerUI, 1000);
  }

  init();
})();
