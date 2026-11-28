window.pages = window.pages || {};

window.pages.ManageOptions = async function (container) {
  let options = [];
  let counts = { CALL_PENDING: 0, PUT_PENDING: 0 };
  let filter = '';
  let loading = true;

  function render() {
    container.innerHTML = `
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 bg-white">
        <div class="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-6 gap-4">
          <div>
            <h1 class="text-2xl font-bold text-slate-900">Manage Option Orders &amp; Live Badges</h1>
            <p class="text-sm text-slate-500 mt-1">
              Requirement: In admin panel it wants to show the number badge CALL or PUT.
            </p>
          </div>

          <!-- Live Badges display -->
          <div class="flex items-center space-x-3">
            <div class="flex items-center space-x-1.5 px-3 py-1.5 bg-emerald-50 border border-emerald-300 rounded-xl shadow-xs">
              <span class="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse"></span>
              <span class="text-xs font-bold text-emerald-800">CALL BADGE:</span>
              <span class="text-sm font-extrabold text-emerald-900 bg-white px-2 py-0.5 rounded-md border border-emerald-200">
                ${counts.CALL_PENDING}
              </span>
            </div>

            <div class="flex items-center space-x-1.5 px-3 py-1.5 bg-rose-50 border border-rose-300 rounded-xl shadow-xs">
              <span class="w-2.5 h-2.5 rounded-full bg-rose-500 animate-pulse"></span>
              <span class="text-xs font-bold text-rose-800">PUT BADGE:</span>
              <span class="text-sm font-extrabold text-rose-900 bg-white px-2 py-0.5 rounded-md border border-rose-200">
                ${counts.PUT_PENDING}
              </span>
            </div>
          </div>
        </div>

        <!-- Filter Tabs -->
        <div class="flex space-x-2 mb-4 border-b border-slate-200 pb-3">
          <button data-filter="" class="filter-tab-btn px-3 py-1.5 text-xs font-semibold rounded-lg transition-colors ${
            filter === '' ? 'bg-slate-900 text-white' : 'text-slate-600 hover:bg-slate-100'
          }">
            All Orders (${options.length})
          </button>
          <button data-filter="PENDING" class="filter-tab-btn px-3 py-1.5 text-xs font-semibold rounded-lg transition-colors ${
            filter === 'PENDING' ? 'bg-emerald-600 text-white' : 'text-slate-600 hover:bg-slate-100'
          }">
            Pending Settlement (${counts.CALL_PENDING + counts.PUT_PENDING})
          </button>
          <button data-filter="SETTLED" class="filter-tab-btn px-3 py-1.5 text-xs font-semibold rounded-lg transition-colors ${
            filter === 'SETTLED' ? 'bg-blue-600 text-white' : 'text-slate-600 hover:bg-slate-100'
          }">
            Settled Contracts
          </button>
        </div>

        <!-- Options Table -->
        <div class="bg-white border border-slate-200 rounded-2xl shadow-xs overflow-hidden">
          ${
            loading
              ? `<div class="p-8 text-center text-xs text-slate-500">Loading orders...</div>`
              : options.length === 0
              ? `<div class="p-12 text-center text-xs text-slate-400">No option contracts found for this filter.</div>`
              : `<div class="overflow-x-auto">
                  <table class="w-full text-left text-sm">
                    <thead class="bg-slate-50 border-b border-slate-200 text-xs uppercase font-semibold text-slate-500">
                      <tr>
                        <th class="px-5 py-3.5">ID</th>
                        <th class="px-5 py-3.5">Trader</th>
                        <th class="px-5 py-3.5">Stock</th>
                        <th class="px-5 py-3.5">Option Badge</th>
                        <th class="px-5 py-3.5">Entry Stock Price</th>
                        <th class="px-5 py-3.5">Premium Deduction</th>
                        <th class="px-5 py-3.5">Status</th>
                        <th class="px-5 py-3.5">Payout Credited</th>
                        <th class="px-5 py-3.5">Placed At</th>
                      </tr>
                    </thead>
                    <tbody class="divide-y divide-slate-100">
                      ${options
                        .map((o) => {
                          const isCall = o.option_type === 'CALL';
                          const isSettled = o.status === 'SETTLED';
                          return `
                            <tr class="hover:bg-slate-50/60 transition-colors">
                              <td class="px-5 py-4 font-mono text-xs text-slate-400">#${o.id}</td>
                              <td class="px-5 py-4">
                                <div class="font-semibold text-slate-900 text-xs">${o.username}</div>
                                <div class="text-[11px] text-slate-400">${o.email}</div>
                              </td>
                              <td class="px-5 py-4 font-bold text-slate-900">${o.stock_symbol}</td>
                              <td class="px-5 py-4">
                                <span class="inline-flex items-center px-2.5 py-0.5 rounded-md text-xs font-extrabold ${
                                  isCall
                                    ? 'bg-emerald-100 text-emerald-800 border border-emerald-300'
                                    : 'bg-rose-100 text-rose-800 border border-rose-300'
                                }">
                                  ${o.option_type}
                                </span>
                              </td>
                              <td class="px-5 py-4 font-medium">₹${Number(o.entry_stock_price).toFixed(2)}</td>
                              <td class="px-5 py-4 font-semibold text-rose-600">-₹${Number(o.premium_fee).toFixed(2)}</td>
                              <td class="px-5 py-4">
                                <span class="inline-flex items-center px-2 py-0.5 rounded-full text-xs font-semibold ${
                                  isSettled ? 'bg-blue-100 text-blue-800' : 'bg-amber-100 text-amber-800'
                                }">
                                  <i data-lucide="${isSettled ? 'check-circle-2' : 'clock'}" class="w-3 h-3 mr-1"></i>
                                  ${o.status}
                                </span>
                              </td>
                              <td class="px-5 py-4 font-bold text-emerald-600">
                                ${isSettled ? `+₹${Number(o.net_credited).toFixed(2)}` : 'Pending'}
                              </td>
                              <td class="px-5 py-4 text-xs text-slate-400">${o.created_at}</td>
                            </tr>
                          `;
                        })
                        .join('')}
                    </tbody>
                  </table>
                </div>`
          }
        </div>
      </div>
    `;

    document.querySelectorAll('.filter-tab-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        filter = btn.getAttribute('data-filter');
        loadOptions();
      });
    });

    if (window.lucide) window.lucide.createIcons();
  }

  async function loadOptions() {
    try {
      loading = true;
      render();
      const res = await window.api.adminGetOptions(filter);
      if (res.options) options = res.options;
      if (res.counts) counts = res.counts;
    } catch (e) {
      console.error(e);
    } finally {
      loading = false;
      render();
    }
  }

  loadOptions();
};
