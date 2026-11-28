window.pages = window.pages || {};

window.pages.Home = function (container) {
  container.innerHTML = `
    <div class="bg-white">
      <!-- Hero Section -->
      <section class="relative overflow-hidden py-16 sm:py-24 bg-gradient-to-b from-slate-50 to-white">
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div class="text-center max-w-3xl mx-auto">
            <span class="inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold bg-emerald-100 text-emerald-800 mb-4">
              <i data-lucide="zap" class="w-3.5 h-3.5 mr-1"></i>
              Machine Learning Signal Engine Active
            </span>
            <h1 class="text-4xl sm:text-5xl font-extrabold text-slate-900 tracking-tight">
              AI Trading Signal Prediction &amp; Options Settlement
            </h1>
            <p class="mt-4 text-lg text-slate-600">
              Harness Random Forest and XGBoost predictive intelligence for stock trend analysis.
              Forecast signals (BUY/SELL), execute CALL or PUT option positions with low premium deduction, and receive instant settlement notifications upon price modifications.
            </p>

            <div class="mt-8 flex justify-center gap-4">
              <a
                href="#/stock-analysis"
                class="px-6 py-3 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-semibold shadow-md flex items-center space-x-2 transition-all"
              >
                <span>Predict Stocks Now</span>
                <i data-lucide="arrow-right" class="w-4 h-4"></i>
              </a>
              <a
                href="#/admin/dashboard"
                class="px-6 py-3 rounded-xl bg-white border border-slate-300 hover:border-slate-400 text-slate-700 font-semibold shadow-xs transition-all"
              >
                Admin Control Room
              </a>
            </div>
          </div>
        </div>
      </section>

      <!-- Workflow highlights -->
      <section class="py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 class="text-2xl font-bold text-center text-slate-900 mb-12">
          End-to-End Trading Signal &amp; Settlement Workflow
        </h2>

        <div class="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div class="p-6 rounded-2xl border border-slate-200 bg-white shadow-xs hover:border-emerald-300 transition-colors">
            <div class="w-12 h-12 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center mb-4">
              <i data-lucide="activity" class="w-6 h-6"></i>
            </div>
            <h3 class="text-lg font-bold text-slate-800 mb-2">1. AI Signal Prediction</h3>
            <p class="text-sm text-slate-600 leading-relaxed">
              Select any stock and query ML algorithms (Random Forest / XGBoost) to classify technical indicators into BUY, SELL, or HOLD recommendations.
            </p>
          </div>

          <div class="p-6 rounded-2xl border border-slate-200 bg-white shadow-xs hover:border-emerald-300 transition-colors">
            <div class="w-12 h-12 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center mb-4">
              <i data-lucide="trending-up" class="w-6 h-6"></i>
            </div>
            <h3 class="text-lg font-bold text-slate-800 mb-2">2. Optional CALL / PUT Choice</h3>
            <p class="text-sm text-slate-600 leading-relaxed">
              If predicted BUY, choose to place an optional CALL with ₹50 premium fee deduction. Admin live badge displays pending CALL/PUT counts.
            </p>
          </div>

          <div class="p-6 rounded-2xl border border-slate-200 bg-white shadow-xs hover:border-emerald-300 transition-colors">
            <div class="w-12 h-12 rounded-xl bg-amber-50 text-amber-600 flex items-center justify-center mb-4">
              <i data-lucide="bell-ring" class="w-6 h-6"></i>
            </div>
            <h3 class="text-lg font-bold text-slate-800 mb-2">3. Admin Edit &amp; Settlement</h3>
            <p class="text-sm text-slate-600 leading-relaxed">
              Admin edits stock price in the management portal. Instant settlement credits payout to trader wallet with automatic dual-notification dispatch.
            </p>
          </div>
        </div>
      </section>
    </div>
  `;
};
