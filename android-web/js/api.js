// ===== 纯本地存储 API（无网络请求） =====
const API = (() => {
  const KEYS = {
    token: 'tb_token',
    users: 'tb_users',
    settings: 'tb_settings',
  };

  function getToken() {
    return localStorage.getItem(KEYS.token);
  }

  function setToken(t) {
    if (t) localStorage.setItem(KEYS.token, t);
    else localStorage.removeItem(KEYS.token);
  }

  // 获取所有用户（本地存储）
  function getUsers() {
    return JSON.parse(localStorage.getItem(KEYS.users) || '{}');
  }

  function saveUsers(users) {
    localStorage.setItem(KEYS.users, JSON.stringify(users));
  }

  // 生成简单 token
  function genToken(username) {
    return 'local_' + username + '_' + Date.now().toString(36);
  }

  return {
    getToken,
    setToken,

    auth: {
      register(data) {
        const users = getUsers();
        if (users[data.username]) {
          throw new Error('用户名已存在');
        }
        const user = {
          username: data.username,
          password: data.password,
          nickname: data.nickname || data.username,
          createdAt: new Date().toISOString(),
        };
        users[data.username] = user;
        saveUsers(users);
        const token = genToken(data.username);
        return Promise.resolve({
          token,
          user: { username: user.username, nickname: user.nickname, createdAt: user.createdAt },
        });
      },

      login(data) {
        const users = getUsers();
        const user = users[data.username];
        if (!user || user.password !== data.password) {
          throw new Error('用户名或密码错误');
        }
        const token = genToken(data.username);
        return Promise.resolve({
          token,
          user: { username: user.username, nickname: user.nickname, createdAt: user.createdAt },
        });
      },

      me() {
        const token = getToken();
        if (!token) return Promise.resolve(null);
        // 从 token 中提取用户名
        const parts = token.split('_');
        if (parts.length < 3) return Promise.resolve(null);
        const username = parts.slice(1, -1).join('_');
        const users = getUsers();
        const user = users[username];
        if (!user) return Promise.resolve(null);
        return Promise.resolve({
          username: user.username,
          nickname: user.nickname,
          createdAt: user.createdAt,
        });
      },
    },

    // 设置存取
    settings: {
      get() {
        return JSON.parse(localStorage.getItem(KEYS.settings) || '{}');
      },
      set(s) {
        localStorage.setItem(KEYS.settings, JSON.stringify(s));
      },
    },

    // 通用数据导出
    exportAll() {
      const data = {};
      for (let i = 0; i < localStorage.length; i++) {
        const key = localStorage.key(i);
        if (key && key.startsWith('tb_')) {
          data[key] = localStorage.getItem(key);
        }
      }
      return data;
    },

    // 通用数据导入
    importAll(data) {
      Object.keys(data).forEach(key => {
        if (key.startsWith('tb_')) {
          localStorage.setItem(key, data[key]);
        }
      });
    },
  };
})();
