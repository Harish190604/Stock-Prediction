window.pages = window.pages || {};

window.pages.ManageTransactions = async function (container) {
  let transactions = [];
  let loading = true;

  function render() {
    container.innerHTML = `
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 bg-white">
        <div class="mb-6">
          <h1 class="text-2xl font-bold text-slate-900">Manage System Transactions</h1>
          <p class="text-sm text-slate-500 mt-1">
            Complete ledger of wallet debits, option premium deductions, and settlement payouts.
          </p>
        </div>

        <div class="bg-white border border-slate-200 rounded-2xl shadow-xs overflow-hidden">
          ${
            loading
              ? `<div class="p-8 text-center text-xs text-slate-500">Loading ledger...</div>`
              : transactions.length === 0
              ? `<div class="p-12 text-center text-xs text-slate-400">No transactions recorded.</div>`
              : `<div class="overflow-x-auto">
                  <table class="w-full text-left text-sm">
                    <thead class="bg-slate-50 border-b border-slate-200 text-xs uppercase font-semibold text-slate-500">
                      <tr>
                        <th class="px-5 py-3.5">Tx ID</th>
                        <th class="px-5 py-3.5">User</th>
                        <th class="px-5 py-3.5">Type</th>
                        <th class="px-5 py-3.5">Description</th>
                        <th class="px-5 py-3.5">Amount</th>
                        <th class="px-5 py-3.5">Timestamp</th>
                      </tr>
                    </thead>
                    <tbody class="divide-y divide-slate-100">
                      ${transactions
                        .map((tx) => {
                          const isCredit = tx.type === 'CREDIT';
                          return `
                            <tr class="hover:bg-slate-50/60">
                              <td class="px-5 py-4 font-mono text-xs text-slate-400">#${tx.id}</td>
                              <td class="px-5 py-4 font-semibold text-slate-900 text-xs">${tx.username}</td>
                              <td class="px-5 py-4">
                                <span class="px-2 py-0.5 rounded text-[11px] font-bold ${
                                  isCredit
                                    ? 'bg-emerald-100 text-emerald-800'
                                    : 'bg-rose-100 text-rose-800'
                                }">
                                  ${tx.type}
                                </span>
                              </td>
                              <td class="px-5 py-4 text-xs text-slate-600">${tx.description}</td>
                              <td class="px-5 py-4 font-bold text-sm ${
                                isCredit ? 'text-emerald-600' : 'text-rose-600'
                              }">
                                ${isCredit ? '+' : '-'}₹${Number(tx.amount).toFixed(2)}
                              </td>
                              <td class="px-5 py-4 text-xs text-slate-400">${tx.created_at}</td>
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
  }

  render();
  try {
    const res = await window.api.adminGetTransactions();
    if (res.transactions) transactions = res.transactions;
  } catch (e) {
    console.error(e);
  } finally {
    loading = false;
    render();
  }
};
