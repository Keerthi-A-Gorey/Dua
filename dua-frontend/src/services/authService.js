import API, { isNetworkError } from './api';

const MOCK_USER = {
  _id: 'mock-user-123',
  name: 'Keerthi',
  email: 'keerthi@dua.com',
  token: 'mock-jwt-token-xyz',
};

const authService = {
  login: async (email, password) => {
  try {
    const res = await API.post('/auth/login', { email, password });

    // Save auth information
    localStorage.setItem('token', res.data.token);
    localStorage.setItem('user_name', res.data.name);

    return res.data;
  } catch (err) {
    if (isNetworkError(err)) {
      console.warn('Backend offline. Falling back to Mock Login.');

      localStorage.setItem('token', MOCK_USER.token);
      localStorage.setItem('user_name', MOCK_USER.name);

      return MOCK_USER;
    }

    throw err;
  }
},

  signup: async (name, email, password) => {
    try {
      const res = await API.post('/auth/signup', { name, email, password });
      return res.data;
    } catch (err) {
      if (isNetworkError(err)) {
        console.warn('Backend offline. Falling back to Mock Signup.');
        const newUser = { ...MOCK_USER, name, email };
        localStorage.setItem('token', newUser.token);
        localStorage.setItem('user_name', newUser.name);
        return newUser;
      }
      throw err;
    }
  },

  getMe: async () => {
    try {
      const res = await API.get('/auth/me');
      return res.data;
    } catch (err) {
      if (isNetworkError(err)) {
        return {
          _id: 'mock-user-123',
          name: localStorage.getItem('user_name') || 'Keerthi',
          email: 'keerthi@dua.com',
        };
      }
      throw err;
    }
  },

  logout: () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user_name');
  },

  isAuthenticated: () => {
    return !!localStorage.getItem('token');
  }
};

export default authService;
