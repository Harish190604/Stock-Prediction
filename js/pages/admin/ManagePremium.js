window.pages = window.pages || {};

window.pages.ManagePremium = function (container) {
  let premiumFee = 50;
  let savedMsg = false;

  function render() {
    container.innerHTML = `
      <div class="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8 bg-white">
        <div class="mb-6">
          <h1 class="text-2xl font-bold text-slate-900">Manage Option Calling Premium</h1>
          <p class="text-sm text-slate-500 mt-1">
            Configure default premium fee deducted from trader wallets for placing CALL or PUT options.
          </p>
        </div>

        <div class="bg-white border border-slate-200 rounded-2xl p-6 shadow-xs">
          ${
            savedMsg
              ? `<div class="mb-4 p-3 rounded-lg bg-emerald-50 text-emerald-800 text-xs font-semibold flex items-center space-x-2">
                  <i data-lucide="check-circle" class="w-4 h-4 text-emerald-600"></i>
                  <span>Premium configuration saved successfully.</span>
                </div>`
              : ''
          }

          <form id="premium-form" class="space-y-4 max-w-md">
            <div>
              <label class="block text-xs font-semibold uppercase text-slate-600 mb-1">
                Standard Calling Premium Fee (₹)
              </label>
              <div class="relative">
                <span class="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 font-bold">₹</span>
                <input
                  type="number"
                  min="10"
                  step="5"
                  id="premium-fee-input"
                  value="${premiumFee}"
                  class="w-full pl-8 pr-3 py-2 border border-slate-300 rounded-lg text-sm font-bold text-slate-900 focus:outline-none focus:ring-2 focus:ring-emerald-500"
                />
              </div>
              <span class="text-[11px] text-slate-400 mt-1 block">
                Current system default is ₹50 per CALL / PUT position as requested.
              </span>
            </div>

            <button
              type="submit"
              class="px-5 py-2 bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold rounded-lg shadow-xs"
            >
              Update Premium Standard
            </button>
          </form>
        </div>
      </div>
    `;

    const form = document.getElementById('premium-form');
    if (form) {
      form.addEventListener('submit', (e) => {
        e.preventDefault();
        premiumFee = document.getElementById('premium-fee-input').value;
        savedMsg = true;
        render();
        setTimeout(() => {
          savedMsg = false;
          render();
        }, 3000);
      });
    }

    if (window.lucide) window.lucide.createIcons();
  }

  render();
};
