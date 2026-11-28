window.auth = {
  getUser: () => {
    const saved = localStorage.getItem('trading_user');
    return saved ? JSON.parse(saved) : null;
  },
  loginUser: (userData) => {
    localStorage.setItem('trading_user', JSON.stringify(userData));
  },
  logoutUser: () => {
    localStorage.removeItem('trading_user');
  },
  updateUserBalance: (newBalance) => {
    const user = window.auth.getUser();
    if (user) {
      const updated = { ...user, balance: newBalance };
      localStorage.setItem('trading_user', JSON.stringify(updated));
    }
  },
};
