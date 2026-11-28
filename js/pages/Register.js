window.pages = window.pages || {};

window.pages.Register = function (container) {
  container.innerHTML = `
    <div class="min-h-[85vh] flex items-center justify-center bg-slate-50 py-12 px-4 sm:px-6 lg:px-8">
      <div class="max-w-md w-full bg-white p-8 rounded-2xl shadow-sm border border-slate-200">
        <div class="text-center mb-6">
          <div class="inline-flex p-3 rounded-full bg-emerald-50 text-emerald-600 mb-3">
            <i data-lucide="user-plus" class="w-6 h-6"></i>
          </div>
          <h2 class="text-2xl font-bold text-slate-900">Create Account</h2>
          <p class="text-sm text-slate-500 mt-1">
            Get ₹2,000 complimentary simulated trading wallet
          </p>
        </div>

        <div id="reg-error" class="hidden mb-4 p-3 rounded-lg bg-rose-50 border border-rose-200 text-rose-700 text-sm flex items-center space-x-2">
          <i data-lucide="alert-circle" class="w-4 h-4 shrink-0"></i>
          <span id="reg-error-text"></span>
        </div>

        <form id="register-form" class="space-y-4">
          <div>
            <label class="block text-xs font-semibold uppercase tracking-wider text-slate-600 mb-1">
              Full Name
            </label>
            <input
              type="text"
              id="reg-full-name"
              required
              class="w-full px-3 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500 text-sm"
              placeholder="e.g. Rahul Sharma"
            />
          </div>

          <div>
            <label class="block text-xs font-semibold uppercase tracking-wider text-slate-600 mb-1">
              Username
            </label>
            <input
              type="text"
              id="reg-username"
              required
              class="w-full px-3 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500 text-sm"
              placeholder="rahul_trader"
            />
          </div>

          <div>
            <label class="block text-xs font-semibold uppercase tracking-wider text-slate-600 mb-1">
              Email Address
            </label>
            <input
              type="email"
              id="reg-email"
              required
              class="w-full px-3 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500 text-sm"
              placeholder="rahul@example.com"
            />
          </div>

          <div>
            <label class="block text-xs font-semibold uppercase tracking-wider text-slate-600 mb-1">
              Password
            </label>
            <input
              type="password"
              id="reg-password"
              required
              class="w-full px-3 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500 text-sm"
              placeholder="••••••••"
            />
          </div>

          <div>
            <label class="block text-xs font-semibold uppercase tracking-wider text-slate-600 mb-1">
              Account Role
            </label>
            <div class="w-full px-3 py-2 border border-slate-200 rounded-lg bg-slate-50 text-slate-700 text-sm font-medium flex items-center justify-between">
              <span>Trader (User)</span>
              <span class="text-[11px] bg-emerald-100 text-emerald-800 font-semibold px-2 py-0.5 rounded-full">
                Standard
              </span>
            </div>
            <p class="text-[11px] text-slate-400 mt-1">
              All new accounts are registered as Traders. The Administrator role is reserved and pre-configured.
            </p>
          </div>

          <button
            type="submit"
            id="reg-submit-btn"
            class="w-full flex justify-center items-center py-2.5 px-4 border border-transparent rounded-lg shadow-sm text-sm font-semibold text-white bg-emerald-600 hover:bg-emerald-700 transition-colors disabled:opacity-50"
          >
            <span id="reg-submit-text">Create Account</span>
            <i data-lucide="arrow-right" class="w-4 h-4 ml-1.5"></i>
          </button>
        </form>

        <p class="mt-6 text-center text-xs text-slate-500">
          Already have an account?
          <a href="#/login" class="font-medium text-emerald-600 hover:text-emerald-500">
            Sign in
          </a>
        </p>
      </div>
    </div>
  `;

  document.getElementById('register-form').addEventListener('submit', async (e) => {
    e.preventDefault();
    const errorBox = document.getElementById('reg-error');
    const errorText = document.getElementById('reg-error-text');
    const submitBtn = document.getElementById('reg-submit-btn');
    const submitText = document.getElementById('reg-submit-text');

    errorBox.classList.add('hidden');
    submitBtn.disabled = true;
    submitText.textContent = 'Creating account...';

    const payload = {
      full_name: document.getElementById('reg-full-name').value,
      username: document.getElementById('reg-username').value,
      email: document.getElementById('reg-email').value,
      password: document.getElementById('reg-password').value,
      role: 'user',
    };

    try {
      const data = await window.api.register(payload);
      if (data.error) {
        errorText.textContent = data.error;
        errorBox.classList.remove('hidden');
      } else {
        window.auth.loginUser(data.user);
        window.location.hash = data.user.role === 'admin' ? '#/admin/dashboard' : '#/dashboard';
      }
    } catch (err) {
      errorText.textContent = 'Registration failed. Please verify API server connection.';
      errorBox.classList.remove('hidden');
    } finally {
      submitBtn.disabled = false;
      submitText.textContent = 'Create Account';
    }
  });
};
