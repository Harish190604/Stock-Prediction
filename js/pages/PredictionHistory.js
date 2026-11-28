window.pages = window.pages || {};

window.pages.PredictionHistory = async function (container) {
  const user = window.auth.getUser();
  let predictions = [];
  let loading = true;

  function render() {
    container.innerHTML = `
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 bg-white">
        <div class="flex justify-between items-center mb-6">
          <div>
            <h1 class="text-2xl font-bold text-slate-900">AI Signal Prediction Log</h1>
            <p class="text-sm text-slate-500 mt-1">
              Historical predictions generated for market trends using ML algorithms.
            </p>
          </div>
          <button
            id="refresh-history-btn"
            class="px-4 py-2 border border-slate-300 rounded-lg text-xs font-semibold text-slate-700 hover:bg-slate-50"
          >
            Refresh History
          </button>
        </div>

        <div class="bg-white border border-slate-200 rounded-2xl shadow-xs overflow-hidden">
          ${
            loading
              ? `<div class="p-8 text-center text-slate-500 text-sm">Loading predictions...</div>`
              : predictions.length === 0
              ? `<div class="p-12 text-center">
                  <i data-lucide="history" class="w-12 h-12 text-slate-300 mx-auto mb-3"></i>
                  <h3 class="text-base font-semibold text-slate-800">No Predictions Yet</h3>
                  <p class="text-xs text-slate-500 mt-1">
                    Select an instrument in Stock Analysis to compute trend signals.
                  </p>
                </div>`
              : `<div class="overflow-x-auto">
                  <table class="w-full text-left text-sm">
                    <thead class="bg-slate-50 border-b border-slate-200 text-xs uppercase font-semibold text-slate-500">
                      <tr>
                        <th class="px-5 py-3">ID</th>
                        <th class="px-5 py-3">Stock</th>
                        <th class="px-5 py-3">Signal</th>
                        <th class="px-5 py-3">Confidence</th>
                        <th class="px-5 py-3">Model</th>
                        <th class="px-5 py-3">Current Market Price</th>
                        <th class="px-5 py-3">Timestamp</th>
                      </tr>
                    </thead>
                    <tbody class="divide-y divide-slate-100">
                      ${predictions
                        .map(
                          (p) => `
                        <tr class="hover:bg-slate-50/60 transition-colors">
                          <td class="px-5 py-4 font-mono text-xs text-slate-400">#${p.id}</td>
                          <td class="px-5 py-4">
                            <div class="font-bold text-slate-900">${p.stock_symbol}</div>
                            <div class="text-xs text-slate-500">${p.stock_name}</div>
                          </td>
                          <td class="px-5 py-4">
                            <span class="inline-flex items-center px-2.5 py-0.5 rounded text-xs font-bold ${
                              p.predicted_signal === 'BUY'
                                ? 'bg-emerald-100 text-emerald-800 border border-emerald-200'
                                : p.predicted_signal === 'SELL'
                                ? 'bg-rose-100 text-rose-800 border border-rose-200'
                                : 'bg-amber-100 text-amber-800 border border-amber-200'
                            }">
                              ${p.predicted_signal}
                            </span>
                          </td>
                          <td class="px-5 py-4 font-semibold text-slate-700">${p.confidence}%</td>
                          <td class="px-5 py-4 text-xs font-mono text-slate-600">${p.model_used}</td>
                          <td class="px-5 py-4 font-medium text-slate-900">₹${Number(p.current_price).toFixed(2)}</td>
                          <td class="px-5 py-4 text-xs text-slate-500">${p.created_at}</td>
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
    const btn = document.getElementById('refresh-history-btn');
    if (btn) btn.addEventListener('click', loadHistory);
    if (window.lucide) window.lucide.createIcons();
  }

  async function loadHistory() {
    if (!user) return;
    try {
      loading = true;
      render();
      const res = await window.api.getPredictionHistory(user.id);
      if (res.predictions) predictions = res.predictions;
    } catch (e) {
      console.error(e);
    } finally {
      loading = false;
      render();
    }
  }

  loadHistory();
};
