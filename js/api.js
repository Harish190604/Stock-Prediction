const API_BASE =
  window.location.port === '5000' ? '/api' : 'http://127.0.0.1:5000/api';

window.api = {
  // Auth
  login: async (credentials) => {
    const res = await fetch(`${API_BASE}/auth/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(credentials),
    });
    return res.json();
  },
  register: async (data) => {
    const res = await fetch(`${API_BASE}/auth/register`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data),
    });
    return res.json();
  },
  getProfile: async (userId) => {
    const res = await fetch(`${API_BASE}/auth/profile/${userId}`);
    return res.json();
  },

  // Stocks
  getStocks: async () => {
    const res = await fetch(`${API_BASE}/stocks/`);
    return res.json();
  },
  getStock: async (id) => {
    const res = await fetch(`${API_BASE}/stocks/${id}`);
    return res.json();
  },

  // Predictions
  predictSignal: async (userId, stockId, modelType = 'RandomForest') => {
    const res = await fetch(`${API_BASE}/predictions/predict`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ user_id: userId, stock_id: stockId, model_type: modelType }),
    });
    return res.json();
  },
  getPredictionHistory: async (userId) => {
    const res = await fetch(`${API_BASE}/predictions/history/${userId}`);
    return res.json();
  },

  // Options
  placeOption: async (userId, stockId, optionType, premiumFee = 50.0) => {
    const res = await fetch(`${API_BASE}/options/place`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        user_id: userId,
        stock_id: stockId,
        option_type: optionType,
        premium_fee: premiumFee,
      }),
    });
    return res.json();
  },
  getMyOptions: async (userId) => {
    const res = await fetch(`${API_BASE}/options/my-orders/${userId}`);
    return res.json();
  },
  getOptionCounts: async () => {
    const res = await fetch(`${API_BASE}/options/counts`);
    return res.json();
  },

  // Wallet
  getWallet: async (userId) => {
    const res = await fetch(`${API_BASE}/wallet/${userId}`);
    return res.json();
  },
  deposit: async (userId, amount) => {
    const res = await fetch(`${API_BASE}/wallet/deposit`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ user_id: userId, amount }),
    });
    return res.json();
  },

  // Notifications
  getNotifications: async (userId, unread = false) => {
    const res = await fetch(
      `${API_BASE}/notifications/${userId}${unread ? '?unread=true' : ''}`
    );
    return res.json();
  },
  markNotificationRead: async (notifId, userId) => {
    const res = await fetch(`${API_BASE}/notifications/${notifId}/read`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ user_id: userId }),
    });
    return res.json();
  },
  markAllNotificationsRead: async (userId) => {
    const res = await fetch(`${API_BASE}/notifications/read-all/${userId}`, {
      method: 'PUT',
    });
    return res.json();
  },

  // Admin APIs
  getAdminSummary: async () => {
    const res = await fetch(`${API_BASE}/admin/dashboard-summary`);
    return res.json();
  },
  adminUpdateStockPrice: async (stockId, newPrice, adminId = 1) => {
    const res = await fetch(`${API_BASE}/admin/stocks/${stockId}/update-price`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ admin_id: adminId, new_price: newPrice }),
    });
    return res.json();
  },
  adminAddStock: async (stockData) => {
    const res = await fetch(`${API_BASE}/admin/stocks`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(stockData),
    });
    return res.json();
  },
  adminGetOptions: async (status) => {
    const res = await fetch(
      `${API_BASE}/admin/options${status ? `?status=${status}` : ''}`
    );
    return res.json();
  },
  adminGetUsers: async () => {
    const res = await fetch(`${API_BASE}/admin/users`);
    return res.json();
  },
  adminGetTransactions: async () => {
    const res = await fetch(`${API_BASE}/admin/transactions`);
    return res.json();
  },
  adminGetNotifications: async () => {
    const res = await fetch(`${API_BASE}/admin/notifications`);
    return res.json();
  },
  adminGetLogs: async () => {
    const res = await fetch(`${API_BASE}/admin/logs`);
    return res.json();
  },
};
