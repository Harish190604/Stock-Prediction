const API_BASE = 'http://localhost:5000/api';

async function request(endpoint, options = {}) {
  const token = localStorage.getItem('token');
  const headers = {
    'Content-Type': 'application/json',
    ...(token ? { Authorization: `Bearer ${token}` } : {}),
    ...options.headers,
  };

  const res = await fetch(`${API_BASE}${endpoint}`, {
    ...options,
    headers,
  });

  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    throw new Error(data.error || data.message || 'Request failed');
  }
  return data;
}

export const api = {
  // Auth
  login: (email, password) =>
    request('/auth/login', { method: 'POST', body: JSON.stringify({ username: email, password }) }),
  register: (name, email, password) =>
    request('/auth/register', { method: 'POST', body: JSON.stringify({ username: name, email, password }) }),

  // Stocks
  getStocks: () => request('/stocks/'),
  getStock: (id) => request(`/stocks/${id}`),

  // Predictions
  predictStock: (user_id, stock_id, model_type = 'RandomForest') =>
    request('/predictions/predict', {
      method: 'POST',
      body: JSON.stringify({ user_id, stock_id, model_type }),
    }),
  getPredictionHistory: (userId) => request(`/predictions/history/${userId}`),
  chat: (message) =>
    request('/predictions/chat', { method: 'POST', body: JSON.stringify({ message }) }),

  // Wallet
  getWallet: (userId) => request(`/wallet/${userId}`),
  depositWallet: (user_id, amount) =>
    request('/wallet/deposit', { method: 'POST', body: JSON.stringify({ user_id, amount }) }),

  // Notifications
  getNotifications: (userId) => request(`/notifications/${userId}`),

  // Admin
  getAdminDashboard: () => request('/admin/dashboard'),
  updateStockPrice: (admin_id, stock_id, new_price) =>
    request('/admin/stocks/update-price', {
      method: 'POST',
      body: JSON.stringify({ admin_id, stock_id, new_price }),
    }),
};
