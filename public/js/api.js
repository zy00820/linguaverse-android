// API 请求封装
const API = (() => {
  const BASE = '/api';

  function getToken() {
    return localStorage.getItem('lv_token');
  }
  function setToken(t) {
    if (t) localStorage.setItem('lv_token', t);
    else localStorage.removeItem('lv_token');
  }

  async function request(path, options = {}) {
    const headers = { 'Content-Type': 'application/json', ...(options.headers || {}) };
    const token = getToken();
    if (token) headers['Authorization'] = 'Bearer ' + token;
    try {
      const res = await fetch(BASE + path, { ...options, headers });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        const err = new Error(data.error || '请求失败');
        err.status = res.status;
        err.body = data;
        throw err;
      }
      return data;
    } catch (e) {
      if (e.status === 401) {
        // 登录失效
        setToken(null);
        if (typeof App !== 'undefined' && App.requireAuth) App.requireAuth();
      }
      throw e;
    }
  }

  return {
    getToken, setToken,
    auth: {
      register: (b) => request('/auth/register', { method: 'POST', body: JSON.stringify(b) }),
      login: (b) => request('/auth/login', { method: 'POST', body: JSON.stringify(b) }),
      me: () => request('/me'),
    },
    courses: {
      list: () => request('/courses'),
      get: (id) => request('/courses/' + id),
      lesson: (cid, lid, leid) => request(`/courses/${cid}/levels/${lid}/lessons/${leid}`),
    },
    learning: {
      submit: (b) => request('/learning/submit', { method: 'POST', body: JSON.stringify(b) }),
    },
    progress: {
      get: () => request('/progress'),
      detail: () => request('/progress/detail'),
    },
    recommend: {
      get: () => request('/recommend'),
    },
    community: {
      list: (lang) => request('/community' + (lang ? '?lang=' + lang : '')),
      create: (b) => request('/community', { method: 'POST', body: JSON.stringify(b) }),
      like: (id) => request('/community/' + id + '/like', { method: 'POST' }),
      comment: (id, content) => request('/community/' + id + '/comment', { method: 'POST', body: JSON.stringify({ content }) }),
    },
    achievements: {
      get: () => request('/achievements'),
    },
  };
})();
