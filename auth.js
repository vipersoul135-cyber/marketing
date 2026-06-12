const Auth = {
  login: function (username, password) {
    try {
      const user = USERS.find(u => u.username === username && u.password === password);
      if (user) {
        localStorage.setItem('sl_user', JSON.stringify(user));
        return user;
      }
      return null;
    } catch (err) {
      console.error('Login failed', err);
      return null;
    }
  },

  logout: function () {
    localStorage.removeItem('sl_user');
    window.location.href = 'index.html';
  },

  getCurrentUser: function () {
    return JSON.parse(localStorage.getItem('sl_user'));
  },

  isAuthenticated: function () {
    return this.getCurrentUser() !== null;
  },

  isAdmin: function () {
    const user = this.getCurrentUser();
    return user && user.role === 'admin';
  }
};
