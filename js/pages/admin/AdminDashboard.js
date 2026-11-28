window.pages = window.pages || {};

window.pages.AdminDashboard = async function (container) {
  let summary = null;

  function render() {
    const badgeCounts = summary?.badge_counts || {
      CALL_PENDING: 0,
      PUT_PENDING: 0,
      TOTAL_PENDING: 0,
    };

    container.innerHTML = `
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 bg-white">
        <!-- Header -->
        <div class="flex flex-col md:flex-row justify-between items-start md:items-center pb-6 border-b border-slate-200 mb-8 gap-4">
          <div>
            <div class="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold bg-amber-100 text-amber-800 mb-2">
              <i data-lucide="shield" class="w-3.5 h-3.5 mr-1"></i> Administrator Control Room
            </div>
            <h1 class="text-2xl font-bold text-slate-900">Admin Live Command Dashboard</h1>
            <p class="text-sm text-slate-500 mt-0.5">
              Real-time pending CALL/PUT option badges, manual stock adjustments, and settlement dispatcher.
            </p>
          </div>

          <button
            id="refresh-admin-summary-btn"
            class="px-4 py-2 border border-slate-300 rounded-lg text-xs font-semibold text-slate-700 hover:bg-slate-50 flex items-center space-x-1.5"
          >
            <i data-lucide="refresh-cw" class="w-3.5 h-3.5"></i>
            <span>Refresh Metrics</span>
          </button>
        </div>

        <!-- Live User Option Orders -->
        <div class="p-6 rounded-2xl bg-gradient-to-r from-slate-900 to-slate-800 text-white mb-8 shadow-sm">
          <h2 class="text-sm font-semibold uppercase tracking-wider text-slate-400 mb-4">
            Live User Option Orders (Number Badges)
          </h2>

          <div class="grid grid-cols-1 sm:grid-cols-3 gap-6">
            <div class="p-4 rounded-xl bg-slate-800/80 border border-slate-700 flex items-center justify-between">
              <div>
                <span class="text-xs text-slate-400 uppercase font-semibold">Active CALL Requests</span>
                <div class="text-3xl font-extrabold text-emerald-400 mt-1">
                  ${badgeCounts.CALL_PENDING}
                </div>
                <span class="text-[11px] text-slate-400">Bullish traders awaiting price rise</span>
              </div>
              <span class="inline-flex items-center px-2.5 py-1 rounded-full text-xs font-bold bg-emerald-500/20 text-emerald-300 border border-emerald-500/30">
                CALL BADGE: ${badgeCounts.CALL_PENDING}
              </span>
            </div>

            <div class="p-4 rounded-xl bg-slate-800/80 border border-slate-700 flex items-center justify-between">
              <div>
                <span class="text-xs text-slate-400 uppercase font-semibold">Active PUT Requests</span>
                <div class="text-3xl font-extrabold text-rose-400 mt-1">
                  ${badgeCounts.PUT_PENDING}
                </div>
                <span class="text-[11px] text-slate-400">Bearish traders awaiting price drop</span>
              </div>
              <span class="inline-flex items-center px-2.5 py-1 rounded-full text-xs font-bold bg-rose-500/20 text-rose-300 border border-rose-500/30">
                PUT BADGE: ${badgeCounts.PUT_PENDING}
              </span>
            </div>

            <div class="p-4 rounded-xl bg-slate-800/80 border border-slate-700 flex items-center justify-between">
              <div>
                <span class="text-xs text-slate-400 uppercase font-semibold">Total Pending Settlements</span>
                <div class="text-3xl font-extrabold text-amber-400 mt-1">
                  ${badgeCounts.TOTAL_PENDING}
                </div>
                <span class="text-[11px] text-slate-400">Orders settled automatically upon price edit</span>
              </div>
              <a
                href="#/admin/stocks"
                class="px-3 py-1.5 bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold rounded-lg transition-colors"
              >
                Adjust Stocks &rarr;
              </a>
            </div>
          </div>
        </div>

        <!-- Quick Navigation Cards -->
        <div class="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <a
            href="#/admin/stocks"
            class="p-5 rounded-2xl border border-slate-200 bg-white hover:border-emerald-500 hover:shadow-xs transition-all group"
          >
            <div class="w-10 h-10 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center mb-3 group-hover:scale-105 transition-transform">
              <i data-lucide="trending-up" class="w-5 h-5"></i>
            </div>
            <h3 class="font-bold text-slate-900 text-sm">Manually Edit Stocks</h3>
            <p class="text-xs text-slate-500 mt-1">
              Increase or decrease stock prices to trigger automatic user option payouts.
            </p>
          </a>

          <a
            href="#/admin/options"
            class="p-5 rounded-2xl border border-slate-200 bg-white hover:border-emerald-500 hover:shadow-xs transition-all group"
          >
            <div class="w-10 h-10 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center mb-3 group-hover:scale-105 transition-transform">
              <i data-lucide="layers" class="w-5 h-5"></i>
            </div>
            <h3 class="font-bold text-slate-900 text-sm">Review Option Orders</h3>
            <p class="text-xs text-slate-500 mt-1">
              Inspect trader positions, ₹50 premium deductions, and settlement status.
            </p>
          </a>

          <a
            href="#/admin/settlement"
            class="p-5 rounded-2xl border border-slate-200 bg-white hover:border-emerald-500 hover:shadow-xs transition-all group"
          >
            <div class="w-10 h-10 rounded-xl bg-amber-50 text-amber-600 flex items-center justify-center mb-3 group-hover:scale-105 transition-transform">
              <i data-lucide="check-circle" class="w-5 h-5"></i>
            </div>
            <h3 class="font-bold text-slate-900 text-sm">Settlement Center</h3>
            <p class="text-xs text-slate-500 mt-1">
              Audit automatic 24-hr settlement payouts credited into user accounts.
            </p>
          </a>

          <a
            href="#/admin/users"
            class="p-5 rounded-2xl border border-slate-200 bg-white hover:border-emerald-500 hover:shadow-xs transition-all group"
          >
            <div class="w-10 h-10 rounded-xl bg-purple-50 text-purple-600 flex items-center justify-center mb-3 group-hover:scale-105 transition-transform">
              <i data-lucide="users" class="w-5 h-5"></i>
            </div>
            <h3 class="font-bold text-slate-900 text-sm">Registered Traders</h3>
            <p class="text-xs text-slate-500 mt-1">
              Manage registered accounts and verify trading wallet balances.
            </p>
          </a>
        </div>

        <!-- Recent Admin Audit Logs -->
        <div class="bg-white border border-slate-200 rounded-2xl shadow-xs overflow-hidden">
          <div class="px-5 py-4 border-b border-slate-200 bg-slate-50 font-semibold text-xs text-slate-600 uppercase">
            Recent Administrator Price Changes &amp; Logs
          </div>
          ${
            !summary?.recent_logs || summary.recent_logs.length === 0
              ? `<div class="p-6 text-center text-xs text-slate-400">No logs recorded yet.</div>`
              : `<div class="divide-y divide-slate-100">
                  ${summary.recent_logs
                    .map(
                      (l) => `
                    <div class="p-4 flex items-center justify-between text-xs hover:bg-slate-50/50">
                      <div>
                        <span class="font-bold text-slate-800">${l.action}: </span>
                        <span class="text-slate-600">${l.details}</span>
                      </div>
                      <span class="text-slate-400 text-[11px] shrink-0 ml-4">${l.created_at}</span>
                    </div>
                  `
                    )
                    .join('')}
                </div>`
          }
        </div>
      </div>
    `;

    const btn = document.getElementById('refresh-admin-summary-btn');
    if (btn) btn.addEventListener('click', loadSummary);
    if (window.lucide) window.lucide.createIcons();
  }

  async function loadSummary() {
    try {
      const res = await window.api.getAdminSummary();
      summary = res;
      render();
    } catch (e) {
      console.error(e);
    }
  }

  render();
  loadSummary();
};
