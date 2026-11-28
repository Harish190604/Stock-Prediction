window.pages = window.pages || {};

window.pages.ManageUsers = async function (container) {
  let users = [];
  let loading = true;

  function render() {
    container.innerHTML = `
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 bg-white">
        <div class="mb-6">
          <h1 class="text-2xl font-bold text-slate-900">Manage User Accounts</h1>
          <p class="text-sm text-slate-500 mt-1">
            Overview of registered traders, permissions, and available trading wallet balances.
          </p>
        </div>

        <div class="bg-white border border-slate-200 rounded-2xl shadow-xs overflow-hidden">
          ${
            loading
              ? `<div class="p-8 text-center text-xs text-slate-500">Loading accounts...</div>`
              : `<div class="overflow-x-auto">
                  <table class="w-full text-left text-sm">
                    <thead class="bg-slate-50 border-b border-slate-200 text-xs uppercase font-semibold text-slate-500">
                      <tr>
                        <th class="px-5 py-3.5">User ID</th>
                        <th class="px-5 py-3.5">Full Name</th>
                        <th class="px-5 py-3.5">Username</th>
                        <th class="px-5 py-3.5">Email</th>
                        <th class="px-5 py-3.5">Role</th>
                        <th class="px-5 py-3.5">Wallet Balance</th>
                        <th class="px-5 py-3.5">Joined</th>
                      </tr>
                    </thead>
                    <tbody class="divide-y divide-slate-100">
                      ${users
                        .map(
                          (u) => `
                        <tr class="hover:bg-slate-50/60">
                          <td class="px-5 py-4 font-mono text-xs text-slate-400">#${u.id}</td>
                          <td class="px-5 py-4 font-semibold text-slate-900">${u.full_name || 'N/A'}</td>
                          <td class="px-5 py-4 font-mono text-xs text-slate-600">${u.username}</td>
                          <td class="px-5 py-4 text-xs text-slate-500">${u.email}</td>
                          <td class="px-5 py-4">
                            <span class="px-2 py-0.5 rounded text-xs font-semibold ${
                              u.role === 'admin'
                                ? 'bg-amber-100 text-amber-800'
                                : 'bg-slate-100 text-slate-700'
                            }">
                              ${u.role}
                            </span>
                          </td>
                          <td class="px-5 py-4 font-bold text-emerald-600">
                            ₹${Number(u.balance || 0).toFixed(2)}
                          </td>
                          <td class="px-5 py-4 text-xs text-slate-400">${u.created_at}</td>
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
    const res = await window.api.adminGetUsers();
    if (res.users) users = res.users;
  } catch (e) {
    console.error(e);
  } finally {
    loading = false;
    render();
  }
};
