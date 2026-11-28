window.pages = window.pages || {};

window.pages.ManageSettlement = async function (container) {
  let settledOrders = [];
  let loading = true;

  function render() {
    container.innerHTML = `
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 bg-white">
        <div class="mb-6">
          <h1 class="text-2xl font-bold text-slate-900">Options Settlement &amp; Payout Ledger</h1>
          <p class="text-sm text-slate-500 mt-1">
            Settlement records following stock price revisions: deducting premium fees and disbursing 24-hr payouts to trader accounts.
          </p>
        </div>

        <div class="bg-white border border-slate-200 rounded-2xl shadow-xs overflow-hidden">
          ${
            loading
              ? `<div class="p-8 text-center text-xs text-slate-500">Loading settlements...</div>`
              : settledOrders.length === 0
              ? `<div class="p-12 text-center text-xs text-slate-400">
                  No settled contracts found. Edit a stock price in Manage Stocks to trigger settlements.
                </div>`
              : `<div class="overflow-x-auto">
                  <table class="w-full text-left text-sm">
                    <thead class="bg-slate-50 border-b border-slate-200 text-xs uppercase font-semibold text-slate-500">
                      <tr>
                        <th class="px-5 py-3.5">Contract ID</th>
                        <th class="px-5 py-3.5">Trader</th>
                        <th class="px-5 py-3.5">Instrument</th>
                        <th class="px-5 py-3.5">Option</th>
                        <th class="px-5 py-3.5">Entry vs Settled Price</th>
                        <th class="px-5 py-3.5">Premium Fee</th>
                        <th class="px-5 py-3.5">Net Payout Credited</th>
                        <th class="px-5 py-3.5">Settlement Outcome</th>
                      </tr>
                    </thead>
                    <tbody class="divide-y divide-slate-100">
                      ${settledOrders
                        .map(
                          (s) => `
                        <tr class="hover:bg-slate-50/60">
                          <td class="px-5 py-4 font-mono text-xs text-slate-400">#${s.id}</td>
                          <td class="px-5 py-4 font-semibold text-slate-800 text-xs">${s.username}</td>
                          <td class="px-5 py-4 font-bold text-slate-900">${s.stock_symbol}</td>
                          <td class="px-5 py-4">
                            <span class="px-2 py-0.5 rounded text-xs font-bold bg-slate-100 text-slate-700">
                              ${s.option_type}
                            </span>
                          </td>
                          <td class="px-5 py-4 text-xs">
                            ₹${s.entry_stock_price} &rarr; <span class="font-bold text-slate-900">₹${s.settled_price}</span>
                          </td>
                          <td class="px-5 py-4 text-xs font-semibold text-rose-600">-₹${s.premium_fee}</td>
                          <td class="px-5 py-4 font-extrabold text-emerald-600 text-sm">
                            +₹${Number(s.net_credited).toFixed(2)}
                          </td>
                          <td class="px-5 py-4 text-xs text-slate-600 max-w-xs">
                            ${s.settlement_message || 'Settled'}
                          </td>
                        </tr>
                      `
                        )
                        .join('')}
                    </tbody>
                  </table>
                </div>`
          }
        </div>
      </div>
    `;
  }

  render();
  try {
    const res = await window.api.adminGetOptions('SETTLED');
    if (res.options) settledOrders = res.options;
  } catch (e) {
    console.error(e);
  } finally {
    loading = false;
    render();
  }
};
