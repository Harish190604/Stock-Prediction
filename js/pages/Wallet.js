window.pages = window.pages || {};

window.pages.Wallet = async function (container) {
  const user = window.auth.getUser();
  let wallet = null;
  let transactions = [];
  let depositAmount = '500';
  let actionMsg = null;

  function render() {
    container.innerHTML = `
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 bg-white">
        <div class="mb-6">
          <h1 class="text-2xl font-bold text-slate-900">Trading Wallet &amp; Ledger</h1>
          <p class="text-sm text-slate-500 mt-1">
            Simulated funds used for option calling premium deduction and settlement profits.
          </p>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <!-- Balance Card -->
          <div class="p-6 rounded-2xl bg-gradient-to-br from-emerald-600 to-teal-700 text-white shadow-sm flex flex-col justify-between">
            <div>
              <div class="flex justify-between items-start">
                <span class="text-xs uppercase tracking-wider text-emerald-100 font-semibold">Available Funds</span>
                <i data-lucide="wallet" class="w-6 h-6 text-emerald-200"></i>
              </div>
              <div class="text-3xl font-extrabold mt-3">
                ₹${wallet ? Number(wallet.balance).toFixed(2) : '0.00'}
              </div>
            </div>
            <div class="text-xs text-emerald-100 mt-6 flex items-center">
              <i data-lucide="shield-check" class="w-4 h-4 mr-1 text-emerald-300"></i>
              Instant settlement eligible
            </div>
          </div>

          <!-- Deposit Card -->
          <div class="md:col-span-2 p-6 rounded-2xl border border-slate-200 bg-white shadow-xs">
            <h3 class="font-bold text-slate-800 text-sm mb-2">Simulate Top-Up Deposit</h3>
            <p class="text-xs text-slate-500 mb-4">
              Add demo capital to your account to execute more CALL or PUT options trades.
            </p>

            ${
              actionMsg
                ? `<div class="mb-3 p-2.5 rounded-lg text-xs font-medium ${
                    actionMsg.type === 'success'
                      ? 'bg-emerald-50 text-emerald-700'
                      : 'bg-rose-50 text-rose-700'
                  }">${actionMsg.text}</div>`
                : ''
            }

            <form id="deposit-form" class="flex gap-3">
              <input
                type="number"
                id="deposit-amount-input"
                min="50"
                step="50"
                value="${depositAmount}"
                class="w-48 px-3 py-2 border border-slate-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500"
                placeholder="Amount in ₹"
              />
              <button
                type="submit"
                class="px-5 py-2 bg-emerald-600 hover:bg-emerald-700 text-white font-semibold text-xs rounded-lg shadow-xs transition-colors"
              >
                Deposit Funds
              </button>
            </form>
          </div>
        </div>

        <!-- Transaction History -->
        <div class="bg-white border border-slate-200 rounded-2xl shadow-xs overflow-hidden">
          <div class="px-5 py-4 border-b border-slate-200 bg-slate-50 font-semibold text-xs text-slate-600 uppercase">
            Transaction Statement
          </div>
          ${
            transactions.length === 0
              ? `<div class="p-8 text-center text-xs text-slate-500">No transactions on record.</div>`
              : `<div class="divide-y divide-slate-100">
                  ${transactions
                    .map((tx) => {
                      const isCredit = tx.type === 'CREDIT';
                      return `
                        <div class="p-4 flex items-center justify-between hover:bg-slate-50/50">
                          <div class="flex items-center space-x-3">
                            <div class="p-2 rounded-lg ${
                              isCredit
                                ? 'bg-emerald-50 text-emerald-600'
                                : 'bg-rose-50 text-rose-600'
                            }">
                              <i data-lucide="${isCredit ? 'arrow-down-left' : 'arrow-up-right'}" class="w-4 h-4"></i>
                            </div>
                            <div>
                              <div class="text-xs font-bold text-slate-800">${tx.description}</div>
                              <div class="text-[11px] text-slate-400">${tx.created_at}</div>
                            </div>
                          </div>
                          <div class="text-sm font-bold ${
                            isCredit ? 'text-emerald-600' : 'text-rose-600'
                          }">
                            ${isCredit ? '+' : '-'}₹${Number(tx.amount).toFixed(2)}
                          </div>
                        </div>
                      `;
                    })
                    .join('')}
                </div>`
          }
        </div>
      </div>
    `;

    const form = document.getElementById('deposit-form');
    if (form) {
      form.addEventListener('submit', async (e) => {
        e.preventDefault();
        const input = document.getElementById('deposit-amount-input');
        depositAmount = input.value;
        const val = parseFloat(depositAmount);
        if (!val || val <= 0) return;

        try {
          const res = await window.api.deposit(user.id, val);
          if (res.balance !== undefined) {
            actionMsg = { type: 'success', text: `₹${val} deposited into wallet.` };
            await loadWalletData();
          }
        } catch (err) {
          actionMsg = { type: 'error', text: 'Deposit failed.' };
          render();
        }
      });
    }

    if (window.lucide) window.lucide.createIcons();
  }

  async function loadWalletData() {
    if (!user) return;
    try {
      const res = await window.api.getWallet(user.id);
      if (res.wallet) {
        wallet = res.wallet;
        window.auth.updateUserBalance(res.wallet.balance);
        if (window.renderNavbar) window.renderNavbar();
      }
      if (res.transactions) {
        transactions = res.transactions;
      }
    } catch (e) {
      console.error(e);
    } finally {
      render();
    }
  }

  render();
  loadWalletData();
};
