window.pages = window.pages || {};

window.pages.OptionsSelection = async function (container) {
  const user = window.auth.getUser();
  let orders = [];
  let loading = true;

  function render() {
    container.innerHTML = `
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 bg-white">
        <div class="flex justify-between items-center mb-6">
          <div>
            <h1 class="text-2xl font-bold text-slate-900">My Options &amp; Calls Portfolio</h1>
            <p class="text-sm text-slate-500 mt-1">
              Track active CALL and PUT positions, premium fees deducted, and settlement payouts.
            </p>
          </div>
          <button
            id="refresh-options-btn"
            class="px-4 py-2 border border-slate-300 rounded-lg text-xs font-semibold text-slate-700 hover:bg-slate-50"
          >
            Refresh Portfolio
          </button>
        </div>

        <div class="bg-white border border-slate-200 rounded-2xl shadow-xs overflow-hidden">
          ${
            loading
              ? `<div class="p-8 text-center text-slate-500 text-sm">Loading options...</div>`
              : orders.length === 0
              ? `<div class="p-12 text-center">
                  <i data-lucide="layers" class="w-12 h-12 text-slate-300 mx-auto mb-3"></i>
                  <h3 class="text-base font-semibold text-slate-800">No Options Contracts Yet</h3>
                  <p class="text-xs text-slate-500 mt-1">
                    Go to Stock Analysis to run an AI prediction and place your CALL or PUT option.
                  </p>
                </div>`
              : `<div class="overflow-x-auto">
                  <table class="w-full text-left text-sm">
                    <thead class="bg-slate-50 border-b border-slate-200 text-xs uppercase font-semibold text-slate-500">
                      <tr>
                        <th class="px-5 py-3">Order ID</th>
                        <th class="px-5 py-3">Instrument</th>
                        <th class="px-5 py-3">Type</th>
                        <th class="px-5 py-3">Entry Price</th>
                        <th class="px-5 py-3">Premium Deducted</th>
                        <th class="px-5 py-3">Status</th>
                        <th class="px-5 py-3">Settled / Net Payout</th>
                        <th class="px-5 py-3">Created</th>
                      </tr>
                    </thead>
                    <tbody class="divide-y divide-slate-100">
                      ${orders
                        .map((o) => {
                          const isCall = o.option_type === 'CALL';
                          const isSettled = o.status === 'SETTLED';
                          return `
                            <tr class="hover:bg-slate-50/60 transition-colors">
                              <td class="px-5 py-4 font-mono text-xs text-slate-400">#${o.id}</td>
                              <td class="px-5 py-4 font-bold text-slate-900">${o.stock_symbol}</td>
                              <td class="px-5 py-4">
                                <span class="inline-flex items-center px-2 py-0.5 rounded text-xs font-bold ${
                                  isCall
                                    ? 'bg-emerald-100 text-emerald-800 border border-emerald-200'
                                    : 'bg-rose-100 text-rose-800 border border-rose-200'
                                }">
                                  ${o.option_type}
                                </span>
                              </td>
                              <td class="px-5 py-4 font-medium">₹${Number(o.entry_stock_price).toFixed(2)}</td>
                              <td class="px-5 py-4 text-rose-600 font-semibold">-₹${Number(o.premium_fee).toFixed(2)}</td>
                              <td class="px-5 py-4">
                                <span class="inline-flex items-center px-2 py-0.5 rounded-full text-xs font-semibold ${
                                  isSettled ? 'bg-blue-100 text-blue-800' : 'bg-amber-100 text-amber-800'
                                }">
                                  <i data-lucide="${isSettled ? 'check-circle-2' : 'clock'}" class="w-3 h-3 mr-1"></i>
                                  ${o.status}
                                </span>
                              </td>
                              <td class="px-5 py-4">
                                ${
                                  isSettled
                                    ? `<div>
                                        <span class="font-bold text-emerald-600 text-sm">
                                          +₹${Number(o.net_credited || 0).toFixed(2)}
                                        </span>
                                        <div class="text-[11px] text-slate-400">
                                          Settled @ ₹${Number(o.settled_price).toFixed(2)}
                                        </div>
                                      </div>`
                                    : `<span class="text-xs text-slate-400">Pending admin price edit</span>`
                                }
                              </td>
                              <td class="px-5 py-4 text-xs text-slate-500">${o.created_at}</td>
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
    const btn = document.getElementById('refresh-options-btn');
    if (btn) btn.addEventListener('click', loadMyOrders);
    if (window.lucide) window.lucide.createIcons();
  }

  async function loadMyOrders() {
    if (!user) return;
    try {
      loading = true;
      render();
      const res = await window.api.getMyOptions(user.id);
      if (res.orders) orders = res.orders;
    } catch (e) {
      console.error(e);
    } finally {
      loading = false;
      render();
    }
  }

  loadMyOrders();
};
