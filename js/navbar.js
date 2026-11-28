(function () {
  let unreadCount = 0;
  let badgeCounts = { CALL_PENDING: 0, PUT_PENDING: 0 };
  let statusInterval = null;

  async function fetchStatus() {
    const user = window.auth.getUser();
    if (!user) return;
    if (user.role !== 'admin') {
      try {
        const notifRes = await window.api.getNotifications(user.id, true);
        if (notifRes.notifications) {
          unreadCount = notifRes.notifications.length;
          renderNavbar();
        }
      } catch (e) {}
    } else {
      try {
        const countsRes = await window.api.getOptionCounts();
        if (countsRes.counts) {
          badgeCounts = countsRes.counts;
          renderNavbar();
        }
      } catch (e) {}
    }
  }

  function isActive(path) {
    const current = window.location.hash.replace('#', '') || '/';
    return current === path;
  }

  function linkClass(path) {
    return `px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
      isActive(path)
        ? 'bg-slate-100 text-emerald-700 font-semibold'
        : 'text-slate-600 hover:text-slate-900'
    }`;
  }

  function renderNavbar() {
    const root = document.getElementById('navbar-root');
    if (!root) return;
    const user = window.auth.getUser();

    let navLinksHtml = '';
    if (user) {
      if (user.role === 'admin') {
        navLinksHtml = `
          <a href="#/admin/dashboard" class="${linkClass('/admin/dashboard')}">Dashboard</a>
          <a href="#/admin/stocks" class="${linkClass('/admin/stocks')}">Manage Stocks</a>
          <a href="#/admin/options" class="relative px-3 py-2 rounded-lg text-sm font-medium transition-colors flex items-center space-x-1.5 ${
            isActive('/admin/options')
              ? 'bg-slate-100 text-emerald-700 font-semibold'
              : 'text-slate-600 hover:text-slate-900'
          }">
            <span>Manage Options</span>
            ${
              badgeCounts.CALL_PENDING > 0
                ? `<span class="inline-flex items-center px-1.5 py-0.5 rounded-full text-xs font-bold bg-emerald-100 text-emerald-800 border border-emerald-300">CALL: ${badgeCounts.CALL_PENDING}</span>`
                : ''
            }
            ${
              badgeCounts.PUT_PENDING > 0
                ? `<span class="inline-flex items-center px-1.5 py-0.5 rounded-full text-xs font-bold bg-rose-100 text-rose-800 border border-rose-300">PUT: ${badgeCounts.PUT_PENDING}</span>`
                : ''
            }
          </a>
          <a href="#/admin/settlement" class="${linkClass('/admin/settlement')}">Settlements</a>
          <a href="#/admin/users" class="${linkClass('/admin/users')}">Users</a>
          <a href="#/admin/notifications" class="${linkClass('/admin/notifications')}">Broadcast Logs</a>
        `;
      } else {
        navLinksHtml = `
          <a href="#/dashboard" class="${linkClass('/dashboard')}">Dashboard</a>
          <a href="#/stock-analysis" class="${linkClass('/stock-analysis')}">Stock Analysis &amp; Signal</a>
          <a href="#/options" class="${linkClass('/options')}">Options &amp; Calls</a>
          <a href="#/history" class="${linkClass('/history')}">History</a>
          <a href="#/wallet" class="${linkClass('/wallet')}">Wallet</a>
        `;
      }
    } else {
      navLinksHtml = `
        <a href="#/" class="px-3 py-2 rounded-lg text-sm font-medium text-slate-600 hover:text-slate-900">Home</a>
      `;
    }

    let userActionsHtml = '';
    if (user) {
      userActionsHtml = `
        ${
          user.role !== 'admin'
            ? `<a href="#/notifications" class="relative p-2 text-slate-500 hover:text-slate-800 rounded-lg hover:bg-slate-100 transition-colors" title="Notifications">
                <i data-lucide="bell" class="w-5 h-5"></i>
                ${
                  unreadCount > 0
                    ? `<span class="absolute top-1 right-1 w-4 h-4 bg-rose-500 text-white text-[10px] font-bold rounded-full flex items-center justify-center animate-pulse">${unreadCount}</span>`
                    : ''
                }
              </a>`
            : ''
        }
        <div class="flex items-center space-x-2 pl-2 border-l border-slate-200">
          <div class="flex flex-col text-right">
            <span class="text-xs font-semibold text-slate-800">${user.full_name || user.username}</span>
            <span class="text-[11px] text-slate-500 capitalize flex items-center justify-end space-x-1">
              ${
                user.role === 'admin'
                  ? `<span class="inline-flex items-center text-amber-600 font-semibold"><i data-lucide="shield" class="w-3 h-3 mr-0.5"></i> Admin</span>`
                  : `<span>₹${Number(user.balance || 0).toFixed(2)}</span>`
              }
            </span>
          </div>
          <button id="logout-btn" class="p-2 text-slate-500 hover:text-rose-600 hover:bg-rose-50 rounded-lg transition-colors ml-1" title="Log out">
            <i data-lucide="log-out" class="w-5 h-5"></i>
          </button>
        </div>
      `;
    } else {
      userActionsHtml = `
        <div class="flex items-center space-x-2">
          <a href="#/login" class="px-4 py-2 text-sm font-medium text-slate-700 hover:text-emerald-700 rounded-lg hover:bg-slate-50">Sign In</a>
          <a href="#/register" class="px-4 py-2 text-sm font-medium text-white bg-emerald-600 hover:bg-emerald-700 rounded-lg shadow-xs transition-colors">Register Free</a>
        </div>
      `;
    }

    root.innerHTML = `
      <header class="sticky top-0 z-50 bg-white border-b border-slate-200 shadow-xs">
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div class="flex justify-between h-16 items-center">
            <a href="#/" class="flex items-center space-x-2">
              <div class="w-10 h-10 rounded-xl bg-gradient-to-tr from-emerald-600 to-teal-500 flex items-center justify-center text-white shadow-sm">
                <i data-lucide="trending-up" class="w-6 h-6"></i>
              </div>
              <div>
                <span class="text-xl font-bold tracking-tight text-slate-900">
                  Alpha<span class="text-emerald-600">Signal</span>
                </span>
                <span class="block text-[10px] uppercase font-semibold tracking-wider text-slate-400">
                  AI Trading &amp; Options
                </span>
              </div>
            </a>

            <nav class="hidden md:flex items-center space-x-1">
              ${navLinksHtml}
            </nav>

            <div class="flex items-center space-x-3">
              ${userActionsHtml}
            </div>
          </div>
        </div>
      </header>
    `;

    const logoutBtn = document.getElementById('logout-btn');
    if (logoutBtn) {
      logoutBtn.addEventListener('click', () => {
        window.auth.logoutUser();
        window.location.hash = '#/';
      });
    }

    if (window.lucide) {
      window.lucide.createIcons();
    }
  }

  window.renderNavbar = renderNavbar;
  window.startNavbarPolling = function () {
    if (statusInterval) clearInterval(statusInterval);
    fetchStatus();
    statusInterval = setInterval(fetchStatus, 4000);
  };
})();
