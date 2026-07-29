// 应用核心：状态、路由、导航、通用工具
const App = {
  currentUser: null,
  courses: null, // 缓存课程列表

  // ===== 初始化 =====
  async init() {
    // 确保 DOM 已就绪
    if (document.readyState === 'loading') {
      await new Promise(r => document.addEventListener('DOMContentLoaded', r, { once: true }));
    }
    this.bindRouter();
    const token = API.getToken();
    if (token) {
      try {
        this.currentUser = await API.auth.me();
      } catch (e) {
        this.currentUser = null;
      }
    }
    // DOM 就绪后再渲染
    this.renderNav();
    this.handleRoute();
  },

  // ===== 路由 =====
  bindRouter() {
    window.addEventListener('hashchange', () => this.handleRoute());
  },
  handleRoute() {
    const hash = location.hash.replace(/^#/, '') || '/';
    // 高亮底部导航
    document.querySelectorAll('.nav-item').forEach(a => {
      a.classList.toggle('active', a.dataset.route === hash);
    });
    const pub = ['/', '/courses', '/community', '/profile', '/arena'].includes(hash) || hash.startsWith('/courses/');
    if (!this.currentUser && !pub) {
      this.requireAuth();
      return;
    }
    const parts = hash.split('/').filter(Boolean);
    switch (parts[0] || '') {
      case '':
        Views.dashboard(); break;
      case 'courses':
        if (parts[1]) Views.courseDetail(parts[1]);
        else Views.courses();
        break;
      case 'learn':
        Views.learn(parts[1], parts[2], parts[3]); break;
      case 'progress':
        Views.progress(); break;
      case 'community':
        Views.community(); break;
      case 'arena':
        ArenaView.render(); break;
      case 'achievements':
        Views.achievements(); break;
      case 'profile':
        ProfileView.render(); break;
      default:
        Views.dashboard();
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
          <div class="avatar-mini">${initial}</div>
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
  loader(msg = '加载中...') {
    const v = document.getElementById('view');
    if (v) v.innerHTML = `<div class="loader"><div class="spinner"></div>${msg}</div>`;
  },
  escape(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, c => ({
      '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
    }[c]));
  },
  timeAgo(iso) {
    if (!iso) return '';
    const diff = Date.now() - new Date(iso).getTime();
    const m = Math.floor(diff / 60000);
    if (m < 1) return '刚刚';
    if (m < 60) return m + ' 分钟前';
    const h = Math.floor(m / 60);
    if (h < 24) return h + ' 小时前';
    const d = Math.floor(h / 24);
    if (d < 30) return d + ' 天前';
    return new Date(iso).toLocaleDateString('zh-CN');
  },

  // 成就解锁弹窗
  showAchievements(list) {
    if (!list || !list.length) return;
    list.forEach((a, i) => {
      setTimeout(() => {
        this.toast(`🎉 成就解锁：${a.icon} ${a.name}（+${a.points} 积分）`, 'ach');
      }, i * 600);
    });
  },
};

document.addEventListener('DOMContentLoaded', () => App.init());
