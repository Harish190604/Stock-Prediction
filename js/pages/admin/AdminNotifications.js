window.pages = window.pages || {};

window.pages.AdminNotifications = async function (container) {
  let notifications = [];
  let loading = true;

  function render() {
    container.innerHTML = `
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 bg-white">
        <div class="mb-6">
          <h1 class="text-2xl font-bold text-slate-900">Admin Notification &amp; Broadcast Log</h1>
          <p class="text-sm text-slate-500 mt-1">
            Inspect all price movement alerts and settlement deduction notices dispatched to users.
          </p>
        </div>

        <div class="bg-white border border-slate-200 rounded-2xl shadow-xs overflow-hidden">
          ${
            loading
              ? `<div class="p-8 text-center text-xs text-slate-500">Loading notifications...</div>`
              : notifications.length === 0
              ? `<div class="p-12 text-center text-xs text-slate-400">No notifications dispatched yet.</div>`
              : `<div class="overflow-x-auto">
                  <table class="w-full text-left text-sm">
                    <thead class="bg-slate-50 border-b border-slate-200 text-xs uppercase font-semibold text-slate-500">
                      <tr>
                        <th class="px-5 py-3.5">ID</th>
                        <th class="px-5 py-3.5">Recipient User</th>
                        <th class="px-5 py-3.5">Title</th>
                        <th class="px-5 py-3.5">Message Content</th>
                        <th class="px-5 py-3.5">Read Status</th>
                        <th class="px-5 py-3.5">Sent At</th>
                      </tr>
                    </thead>
                    <tbody class="divide-y divide-slate-100">
                      ${notifications
                        .map(
                          (n) => `
                        <tr class="hover:bg-slate-50/60">
                          <td class="px-5 py-4 font-mono text-xs text-slate-400">#${n.id}</td>
                          <td class="px-5 py-4 font-semibold text-slate-900 text-xs">${n.username}</td>
                          <td class="px-5 py-4 font-bold text-slate-800 text-xs">${n.title}</td>
                          <td class="px-5 py-4 text-xs text-slate-600 max-w-md">${n.message}</td>
                          <td class="px-5 py-4">
                            <span class="px-2 py-0.5 rounded text-[11px] font-semibold ${
                              n.is_read
                                ? 'bg-slate-100 text-slate-500'
                                : 'bg-emerald-100 text-emerald-800'
                            }">
                              ${n.is_read ? 'Read' : 'Unread'}
                            </span>
                          </td>
                          <td class="px-5 py-4 text-xs text-slate-400">${n.created_at}</td>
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
    const res = await window.api.adminGetNotifications();
    if (res.notifications) notifications = res.notifications;
  } catch (e) {
    console.error(e);
  } finally {
    loading = false;
    render();
  }
};
