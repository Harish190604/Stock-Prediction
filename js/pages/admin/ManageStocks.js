window.pages = window.pages || {};

window.pages.ManageStocks = async function (container) {
  const user = window.auth.getUser();
  let stocks = [];
  let editingStock = null;
  let newPrice = '';
  let feedback = null;
  let showAddModal = false;

  function render() {
    container.innerHTML = `
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 bg-white">
        <div class="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-6 gap-4">
          <div>
            <h1 class="text-2xl font-bold text-slate-900">Manage Stocks &amp; Real-Time Price Adjustment</h1>
            <p class="text-sm text-slate-500 mt-1">
              Requirement fulfillment: Manually edit stock prices (e.g. increase by ₹150) to trigger CALL/PUT settlement &amp; notifications.
            </p>
          </div>

          <button
            id="open-add-stock-btn"
            class="px-4 py-2 bg-emerald-600 hover:bg-emerald-700 text-white font-semibold text-xs rounded-lg shadow-xs flex items-center space-x-1.5 transition-colors"
          >
            <i data-lucide="plus-circle" class="w-4 h-4"></i>
            <span>Add New Stock</span>
          </button>
        </div>

        ${
          feedback
            ? `<div class="mb-6 p-4 rounded-xl text-xs font-semibold flex items-center space-x-2 ${
                feedback.type === 'success'
                  ? 'bg-emerald-50 text-emerald-800 border border-emerald-300'
                  : 'bg-rose-50 text-rose-800 border border-rose-300'
              }">
                <i data-lucide="${feedback.type === 'success' ? 'check-circle-2' : 'alert-circle'}" class="w-5 h-5 shrink-0 ${
                feedback.type === 'success' ? 'text-emerald-600' : 'text-rose-600'
              }"></i>
                <span>${feedback.message}</span>
              </div>`
            : ''
        }

        <!-- Stocks Table -->
        <div class="bg-white border border-slate-200 rounded-2xl shadow-xs overflow-hidden">
          <div class="overflow-x-auto">
            <table class="w-full text-left text-sm">
              <thead class="bg-slate-50 border-b border-slate-200 text-xs uppercase font-semibold text-slate-500">
                <tr>
                  <th class="px-5 py-3.5">Symbol</th>
                  <th class="px-5 py-3.5">Company Name</th>
                  <th class="px-5 py-3.5">Category</th>
                  <th class="px-5 py-3.5">Current Price</th>
                  <th class="px-5 py-3.5">Prev Price</th>
                  <th class="px-5 py-3.5">Change %</th>
                  <th class="px-5 py-3.5 text-right">Quick Edit / Settlement</th>
                </tr>
              </thead>
              <tbody class="divide-y divide-slate-100">
                ${stocks
                  .map((s) => {
                    const isPos = s.price >= s.previous_price;
                    return `
                      <tr class="hover:bg-slate-50/60 transition-colors">
                        <td class="px-5 py-4 font-bold text-slate-900 font-mono">${s.symbol}</td>
                        <td class="px-5 py-4 text-slate-600 text-xs">${s.name}</td>
                        <td class="px-5 py-4">
                          <span class="px-2 py-0.5 rounded text-[11px] font-semibold bg-slate-100 text-slate-600">
                            ${s.category}
                          </span>
                        </td>
                        <td class="px-5 py-4 font-extrabold text-slate-900">₹${Number(s.price).toFixed(2)}</td>
                        <td class="px-5 py-4 text-slate-400 text-xs">₹${Number(s.previous_price).toFixed(2)}</td>
                        <td class="px-5 py-4">
                          <span class="inline-flex items-center text-xs font-semibold ${
                            isPos ? 'text-emerald-600' : 'text-rose-600'
                          }">
                            <i data-lucide="${isPos ? 'arrow-up-right' : 'arrow-down-right'}" class="w-3.5 h-3.5 mr-0.5"></i>
                            ${s.change_pct}%
                          </span>
                        </td>
                        <td class="px-5 py-4 text-right">
                          <div class="flex items-center justify-end space-x-2">
                            <button
                              type="button"
                              data-surge-id="${s.id}"
                              class="quick-surge-btn px-2.5 py-1 bg-emerald-50 hover:bg-emerald-100 text-emerald-800 border border-emerald-300 text-xs font-bold rounded-md transition-colors"
                              title="Increase price by ₹150 and settle Call options"
                            >
                              +₹150 Surge
                            </button>
                            <button
                              type="button"
                              data-edit-id="${s.id}"
                              class="custom-edit-btn px-3 py-1 bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-semibold rounded-md flex items-center space-x-1 transition-colors"
                            >
                              <i data-lucide="edit-3" class="w-3.5 h-3.5"></i>
                              <span>Custom Edit</span>
                            </button>
                          </div>
                        </td>
                      </tr>
                    `;
                  })
                  .join('')}
              </tbody>
            </table>
          </div>
        </div>

        ${
          editingStock
            ? `<div class="fixed inset-0 bg-slate-900/40 backdrop-blur-xs flex items-center justify-center p-4 z-50">
                <div class="bg-white rounded-2xl max-w-md w-full p-6 shadow-xl border border-slate-200">
                  <h3 class="text-lg font-bold text-slate-900 mb-1">
                    Manually Edit Price: ${editingStock.symbol}
                  </h3>
                  <p class="text-xs text-slate-500 mb-4">
                    Enter a new market price. All active CALL and PUT options on this instrument will automatically calculate profit/loss, credit trader wallets, and generate system notifications.
                  </p>

                  <form id="edit-price-form" class="space-y-4">
                    <div>
                      <label class="block text-xs font-semibold uppercase text-slate-600 mb-1">
                        Current Stock Price
                      </label>
                      <div class="text-xl font-bold text-slate-800">₹${Number(editingStock.price).toFixed(2)}</div>
                    </div>

                    <div>
                      <label class="block text-xs font-semibold uppercase text-slate-600 mb-1">
                        New Stock Price (₹)
                      </label>
                      <input
                        type="number"
                        step="0.01"
                        id="edit-new-price-input"
                        required
                        value="${newPrice}"
                        class="w-full px-3 py-2 border border-slate-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500"
                        placeholder="e.g. 3000"
                      />
                    </div>

                    <div class="flex justify-end space-x-2 pt-2">
                      <button
                        type="button"
                        id="cancel-edit-btn"
                        class="px-4 py-2 border border-slate-300 rounded-lg text-xs font-semibold text-slate-600 hover:bg-slate-50"
                      >
                        Cancel
                      </button>
                      <button
                        type="submit"
                        class="px-5 py-2 bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold rounded-lg shadow-xs"
                      >
                        Save &amp; Trigger Settlement
                      </button>
                    </div>
                  </form>
                </div>
              </div>`
            : ''
        }

        ${
          showAddModal
            ? `<div class="fixed inset-0 bg-slate-900/40 backdrop-blur-xs flex items-center justify-center p-4 z-50">
                <div class="bg-white rounded-2xl max-w-md w-full p-6 shadow-xl border border-slate-200">
                  <h3 class="text-lg font-bold text-slate-900 mb-1">Add New Stock Instrument</h3>
                  <p class="text-xs text-slate-500 mb-4">Register a new stock to the trading database.</p>

                  <form id="add-stock-form" class="space-y-3">
                    <div>
                      <label class="block text-xs font-semibold uppercase text-slate-600 mb-1">Stock Symbol</label>
                      <input type="text" id="add-symbol" required class="w-full px-3 py-2 border border-slate-300 rounded-lg text-sm uppercase" placeholder="e.g. WIPRO" />
                    </div>
                    <div>
                      <label class="block text-xs font-semibold uppercase text-slate-600 mb-1">Company Name</label>
                      <input type="text" id="add-name" required class="w-full px-3 py-2 border border-slate-300 rounded-lg text-sm" placeholder="e.g. Wipro Limited" />
                    </div>
                    <div>
                      <label class="block text-xs font-semibold uppercase text-slate-600 mb-1">Base Price (₹)</label>
                      <input type="number" step="0.01" id="add-price" required class="w-full px-3 py-2 border border-slate-300 rounded-lg text-sm" placeholder="e.g. 520" />
                    </div>
                    <div>
                      <label class="block text-xs font-semibold uppercase text-slate-600 mb-1">Category</label>
                      <input type="text" id="add-category" value="Equity" class="w-full px-3 py-2 border border-slate-300 rounded-lg text-sm" placeholder="e.g. IT Services" />
                    </div>
                    <div class="flex justify-end space-x-2 pt-3">
                      <button type="button" id="cancel-add-btn" class="px-4 py-2 border border-slate-300 rounded-lg text-xs font-semibold text-slate-600 hover:bg-slate-50">Cancel</button>
                      <button type="submit" class="px-5 py-2 bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold rounded-lg shadow-xs">Create Stock</button>
                    </div>
                  </form>
                </div>
              </div>`
            : ''
        }
      </div>
    `;

    const openAddBtn = document.getElementById('open-add-stock-btn');
    if (openAddBtn) {
      openAddBtn.addEventListener('click', () => {
        showAddModal = true;
        render();
      });
    }

    document.querySelectorAll('.quick-surge-btn').forEach((btn) => {
      btn.addEventListener('click', async () => {
        const id = Number(btn.getAttribute('data-surge-id'));
        const stock = stocks.find((s) => s.id === id);
        if (!stock) return;
        const updated = Number(stock.price) + 150;
        try {
          const res = await window.api.adminUpdateStockPrice(stock.id, updated, user?.id || 1);
          if (res.details) {
            feedback = {
              type: 'success',
              message: `Successfully increased ${stock.symbol} by ₹150 (New Price: ₹${updated}). ${res.details.settled_options_count} trader position(s) automatically settled with 24-hr payout notice!`,
            };
            await loadStocks();
          }
        } catch (err) {
          feedback = { type: 'error', message: 'Failed to apply quick increase.' };
          render();
        }
      });
    });

    document.querySelectorAll('.custom-edit-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        const id = Number(btn.getAttribute('data-edit-id'));
        const stock = stocks.find((s) => s.id === id);
        if (!stock) return;
        editingStock = stock;
        newPrice = stock.price.toString();
        feedback = null;
        render();
      });
    });

    const cancelEditBtn = document.getElementById('cancel-edit-btn');
    if (cancelEditBtn) {
      cancelEditBtn.addEventListener('click', () => {
        editingStock = null;
        render();
      });
    }

    const editForm = document.getElementById('edit-price-form');
    if (editForm) {
      editForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        if (!editingStock) return;
        const priceNum = parseFloat(document.getElementById('edit-new-price-input').value);
        if (isNaN(priceNum) || priceNum <= 0) {
          feedback = { type: 'error', message: 'Please enter a valid price.' };
          render();
          return;
        }
        try {
          const res = await window.api.adminUpdateStockPrice(editingStock.id, priceNum, user?.id || 1);
          if (res.error) {
            feedback = { type: 'error', message: res.error };
          } else {
            feedback = {
              type: 'success',
              message: `Stock ${editingStock.symbol} updated to ₹${priceNum}. Any pending CALL or PUT orders have been evaluated and user notifications dispatched!`,
            };
            editingStock = null;
            await loadStocks();
          }
        } catch (err) {
          feedback = { type: 'error', message: 'Failed to update stock price.' };
          render();
        }
      });
    }

    const cancelAddBtn = document.getElementById('cancel-add-btn');
    if (cancelAddBtn) {
      cancelAddBtn.addEventListener('click', () => {
        showAddModal = false;
        render();
      });
    }

    const addForm = document.getElementById('add-stock-form');
    if (addForm) {
      addForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        try {
          const res = await window.api.adminAddStock({
            symbol: document.getElementById('add-symbol').value,
            name: document.getElementById('add-name').value,
            price: document.getElementById('add-price').value,
            category: document.getElementById('add-category').value,
          });
          if (res.error) {
            feedback = { type: 'error', message: res.error };
          } else {
            feedback = { type: 'success', message: res.message };
            showAddModal = false;
            await loadStocks();
          }
        } catch (err) {
          feedback = { type: 'error', message: 'Failed to add stock.' };
          render();
        }
      });
    }

    if (window.lucide) window.lucide.createIcons();
  }

  async function loadStocks() {
    try {
      const res = await window.api.getStocks();
      if (res.stocks) stocks = res.stocks;
    } catch (e) {
      console.error(e);
    } finally {
      render();
    }
  }

  render();
  loadStocks();
};
