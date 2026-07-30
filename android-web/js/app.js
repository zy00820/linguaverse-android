// ===== 应用核心：状态、路由、导航、通用工具 =====
const App = {
  currentUser: null,

  // ===== 初始化 =====
  async init() {
    if (document.readyState === 'loading') {
      await new Promise(r => document.addEventListener('DOMContentLoaded', r, { once: true }));
    }

    // 初始化深色模式
    this.initDarkMode();

    this.bindRouter();

    // 恢复登录状态
    const token = API.getToken();
    if (token) {
      try {
        this.currentUser = await API.auth.me();
      } catch (e) {
        this.currentUser = null;
      }
    }

    this.renderNav();
    this.handleRoute();
  },

  // ===== 深色模式 =====
  initDarkMode() {
    const saved = localStorage.getItem('tb_dark_mode');
    if (saved === '1') {
      document.body.classList.add('dark');
    } else if (saved === '0') {
      document.body.classList.remove('dark');
    } else {
      // 默认跟随系统
      if (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches) {
        document.body.classList.add('dark');
      }
    }
    // 监听系统主题变化
    if (window.matchMedia) {
      window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', (e) => {
        // 仅当用户没有手动设置时才跟随
        if (!localStorage.getItem('tb_dark_mode')) {
          document.body.classList.toggle('dark', e.matches);
        }
      });
    }
  },

  // ===== 路由 =====
  bindRouter() {
    window.addEventListener('hashchange', () => this.handleRoute());
  },

  handleRoute() {
    const hash = location.hash.replace(/^#/, '') || '/';

    // 高亮底部导航
    document.querySelectorAll('.nav-item').forEach(a => {
      const route = a.dataset.route;
      const isActive = hash === route || (route !== '/' && hash.startsWith(route));
      a.classList.toggle('active', isActive);
    });

    // 所有页面均为公开页面（无需登录）
    const parts = hash.split('/').filter(Boolean);

    switch (parts[0] || '') {
      case '':
        HardwareView.render();
        break;
      case 'toolbox':
        if (parts[1] === 'apk-extract') {
          ToolboxView.renderApkExtract();
        } else if (parts[1] === 'app-info') {
          ToolboxView.renderAppInfo();
        } else {
          ToolboxView.render();
        }
        break;
      case 'firmware':
        FirmwareView.render();
        break;
      case 'profile':
        ProfileView.render();
        break;
      case 'login':
      case 'auth':
        Views.auth('login');
        break;
      default:
        HardwareView.render();
    }
    window.scrollTo(0, 0);
  },

  navigate(path) {
    location.hash = path;
  },

  // ===== 认证 =====
  requireAuth() {
    Views.auth('login');
  },

  afterAuth() {
    this.renderNav();
    this.navigate('/');
  },

  async logout() {
    API.setToken(null);
    this.currentUser = null;
    this.renderNav();
    this.navigate('/');
    this.toast('已退出登录');
  },

  // ===== 导航渲染 =====
  renderNav() {
    const right = document.getElementById('topRight');
    if (!right) return;
    if (this.currentUser) {
      const initial = (this.currentUser.nickname || this.currentUser.username || '?')[0].toUpperCase();
      right.innerHTML = `
        <div class="user-chip-mini" onclick="App.navigate('/profile')">
          ${initial}
        </div>
      `;
    } else {
      right.innerHTML = `
        <button class="btn btn-ghost btn-sm" onclick="Views.auth('login')">登录</button>
      `;
    }
  },

  // ===== 工具 =====
  toast(msg, type = '') {
    const t = document.getElementById('toast');
    if (!t) return;
    t.textContent = msg;
    t.className = 'toast show ' + type;
    clearTimeout(this._toastTimer);
    this._toastTimer = setTimeout(() => { t.className = 'toast ' + type; }, 2800);
  },

  escape(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, c => ({
      '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
    }[c]));
  },
};

document.addEventListener('DOMContentLoaded', () => App.init());
