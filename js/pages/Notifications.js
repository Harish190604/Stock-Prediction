window.pages = window.pages || {};

window.pages.Notifications = async function (container) {
  const user = window.auth.getUser();
  let notifications = [];
  let loading = true;

  function render() {
    const hasUnread = notifications.some((n) => !n.is_read);

    container.innerHTML = `
      <div class="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8 bg-white">
        <div class="flex justify-between items-center mb-6">
          <div>
            <h1 class="text-2xl font-bold text-slate-900">Trading Notifications &amp; Alerts</h1>
            <p class="text-sm text-slate-500 mt-1">
              Real-time messages on your CALL/PUT price surges, deductions, and payouts.
            </p>
          </div>
          ${
            hasUnread
              ? `<button id="mark-all-read-btn" class="px-3.5 py-1.5 bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-semibold rounded-lg transition-colors">
                  Mark all as read
                </button>`
              : ''
          }
        </div>

        <div class="space-y-3">
          ${
            loading
              ? `<div class="p-8 text-center text-slate-500 text-sm">Loading notifications...</div>`
              : notifications.length === 0
              ? `<div class="bg-white border border-slate-200 rounded-2xl p-12 text-center">
                  <i data-lucide="bell" class="w-12 h-12 text-slate-300 mx-auto mb-3"></i>
                  <h3 class="text-base font-semibold text-slate-800">No Notifications</h3>
                  <p class="text-xs text-slate-500 mt-1">
                    When an admin adjusts stock prices or settles your options, alerts will arrive here.
                  </p>
                </div>`
              : notifications
                  .map((n) => {
                    const isTrade = n.type === 'trade';
                    const isSuccess = n.type === 'success';
                    const isWarning = n.type === 'warning';
                    const iconName = isSuccess
                      ? 'check-circle-2'
                      : isTrade
                      ? 'trending-up'
                      : 'bell';
                    const iconBg = isSuccess
                      ? 'bg-emerald-100 text-emerald-700'
                      : isTrade
                      ? 'bg-blue-100 text-blue-700'
                      : isWarning
                      ? 'bg-amber-100 text-amber-700'
                      : 'bg-slate-100 text-slate-700';

                    return `
                      <div
                        data-notif-id="${n.id}"
                        class="notif-item p-4 rounded-xl border transition-all cursor-pointer ${
                          n.is_read
                            ? 'bg-white border-slate-200 opacity-80'
                            : 'bg-emerald-50/40 border-emerald-300 ring-1 ring-emerald-400 shadow-xs'
                        }"
                      >
                        <div class="flex items-start space-x-3">
                          <div class="p-2 rounded-lg shrink-0 ${iconBg}">
                            <i data-lucide="${iconName}" class="w-5 h-5"></i>
                          </div>
                          <div class="flex-1">
                            <div class="flex items-center justify-between">
                              <h4 class="font-bold text-slate-900 text-sm">${n.title}</h4>
                              <span class="text-[11px] text-slate-400">${n.created_at}</span>
                            </div>
                            <p class="text-xs text-slate-600 mt-1 leading-relaxed">
                              ${n.message}
                            </p>
                          </div>
                        </div>
                      </div>
                    `;
                  })
                  .join('')
          }
        </div>
      </div>
    `;

    const markAllBtn = document.getElementById('mark-all-read-btn');
    if (markAllBtn) {
      markAllBtn.addEventListener('click', async () => {
        try {
          await window.api.markAllNotificationsRead(user.id);
          notifications = notifications.map((n) => ({ ...n, is_read: 1 }));
          render();
          if (window.renderNavbar) window.renderNavbar();
        } catch (e) {
          console.error(e);
        }
      });
    }

    document.querySelectorAll('.notif-item').forEach((el) => {
      el.addEventListener('click', async () => {
        const id = Number(el.getAttribute('data-notif-id'));
        const target = notifications.find((n) => n.id === id);
        if (target && !target.is_read) {
          try {
            await window.api.markNotificationRead(id, user.id);
            notifications = notifications.map((n) =>
              n.id === id ? { ...n, is_read: 1 } : n
            );
            render();
            if (window.renderNavbar) window.renderNavbar();
          } catch (e) {
            console.error(e);
          }
        }
      });
    });

    if (window.lucide) window.lucide.createIcons();
  }

  async function loadNotifications() {
    if (!user) return;
    try {
      loading = true;
      render();
      const res = await window.api.getNotifications(user.id);
      if (res.notifications) notifications = res.notifications;
    } catch (e) {
      console.error(e);
    } finally {
      loading = false;
      render();
    }
  }

  loadNotifications();
};
