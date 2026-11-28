window.pages = window.pages || {};

window.pages.Login = function (container) {
  container.innerHTML = `
    <div class="min-h-[85vh] flex items-center justify-center bg-slate-50 py-12 px-4 sm:px-6 lg:px-8">
      <div class="max-w-md w-full bg-white p-8 rounded-2xl shadow-sm border border-slate-200">
        <div class="text-center mb-6">
          <div class="inline-flex p-3 rounded-full bg-emerald-50 text-emerald-600 mb-3">
            <i data-lucide="lock" class="w-6 h-6"></i>
          </div>
          <h2 class="text-2xl font-bold text-slate-900">Welcome Back</h2>
          <p class="text-sm text-slate-500 mt-1">
            Sign in to access AI trading signals and options desk
          </p>
        </div>

        <div id="login-error" class="hidden mb-4 p-3 rounded-lg bg-rose-50 border border-rose-200 text-rose-700 text-sm flex items-center space-x-2">
          <i data-lucide="alert-circle" class="w-4 h-4 shrink-0"></i>
          <span id="login-error-text"></span>
        </div>

        <!-- Demo Fast Login Pills -->
        <div class="mb-6 p-3 bg-slate-50 rounded-xl border border-slate-200 text-xs">
          <div class="font-semibold text-slate-600 mb-1.5">⚡ Fast Test Credentials:</div>
          <div class="flex gap-2">
            <button
              type="button"
              id="fill-trader-btn"
              class="flex-1 py-1.5 px-2 bg-white hover:bg-emerald-50 border border-slate-300 hover:border-emerald-500 rounded-md text-slate-700 font-medium transition-colors text-center"
            >
              👤 Trader (User)
            </button>
            <button
              type="button"
              id="fill-admin-btn"
              class="flex-1 py-1.5 px-2 bg-white hover:bg-amber-50 border border-slate-300 hover:border-amber-500 rounded-md text-amber-700 font-medium transition-colors text-center"
            >
              🛡️ Administrator
            </button>
          </div>
        </div>

        <form id="login-form" class="space-y-4">
          <div>
            <label class="block text-xs font-semibold uppercase tracking-wider text-slate-600 mb-1">
              Username
            </label>
            <div class="relative">
              <i data-lucide="user" class="w-5 h-5 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"></i>
              <input
                type="text"
                id="login-username"
                required
                value="trader1"
                class="w-full pl-10 pr-3 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 text-sm"
                placeholder="Enter username"
              />
            </div>
          </div>

          <div>
            <label class="block text-xs font-semibold uppercase tracking-wider text-slate-600 mb-1">
              Password
            </label>
            <div class="relative">
              <i data-lucide="lock" class="w-5 h-5 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"></i>
              <input
                type="password"
                id="login-password"
                required
                value="user123"
                class="w-full pl-10 pr-3 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 text-sm"
                placeholder="••••••••"
              />
            </div>
          </div>

          <button
            type="submit"
            id="login-submit-btn"
            class="w-full flex justify-center items-center py-2.5 px-4 border border-transparent rounded-lg shadow-sm text-sm font-semibold text-white bg-emerald-600 hover:bg-emerald-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-emerald-500 transition-colors disabled:opacity-50"
          >
            <span id="login-submit-text">Sign In</span>
            <i data-lucide="arrow-right" class="w-4 h-4 ml-1.5"></i>
          </button>
        </form>

        <p class="mt-6 text-center text-xs text-slate-500">
          Don't have an account?
          <a href="#/register" class="font-medium text-emerald-600 hover:text-emerald-500">
            Create an account
          </a>
        </p>
      </div>
    </div>
  `;

  document.getElementById('fill-trader-btn').addEventListener('click', () => {
    document.getElementById('login-username').value = 'trader1';
    document.getElementById('login-password').value = 'user123';
  });

  document.getElementById('fill-admin-btn').addEventListener('click', () => {
    document.getElementById('login-username').value = 'admin';
    document.getElementById('login-password').value = 'admin123';
  });

  document.getElementById('login-form').addEventListener('submit', async (e) => {
    e.preventDefault();
    const errorBox = document.getElementById('login-error');
    const errorText = document.getElementById('login-error-text');
    const submitBtn = document.getElementById('login-submit-btn');
    const submitText = document.getElementById('login-submit-text');

    errorBox.classList.add('hidden');
    submitBtn.disabled = true;
    submitText.textContent = 'Signing in...';

    const username = document.getElementById('login-username').value;
    const password = document.getElementById('login-password').value;

    try {
      const data = await window.api.login({ username, password });
      if (data.error) {
        errorText.textContent = data.error;
        errorBox.classList.remove('hidden');
      } else {
        window.auth.loginUser(data.user);
        window.location.hash = data.user.role === 'admin' ? '#/admin/dashboard' : '#/dashboard';
      }
    } catch (err) {
      errorText.textContent = 'Failed to connect to backend server. Make sure API is running.';
      errorBox.classList.remove('hidden');
    } finally {
      submitBtn.disabled = false;
      submitText.textContent = 'Sign In';
    }
  });
};
