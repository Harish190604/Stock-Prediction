window.pages = window.pages || {};

window.pages.StockAnalysis = async function (container) {
  const user = window.auth.getUser();
  let stocks = [];
  let selectedStock = null;
  let modelType = 'RandomForest';
  let loadingPrediction = false;
  let predictionResult = null;
  let showOptionPrompt = false;
  let optionType = 'CALL';
  const premiumFee = 50;
  let placingOrder = false;
  let orderFeedback = null;

  function render() {
    container.innerHTML = `
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 bg-white">
        <!-- Page Header -->
        <div class="mb-8">
          <h1 class="text-2xl font-bold text-slate-900">AI Stock Trend &amp; Signal Prediction</h1>
          <p class="text-sm text-slate-500 mt-1">
            Predict market trends using Machine Learning and optionally place CALL or PUT premium contracts.
          </p>
        </div>

        <div class="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <!-- Left column: Stock list & Selection -->
          <div class="bg-white border border-slate-200 rounded-2xl p-5 shadow-xs">
            <h2 class="text-sm font-semibold uppercase tracking-wider text-slate-600 mb-4 flex items-center justify-between">
              <span>Select Market Instrument</span>
              <span class="text-xs bg-slate-100 text-slate-600 px-2 py-0.5 rounded-full font-medium">
                ${stocks.length} Available
              </span>
            </h2>

            <div class="space-y-2 max-h-[500px] overflow-y-auto pr-1">
              ${stocks
                .map((s) => {
                  const isSelected = selectedStock?.id === s.id;
                  const isPositive = s.price >= s.previous_price;
                  return `
                    <div
                      data-stock-id="${s.id}"
                      class="stock-select-card p-3.5 rounded-xl border cursor-pointer transition-all ${
                        isSelected
                          ? 'border-emerald-500 bg-emerald-50/40 ring-1 ring-emerald-500'
                          : 'border-slate-200 hover:border-slate-300 hover:bg-slate-50'
                      }"
                    >
                      <div class="flex justify-between items-start">
                        <div>
                          <div class="font-bold text-slate-800 text-sm">${s.symbol}</div>
                          <div class="text-xs text-slate-500">${s.name}</div>
                        </div>
                        <div class="text-right">
                          <div class="font-semibold text-slate-900 text-sm">₹${Number(s.price).toFixed(2)}</div>
                          <div class="text-xs font-medium flex items-center justify-end ${
                            isPositive ? 'text-emerald-600' : 'text-rose-600'
                          }">
                            <i data-lucide="${isPositive ? 'arrow-up-right' : 'arrow-down-right'}" class="w-3 h-3 mr-0.5"></i>
                            ${s.change_pct}%
                          </div>
                        </div>
                      </div>
                    </div>
                  `;
                })
                .join('')}
            </div>
          </div>

          <!-- Center & Right: Model Control, Prediction, and CALL/PUT Option -->
          <div class="lg:col-span-2 space-y-6">
            ${
              selectedStock
                ? `<div class="bg-white border border-slate-200 rounded-2xl p-6 shadow-xs">
                    <div class="flex flex-col sm:flex-row justify-between items-start sm:items-center pb-5 border-b border-slate-100 gap-4">
                      <div>
                        <div class="flex items-center space-x-2">
                          <h2 class="text-2xl font-bold text-slate-900">${selectedStock.symbol}</h2>
                          <span class="px-2.5 py-0.5 rounded-full text-xs font-semibold bg-slate-100 text-slate-600">
                            ${selectedStock.category || 'Equity'}
                          </span>
                        </div>
                        <p class="text-sm text-slate-500">${selectedStock.name}</p>
                      </div>
                      <div class="text-left sm:text-right">
                        <div class="text-3xl font-extrabold text-slate-900">
                          ₹${Number(selectedStock.price).toFixed(2)}
                        </div>
                        <div class="text-xs text-slate-400">
                          Prev Close: ₹${Number(selectedStock.previous_price).toFixed(2)}
                        </div>
                      </div>
                    </div>

                    <!-- Model Selector & Predict Button -->
                    <div class="mt-6 flex flex-col sm:flex-row items-center justify-between gap-4">
                      <div class="w-full sm:w-auto">
                        <label class="block text-xs font-semibold uppercase tracking-wider text-slate-500 mb-1.5">
                          Select Prediction Algorithm
                        </label>
                        <select
                          id="model-type-select"
                          class="w-full sm:w-56 px-3 py-2 border border-slate-300 rounded-lg text-sm bg-white focus:outline-none focus:ring-2 focus:ring-emerald-500"
                        >
                          <option value="RandomForest" ${modelType === 'RandomForest' ? 'selected' : ''}>Random Forest Classifier</option>
                          <option value="XGBoost" ${modelType === 'XGBoost' ? 'selected' : ''}>XGBoost Gradient Boosting</option>
                        </select>
                      </div>

                      <div class="w-full sm:w-auto sm:self-end">
                        <button
                          id="predict-signal-btn"
                          ${loadingPrediction ? 'disabled' : ''}
                          class="w-full sm:w-auto px-6 py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white font-semibold rounded-lg shadow-sm flex items-center justify-center space-x-2 transition-colors disabled:opacity-50"
                        >
                          <i data-lucide="sparkles" class="w-4 h-4"></i>
                          <span>${loadingPrediction ? 'Analyzing Technicals...' : 'Predict Stock Signal'}</span>
                        </button>
                      </div>
                    </div>

                    ${
                      predictionResult
                        ? `<div class="mt-6 p-5 rounded-xl border border-slate-200 bg-slate-50/70">
                            <div class="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                              <div>
                                <span class="text-xs font-semibold uppercase tracking-wider text-slate-500">
                                  AI Recommended Trend Signal
                                </span>
                                <div class="flex items-center space-x-3 mt-1">
                                  <span class="text-2xl font-extrabold px-3 py-1 rounded-lg ${
                                    predictionResult.signal === 'BUY'
                                      ? 'bg-emerald-100 text-emerald-800 border border-emerald-300'
                                      : predictionResult.signal === 'SELL'
                                      ? 'bg-rose-100 text-rose-800 border border-rose-300'
                                      : 'bg-amber-100 text-amber-800 border border-amber-300'
                                  }">
                                    ${predictionResult.signal}
                                  </span>
                                  <div class="text-xs text-slate-600">
                                    Confidence: <span class="font-bold text-slate-800">${predictionResult.confidence}%</span>
                                    <span class="block text-[11px] text-slate-400">Model: ${predictionResult.model_used}</span>
                                  </div>
                                </div>
                              </div>

                              <div class="flex flex-wrap gap-2 text-xs">
                                <div class="px-2.5 py-1 bg-white border border-slate-200 rounded-md">
                                  <span class="text-slate-400">RSI:</span> <span class="font-semibold">${predictionResult.indicators?.rsi ?? '-'}</span>
                                </div>
                                <div class="px-2.5 py-1 bg-white border border-slate-200 rounded-md">
                                  <span class="text-slate-400">MACD:</span> <span class="font-semibold">${predictionResult.indicators?.macd ?? '-'}</span>
                                </div>
                                <div class="px-2.5 py-1 bg-white border border-slate-200 rounded-md">
                                  <span class="text-slate-400">Sentiment:</span> <span class="font-semibold">${predictionResult.indicators?.sentiment_score ?? '-'}</span>
                                </div>
                              </div>
                            </div>
                          </div>`
                        : ''
                    }

                    ${
                      showOptionPrompt
                        ? `<div class="mt-6 p-6 rounded-2xl border-2 border-dashed border-emerald-300 bg-emerald-50/30">
                            <div class="flex items-center justify-between mb-3">
                              <div>
                                <h3 class="text-base font-bold text-slate-900 flex items-center">
                                  <i data-lucide="layers" class="w-5 h-5 mr-1.5 text-emerald-600"></i>
                                  Optional Trade: Enter CALL or PUT Option
                                </h3>
                                <p class="text-xs text-slate-500 mt-0.5">
                                  Based on the prediction, you can optionally place a Call (Buy surge) or Put (Price drop) option with a ₹50 premium fee.
                                </p>
                              </div>
                            </div>

                            ${
                              orderFeedback
                                ? `<div class="mb-4 p-3 rounded-lg text-xs font-medium flex items-center space-x-2 ${
                                    orderFeedback.type === 'success'
                                      ? 'bg-emerald-100 text-emerald-800 border border-emerald-300'
                                      : 'bg-rose-100 text-rose-800 border border-rose-300'
                                  }">
                                    <i data-lucide="${orderFeedback.type === 'success' ? 'check' : 'alert-circle'}" class="w-4 h-4 shrink-0"></i>
                                    <span>${orderFeedback.message}</span>
                                  </div>`
                                : ''
                            }

                            <div class="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-4">
                              <div
                                id="select-call-card"
                                class="p-4 rounded-xl border-2 cursor-pointer transition-all ${
                                  optionType === 'CALL'
                                    ? 'border-emerald-600 bg-emerald-50/60 shadow-xs'
                                    : 'border-slate-200 bg-white hover:border-slate-300'
                                }"
                              >
                                <div class="flex items-center justify-between">
                                  <div class="flex items-center space-x-2">
                                    <div class="w-8 h-8 rounded-lg bg-emerald-100 text-emerald-700 flex items-center justify-center font-bold text-xs">
                                      C
                                    </div>
                                    <div>
                                      <div class="font-bold text-slate-900 text-sm">CALL Option</div>
                                      <div class="text-[11px] text-slate-500">Bullish - Profits when price rises</div>
                                    </div>
                                  </div>
                                  ${
                                    optionType === 'CALL'
                                      ? `<div class="w-5 h-5 rounded-full bg-emerald-600 text-white flex items-center justify-center"><i data-lucide="check" class="w-3.5 h-3.5"></i></div>`
                                      : ''
                                  }
                                </div>
                              </div>

                              <div
                                id="select-put-card"
                                class="p-4 rounded-xl border-2 cursor-pointer transition-all ${
                                  optionType === 'PUT'
                                    ? 'border-rose-600 bg-rose-50/60 shadow-xs'
                                    : 'border-slate-200 bg-white hover:border-slate-300'
                                }"
                              >
                                <div class="flex items-center justify-between">
                                  <div class="flex items-center space-x-2">
                                    <div class="w-8 h-8 rounded-lg bg-rose-100 text-rose-700 flex items-center justify-center font-bold text-xs">
                                      P
                                    </div>
                                    <div>
                                      <div class="font-bold text-slate-900 text-sm">PUT Option</div>
                                      <div class="text-[11px] text-slate-500">Bearish - Profits when price drops</div>
                                    </div>
                                  </div>
                                  ${
                                    optionType === 'PUT'
                                      ? `<div class="w-5 h-5 rounded-full bg-rose-600 text-white flex items-center justify-center"><i data-lucide="check" class="w-3.5 h-3.5"></i></div>`
                                      : ''
                                  }
                                </div>
                              </div>
                            </div>

                            <div class="mt-5 p-3.5 rounded-xl bg-white border border-slate-200 flex flex-col sm:flex-row items-center justify-between gap-4">
                              <div>
                                <div class="text-xs font-semibold text-slate-700">
                                  Required Calling Premium: <span class="text-emerald-700 font-bold">₹${premiumFee}.00</span>
                                </div>
                                <div class="text-[11px] text-slate-500">
                                  Fee will be deducted from your available wallet balance upon placing.
                                </div>
                              </div>

                              <div class="flex items-center space-x-3 w-full sm:w-auto">
                                <button
                                  type="button"
                                  id="skip-option-btn"
                                  class="flex-1 sm:flex-initial px-4 py-2 border border-slate-300 rounded-lg text-xs font-medium text-slate-600 hover:bg-slate-50"
                                >
                                  Skip
                                </button>
                                <button
                                  type="button"
                                  id="confirm-option-btn"
                                  ${placingOrder ? 'disabled' : ''}
                                  class="flex-1 sm:flex-initial px-5 py-2 bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold rounded-lg shadow-sm transition-colors disabled:opacity-50 flex items-center justify-center space-x-1"
                                >
                                  <i data-lucide="dollar-sign" class="w-3.5 h-3.5"></i>
                                  <span>${placingOrder ? 'Confirming...' : `Confirm ${optionType} (Pay ₹${premiumFee})`}</span>
                                </button>
                              </div>
                            </div>
                          </div>`
                        : ''
                    }
                  </div>`
                : ''
            }
          </div>
        </div>
      </div>
    `;

    document.querySelectorAll('.stock-select-card').forEach((el) => {
      el.addEventListener('click', () => {
        const id = Number(el.getAttribute('data-stock-id'));
        selectedStock = stocks.find((s) => s.id === id) || null;
        predictionResult = null;
        showOptionPrompt = false;
        orderFeedback = null;
        render();
      });
    });

    const modelSelect = document.getElementById('model-type-select');
    if (modelSelect) {
      modelSelect.addEventListener('change', (e) => {
        modelType = e.target.value;
      });
    }

    const predictBtn = document.getElementById('predict-signal-btn');
    if (predictBtn) {
      predictBtn.addEventListener('click', async () => {
        if (!user) {
          alert('Please login first to run predictions.');
          return;
        }
        if (!selectedStock) return;
        loadingPrediction = true;
        predictionResult = null;
        showOptionPrompt = false;
        orderFeedback = null;
        render();

        try {
          const res = await window.api.predictSignal(user.id, selectedStock.id, modelType);
          if (res.data) {
            predictionResult = res.data;
            showOptionPrompt = true;
            optionType = res.data.signal === 'BUY' ? 'CALL' : 'PUT';
          } else {
            alert(res.error || 'Prediction failed');
          }
        } catch (err) {
          alert('Network error connecting to prediction API');
        } finally {
          loadingPrediction = false;
          render();
        }
      });
    }

    const callCard = document.getElementById('select-call-card');
    if (callCard) {
      callCard.addEventListener('click', () => {
        optionType = 'CALL';
        render();
      });
    }

    const putCard = document.getElementById('select-put-card');
    if (putCard) {
      putCard.addEventListener('click', () => {
        optionType = 'PUT';
        render();
      });
    }

    const skipBtn = document.getElementById('skip-option-btn');
    if (skipBtn) {
      skipBtn.addEventListener('click', () => {
        showOptionPrompt = false;
        render();
      });
    }

    const confirmBtn = document.getElementById('confirm-option-btn');
    if (confirmBtn) {
      confirmBtn.addEventListener('click', async () => {
        if (!user) return;
        placingOrder = true;
        orderFeedback = null;
        render();

        try {
          const res = await window.api.placeOption(user.id, selectedStock.id, optionType, premiumFee);
          if (res.error) {
            orderFeedback = { type: 'error', message: res.error };
          } else {
            orderFeedback = {
              type: 'success',
              message: `Successfully placed ${optionType} option on ${selectedStock.symbol}. Premium fee of ₹${premiumFee} deducted.`,
            };
            if (res.order && res.order.remaining_balance !== undefined) {
              window.auth.updateUserBalance(res.order.remaining_balance);
              if (window.renderNavbar) window.renderNavbar();
            }
          }
        } catch (err) {
          orderFeedback = { type: 'error', message: 'Failed to place option trade.' };
        } finally {
          placingOrder = false;
          render();
        }
      });
    }

    if (window.lucide) window.lucide.createIcons();
  }

  render();
  try {
    const data = await window.api.getStocks();
    if (data.stocks && data.stocks.length > 0) {
      stocks = data.stocks;
      selectedStock = data.stocks[0];
      render();
    }
  } catch (e) {
    console.error(e);
  }
};
