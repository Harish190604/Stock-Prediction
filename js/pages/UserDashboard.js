window.pages = window.pages || {};

window.pages.UserDashboard = async function (container) {
  const user = window.auth.getUser();
  let wallet = null;
  let recentOptions = [];
  let unreadNotifs = [];

  function render() {
    const activeCount = recentOptions.filter((o) => o.status === 'PENDING').length;

    container.innerHTML = `
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 bg-white">
        <!-- Welcome Banner -->
        <div class="p-6 rounded-2xl bg-gradient-to-r from-slate-900 to-slate-800 text-white shadow-sm mb-8 flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
          <div>
            <span class="text-xs uppercase font-semibold text-emerald-400 tracking-wider">Trading Dashboard</span>
            <h1 class="text-2xl font-bold mt-1">Hello, ${user?.full_name || user?.username}</h1>
            <p class="text-xs text-slate-300 mt-1">
              Analyze stock signals with AI, buy CALL or PUT options, and track profit payouts.
            </p>
          </div>

          <div class="flex gap-3">
            <a
              href="#/stock-analysis"
              class="px-4 py-2 bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold rounded-lg shadow-xs flex items-center space-x-1.5 transition-colors"
            >
              <i data-lucide="sparkles" class="w-4 h-4"></i>
              <span>New Prediction</span>
            </a>
            <a
              href="#/wallet"
              class="px-4 py-2 bg-slate-700 hover:bg-slate-600 text-white text-xs font-semibold rounded-lg transition-colors"
            >
              Manage Wallet
            </a>
          </div>
        </div>

        <!-- Metrics Row -->
        <div class="grid grid-cols-1 sm:grid-cols-3 gap-6 mb-8">
          <div class="p-5 rounded-2xl border border-slate-200 bg-white shadow-xs">
            <div class="flex justify-between items-center text-slate-500 mb-2">
              <span class="text-xs font-semibold uppercase">Wallet Balance</span>
              <i data-lucide="dollar-sign" class="w-5 h-5 text-emerald-600"></i>
            </div>
            <div class="text-2xl font-bold text-slate-900">
              ₹${wallet ? Number(wallet.balance).toFixed(2) : '0.00'}
            </div>
            <span class="text-[11px] text-slate-400">Available for trading options</span>
          </div>

          <div class="p-5 rounded-2xl border border-slate-200 bg-white shadow-xs">
            <div class="flex justify-between items-center text-slate-500 mb-2">
              <span class="text-xs font-semibold uppercase">Active Options</span>
              <i data-lucide="layers" class="w-5 h-5 text-blue-600"></i>
            </div>
            <div class="text-2xl font-bold text-slate-900">
              ${activeCount} Active
            </div>
            <span class="text-[11px] text-slate-400">Awaiting market price adjustment</span>
          </div>

          <div class="p-5 rounded-2xl border border-slate-200 bg-white shadow-xs">
            <div class="flex justify-between items-center text-slate-500 mb-2">
              <span class="text-xs font-semibold uppercase">Unread Notifications</span>
              <i data-lucide="bell" class="w-5 h-5 text-amber-500"></i>
            </div>
            <div class="text-2xl font-bold text-slate-900">
              ${unreadNotifs.length} Alerts
            </div>
            <span class="text-[11px] text-slate-400">Settlement alerts and price movements</span>
          </div>
        </div>

        <!-- 2-Column Section -->
        <div class="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <!-- Recent Options -->
          <div class="border border-slate-200 rounded-2xl p-5 bg-white shadow-xs">
            <div class="flex justify-between items-center mb-4">
              <h3 class="font-bold text-slate-900 text-sm">Recent Option Positions</h3>
              <a href="#/options" class="text-xs text-emerald-600 hover:text-emerald-700 font-semibold flex items-center">
                View All <i data-lucide="arrow-right" class="w-3.5 h-3.5 ml-1"></i>
              </a>
            </div>

            ${
              recentOptions.length === 0
                ? `<div class="p-6 text-center text-xs text-slate-400">No options placed yet.</div>`
                : `<div class="space-y-3">
                    ${recentOptions
                      .map(
                        (o) => `
                      <div class="p-3 rounded-xl border border-slate-100 bg-slate-50 flex items-center justify-between">
                        <div>
                          <div class="flex items-center space-x-2">
                            <span class="font-bold text-slate-900 text-sm">${o.stock_symbol}</span>
                            <span class="text-[10px] font-bold px-1.5 py-0.5 rounded ${
                              o.option_type === 'CALL'
                                ? 'bg-emerald-100 text-emerald-800'
                                : 'bg-rose-100 text-rose-800'
                            }">
                              ${o.option_type}
                            </span>
                          </div>
                          <div class="text-xs text-slate-500 mt-0.5">
                            Entry: ₹${o.entry_stock_price} | Fee: -₹${o.premium_fee}
                          </div>
                        </div>
                        <div class="text-right">
                          <span class="text-xs font-semibold px-2 py-0.5 rounded-full ${
                            o.status === 'SETTLED'
                              ? 'bg-blue-100 text-blue-800'
                              : 'bg-amber-100 text-amber-800'
                          }">
                            ${o.status}
                          </span>
                          ${
                            o.status === 'SETTLED'
                              ? `<div class="text-xs font-bold text-emerald-600 mt-1">+₹${o.net_credited}</div>`
                              : ''
                          }
                        </div>
                      </div>
                    `
                      )
                      .join('')}
                  </div>`
            }
          </div>

          <!-- Latest Notifications Preview -->
          <div class="border border-slate-200 rounded-2xl p-5 bg-white shadow-xs">
            <div class="flex justify-between items-center mb-4">
              <h3 class="font-bold text-slate-900 text-sm">Latest Settlement Alerts</h3>
              <a href="#/notifications" class="text-xs text-emerald-600 hover:text-emerald-700 font-semibold flex items-center">
                Notifications Center <i data-lucide="arrow-right" class="w-3.5 h-3.5 ml-1"></i>
              </a>
            </div>

            ${
              unreadNotifs.length === 0
                ? `<div class="p-6 text-center text-xs text-slate-400">No unread notifications.</div>`
                : `<div class="space-y-3">
                    ${unreadNotifs
                      .map(
                        (n) => `
                      <div class="p-3 rounded-xl border border-emerald-200 bg-emerald-50/30">
                        <div class="font-bold text-xs text-slate-900">${n.title}</div>
                        <p class="text-xs text-slate-600 mt-1">${n.message}</p>
                      </div>
                    `
                      )
                      .join('')}
                  </div>`
            }
          </div>
        </div>
      </div>
    `;
    if (window.lucide) window.lucide.createIcons();
  }

  render();

  if (user) {
    try {
      const [wRes, oRes, nRes] = await Promise.all([
        window.api.getWallet(user.id),
        window.api.getMyOptions(user.id),
        window.api.getNotifications(user.id, true),
      ]);
      if (wRes.wallet) wallet = wRes.wallet;
      if (oRes.orders) recentOptions = oRes.orders.slice(0, 5);
      if (nRes.notifications) unreadNotifs = nRes.notifications.slice(0, 4);
      render();
    } catch (e) {
      console.error(e);
    }
  }
};
