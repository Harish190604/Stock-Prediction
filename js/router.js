(function () {
  const routes = {
    '/': { component: window.pages.Home },
    '/login': { component: window.pages.Login },
    '/register': { component: window.pages.Register },
    '/dashboard': { component: window.pages.UserDashboard, auth: true },
    '/stock-analysis': { component: window.pages.StockAnalysis, auth: true },
    '/history': { component: window.pages.PredictionHistory, auth: true },
    '/options': { component: window.pages.OptionsSelection, auth: true },
    '/wallet': { component: window.pages.Wallet, auth: true },
    '/notifications': { component: window.pages.Notifications, auth: true },
    '/admin/dashboard': { component: window.pages.AdminDashboard, auth: true, role: 'admin' },
    '/admin/stocks': { component: window.pages.ManageStocks, auth: true, role: 'admin' },
    '/admin/options': { component: window.pages.ManageOptions, auth: true, role: 'admin' },
    '/admin/premium': { component: window.pages.ManagePremium, auth: true, role: 'admin' },
    '/admin/settlement': { component: window.pages.ManageSettlement, auth: true, role: 'admin' },
    '/admin/users': { component: window.pages.ManageUsers, auth: true, role: 'admin' },
    '/admin/transactions': { component: window.pages.ManageTransactions, auth: true, role: 'admin' },
    '/admin/notifications': { component: window.pages.AdminNotifications, auth: true, role: 'admin' },
  };

  function handleRoute() {
    const path = window.location.hash.replace('#', '') || '/';
    const route = routes[path];

    if (!route) {
      window.location.hash = '#/';
      return;
    }

    const user = window.auth.getUser();
    if (route.auth && !user) {
      window.location.hash = '#/login';
      return;
    }

    if (route.role && user?.role !== route.role) {
      window.location.hash = '#/';
      return;
    }

    window.renderNavbar();
    window.startNavbarPolling();

    const appRoot = document.getElementById('app-root');
    if (appRoot && route.component) {
      route.component(appRoot);
      if (window.lucide) {
        window.lucide.createIcons();
      }
    }
  }

  window.addEventListener('hashchange', handleRoute);
  window.addEventListener('DOMContentLoaded', handleRoute);
})();
