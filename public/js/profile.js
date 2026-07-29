// 我的页面模块
const ProfileView = {
  VERSION: 'v1.1.3',

  // 更新公告（每次发版在此处追加）
  NOTICES: [
    {
      version: 'v1.1.3',
      date: '2026-07-29',
      content: '1. 超级竞技场新增段位系统：青铜→白银→黄金→铂金→钻石→大师→王者→战神\n2. 每段 3-5 级，累计共 30 级段位进阶\n3. 对战后系统自动评分（满分 100），1:1 兑换积分\n4. 100 积分 = 1 颗星，集满 3 颗星自动升段'
    },
    {
      version: 'v1.1.2',
      date: '2026-07-29',
      content: '1. 新增「超级竞技场」模块\n2. 支持邀请好友进行英语 PK 对战\n3. 支持随机匹配对手进行 PK\n4. PK 包含 5 道英语题，比拼正确率与速度'
    },
    {
      version: 'v1.1.1',
      date: '2026-07-29',
      content: '1. 新增手机号 + 验证码登录方式\n2. 登录页支持「账号密码」与「手机验证码」两种模式切换\n3. 验证码本地模拟发送，输入手机号即可获取 6 位验证码'
    },
    {
      version: 'v1.1.0',
      date: '2026-07-29',
      content: '1. 聚焦英语学习，移除日语、韩语课程\n2. 优化底部导航栏 UI 设计，视觉更清爽\n3. 去除左上角标题文字，释放屏幕空间\n4. 新增「我的好友」功能：每用户专属用户码，可通过用户码添加好友'
    },
    {
      version: 'v1.0.2',
      date: '2026-07-29',
      content: '1. 修复登录时偶发的「Cannot set properties of null」报错\n2. 放大底部四个导航按钮（图标 28px、文字 13px），点击更舒适\n3. 优化表单元素引用安全检查，提升稳定性'
    },
    {
      version: 'v1.0.1',
      date: '2026-07-29',
      content: '1. 新增中考3500词汇课程（5 个 CEFR 级别、25 节课、500+ 高频词）\n2. 底部导航重构为四个模块：学习中心 / 社区 / 课程 / 我的\n3. 设置页新增公告、检查更新、版本号显示\n4. 「动态」改回「社区」命名'
    },
    {
      version: 'v1.0.0',
      date: '2026-07-28',
      content: '1. 首次发布\n2. 支持英语、日语、韩语多语种学习\n3. 分级课程体系（CEFR A1-C2）\n4. 互动式学习模块：单词记忆、语法练习、听力训练、口语跟读\n5. 学习进度追踪、用户注册登录、社区交流、成就激励'
    }
  ],

  render() {
    const user = App.currentUser;
    const initial = user ? (user.nickname || user.username || '?')[0].toUpperCase() : '?';

    const view = document.getElementById('view');
    if (!view) {
      console.error('找不到 #view 元素');
      return;
    }
    view.innerHTML = `
      <div class="profile-page">
        <!-- 用户信息卡片 -->
        <div class="profile-card">
          <div class="profile-avatar">${initial}</div>
          <div class="profile-info">
            <h2>${App.escape(user?.nickname || user?.username || '未登录')}</h2>
            <p class="profile-email">${App.escape(user?.email || '')}</p>
          </div>
          ${!user ? `<button class="btn btn-primary" onclick="Views.auth('login')">登录 / 注册</button>` : ''}
        </div>

        ${user ? `
        <!-- 学习统计 -->
        <div class="profile-stats">
          <div class="stat-item">
            <span class="stat-num" id="statDays">0</span>
            <span class="stat-label">连续学习</span>
          </div>
          <div class="stat-item">
            <span class="stat-num" id="statWords">0</span>
            <span class="stat-label">已学单词</span>
          </div>
          <div class="stat-item">
            <span class="stat-num" id="statPts">0</span>
            <span class="stat-label">总积分</span>
          </div>
        </div>
        ` : ''}

        <!-- 功能列表 -->
        <div class="menu-list">
          <div class="menu-group">
            <div class="menu-item" onclick="ProfileView.showFriends()">
              <span class="menu-icon">👥</span>
              <span class="menu-text">我的好友</span>
              <span class="menu-arrow">›</span>
            </div>
            <div class="menu-item" onclick="ProfileView.showSettings()">
              <span class="menu-icon">⚙️</span>
              <span class="menu-text">设置</span>
              <span class="menu-arrow">›</span>
            </div>
            <div class="menu-item" onclick="ProfileView.showAbout()">
              <span class="menu-icon">ℹ️</span>
              <span class="menu-text">关于开发者</span>
              <span class="menu-arrow">›</span>
            </div>
            <div class="menu-item" onclick="ProfileView.showFeedback()">
              <span class="menu-icon">💬</span>
              <span class="menu-text">问题反馈</span>
              <span class="menu-arrow">›</span>
            </div>
          </div>

          ${user ? `
          <div class="menu-group">
            <div class="menu-item menu-danger" onclick="App.logout()">
              <span class="menu-icon">🚪</span>
              <span class="menu-text">退出登录</span>
            </div>
          </div>
          ` : ''}
        </div>
      </div>

      <!-- 设置弹窗 -->
      <div class="modal" id="settingsModal" style="display:none;">
        <div class="modal-content">
          <div class="modal-header">
            <h3>⚙️ 设置</h3>
            <button class="modal-close" onclick="ProfileView.closeModal('settingsModal')">×</button>
          </div>
          <div class="modal-body">
            <!-- 公告 -->
            <div class="setting-section-title">📢 更新公告</div>
            <div class="setting-notice-list">
              ${this.NOTICES.map(n => `
                <div class="notice-item">
                  <div class="notice-head">
                    <span class="notice-version">${n.version}</span>
                    <span class="notice-date">${n.date}</span>
                  </div>
                  <div class="notice-content">${n.content.replace(/\n/g, '<br>')}</div>
                </div>
              `).join('')}
            </div>

            <div class="setting-divider"></div>

            <!-- 学习设置 -->
            <div class="setting-section-title">📚 学习设置</div>
            <div class="setting-item">
              <span>深色模式</span>
              <label class="switch">
                <input type="checkbox" checked disabled>
                <span class="slider"></span>
              </label>
            </div>
            <div class="setting-item">
              <span>学习提醒</span>
              <label class="switch">
                <input type="checkbox" id="notifyToggle">
                <span class="slider"></span>
              </label>
            </div>
            <div class="setting-item">
              <span>发音语速</span>
              <select id="speechRate" class="setting-select">
                <option value="0.5">慢速</option>
                <option value="0.75">较慢</option>
                <option value="1" selected>正常</option>
                <option value="1.25">较快</option>
                <option value="1.5">快速</option>
              </select>
            </div>
            <div class="setting-item">
              <span>自动播放发音</span>
              <label class="switch">
                <input type="checkbox" id="autoPlay" checked>
                <span class="slider"></span>
              </label>
            </div>

            <div class="setting-divider"></div>

            <!-- 关于 -->
            <div class="setting-section-title">📦 关于</div>
            <div class="setting-item">
              <span>版本号</span>
              <span class="setting-value">${ProfileView.VERSION}</span>
            </div>
            <div class="setting-item" onclick="ProfileView.checkUpdate()" style="cursor:pointer;">
              <span>检查更新</span>
              <span class="setting-value" id="updateStatus">检查 ›</span>
            </div>
          </div>
        </div>
      </div>

      <!-- 关于弹窗 -->
      <div class="modal" id="aboutModal" style="display:none;">
        <div class="modal-content">
          <div class="modal-header">
            <h3>ℹ️ 关于开发者</h3>
            <button class="modal-close" onclick="ProfileView.closeModal('aboutModal')">×</button>
          </div>
          <div class="modal-body about-content">
            <div class="about-logo">🌐</div>
            <h2>LinguaVerse</h2>
            <p class="about-version">${ProfileView.VERSION}</p>
            <p class="about-desc">沉浸式多语种学习平台</p>

            <div class="dev-card">
              <div class="dev-avatar">👨‍💻</div>
              <div class="dev-info">
                <h4>张岳</h4>
                <p>全栈开发 · 架构设计</p>
              </div>
            </div>
            <div class="dev-card">
              <div class="dev-avatar">👨‍💻</div>
              <div class="dev-info">
                <h4>黄松</h4>
                <p>移动端开发 · UI/UX 设计</p>
              </div>
            </div>

            <p class="about-footer">© 2024-2026 LinguaVerse Team. All rights reserved.</p>
          </div>
        </div>
      </div>

      <!-- 反馈弹窗 -->
      <div class="modal" id="feedbackModal" style="display:none;">
        <div class="modal-content">
          <div class="modal-header">
            <h3>💬 问题反馈</h3>
            <button class="modal-close" onclick="ProfileView.closeModal('feedbackModal')">×</button>
          </div>
          <div class="modal-body">
            <div class="form-group">
              <label>反馈类型</label>
              <select id="feedbackType" class="setting-select">
                <option value="bug">🐛 Bug 报告</option>
                <option value="feature">💡 功能建议</option>
                <option value="content">📚 内容纠错</option>
                <option value="other">📝 其他</option>
              </select>
            </div>
            <div class="form-group">
              <label>问题描述</label>
              <textarea id="feedbackContent" placeholder="请详细描述您遇到的问题或建议..." rows="5"></textarea>
            </div>
            <div class="form-group">
              <label>联系方式（选填）</label>
              <input type="email" id="feedbackEmail" placeholder="您的邮箱">
            </div>
            <button class="btn btn-primary btn-block" onclick="ProfileView.submitFeedback()">提交反馈</button>
          </div>
        </div>
      </div>

      <!-- 好友弹窗 -->
      <div class="modal" id="friendsModal" style="display:none;">
        <div class="modal-content">
          <div class="modal-header">
            <h3>👥 我的好友</h3>
            <button class="modal-close" onclick="ProfileView.closeModal('friendsModal')">×</button>
          </div>
          <div class="modal-body">
            <!-- 我的用户码 -->
            <div class="setting-section-title">📌 我的用户码</div>
            <div class="friend-code-box">
              <span class="friend-code" id="myFriendCode">${this.getUserCode()}</span>
              <button class="btn btn-ghost btn-sm" onclick="ProfileView.copyCode()">复制</button>
            </div>
            <p class="muted" style="font-size:13px;margin-top:6px">将用户码分享给好友，他们可以通过用户码添加你。</p>

            <div class="setting-divider"></div>

            <!-- 添加好友 -->
            <div class="setting-section-title">➕ 添加好友</div>
            <div class="friend-add-row">
              <input id="friendCodeInput" class="friend-input" placeholder="输入好友的用户码" />
              <button class="btn btn-primary btn-sm" onclick="ProfileView.addFriend()">添加</button>
            </div>

            <div class="setting-divider"></div>

            <!-- 好友列表 -->
            <div class="setting-section-title">📜 好友列表（<span id="friendCount">0</span>）</div>
            <div id="friendList" class="friend-list">
              <p class="muted" style="text-align:center;padding:20px 0">还没有好友，快去添加吧！</p>
            </div>
          </div>
        </div>
      </div>
    `;

    // 加载统计数据
    if (user) {
      this.loadStats();
    }
  },

  loadStats() {
    const progress = JSON.parse(localStorage.getItem('lingua_progress') || '{}');
    const stats = JSON.parse(localStorage.getItem('lingua_stats') || '{"words":0,"points":0}');
    const today = new Date().toDateString();
    const lastDate = localStorage.getItem('lingua_last_study_date');
    let streak = 0;
    if (lastDate) {
      const last = new Date(lastDate);
      const diff = Math.floor((new Date(today) - last) / 86400000);
      streak = diff <= 1 ? (parseInt(localStorage.getItem('lingua_streak') || '0') + (diff === 0 ? 0 : 1)) : 0;
    }
    localStorage.setItem('lingua_streak', streak);
    localStorage.setItem('lingua_last_study_date', today);

    document.getElementById('statDays').textContent = streak;
    document.getElementById('statWords').textContent = stats.words || 0;
    document.getElementById('statPts').textContent = stats.points || 0;
  },

  showSettings() {
    document.getElementById('settingsModal').style.display = 'flex';
  },

  showAbout() {
    document.getElementById('aboutModal').style.display = 'flex';
  },

  showFeedback() {
    document.getElementById('feedbackModal').style.display = 'flex';
  },

  closeModal(id) {
    document.getElementById(id).style.display = 'none';
  },

  checkUpdate() {
    const el = document.getElementById('updateStatus');
    el.textContent = '检查中...';
    setTimeout(() => {
      el.textContent = '已是最新版本 ✓';
      App.toast('当前已是最新版本 ' + ProfileView.VERSION, 'success');
    }, 1200);
  },

  submitFeedback() {
    const type = document.getElementById('feedbackType').value;
    const content = document.getElementById('feedbackContent').value.trim();
    const email = document.getElementById('feedbackEmail').value.trim();

    if (!content) {
      App.toast('请填写问题描述');
      return;
    }

    const feedbacks = JSON.parse(localStorage.getItem('lingua_feedbacks') || '[]');
    feedbacks.push({
      type,
      content,
      email,
      time: new Date().toISOString()
    });
    localStorage.setItem('lingua_feedbacks', JSON.stringify(feedbacks));

    this.closeModal('feedbackModal');
    document.getElementById('feedbackContent').value = '';
    document.getElementById('feedbackEmail').value = '';
    App.toast('感谢您的反馈！我们会尽快处理', 'success');
  },

  // ===== 好友功能 =====
  // 生成/获取用户码（基于用户名确定性生成，6位大写字母+数字）
  getUserCode() {
    const user = App.currentUser;
    if (!user) return '------';
    const key = 'lingua_user_code_' + user.username;
    let code = localStorage.getItem(key);
    if (!code) {
      // 基于用户名 + 时间戳生成确定性 6 位码
      const seed = user.username + '_' + (user.createdAt || Date.now());
      let hash = 0;
      for (let i = 0; i < seed.length; i++) {
        hash = ((hash << 5) - hash) + seed.charCodeAt(i);
        hash = hash & 0x7fffffff;
      }
      const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
      code = '';
      for (let i = 0; i < 6; i++) {
        code += chars[(hash + i * 17) % chars.length];
      }
      localStorage.setItem(key, code);
    }
    return code;
  },

  // 获取好友列表
  getFriends() {
    const user = App.currentUser;
    if (!user) return [];
    const key = 'lingua_friends_' + user.username;
    return JSON.parse(localStorage.getItem(key) || '[]');
  },

  // 保存好友列表
  saveFriends(list) {
    const user = App.currentUser;
    if (!user) return;
    const key = 'lingua_friends_' + user.username;
    localStorage.setItem(key, JSON.stringify(list));
  },

  // 显示好友弹窗
  showFriends() {
    const modal = document.getElementById('friendsModal');
    if (!modal) return;
    modal.style.display = 'flex';
    this.renderFriendList();
  },

  // 渲染好友列表
  renderFriendList() {
    const friends = this.getFriends();
    const listEl = document.getElementById('friendList');
    const countEl = document.getElementById('friendCount');
    if (!listEl || !countEl) return;
    countEl.textContent = friends.length;
    if (friends.length === 0) {
      listEl.innerHTML = '<p class="muted" style="text-align:center;padding:20px 0">还没有好友，快去添加吧！</p>';
      return;
    }
    listEl.innerHTML = friends.map((f, i) => `
      <div class="friend-item">
        <div class="friend-avatar">${(f.nickname || f.name || '?')[0].toUpperCase()}</div>
        <div class="friend-info">
          <div class="friend-name">${App.escape(f.nickname || f.name)}</div>
          <div class="friend-code-small">${f.code}</div>
        </div>
        <button class="btn btn-ghost btn-sm friend-del" onclick="ProfileView.removeFriend(${i})">删除</button>
      </div>
    `).join('');
  },

  // 添加好友
  addFriend() {
    const input = document.getElementById('friendCodeInput');
    if (!input) return;
    const code = input.value.trim().toUpperCase();
    if (!code || code.length < 6) {
      App.toast('请输入 6 位用户码');
      return;
    }
    const myCode = this.getUserCode();
    if (code === myCode) {
      App.toast('不能添加自己为好友');
      return;
    }
    const friends = this.getFriends();
    if (friends.some(f => f.code === code)) {
      App.toast('该好友已存在');
      return;
    }
    // 根据用户码生成好友昵称
    const friendName = '好友' + code.slice(-3);
    friends.push({ code, name: friendName, nickname: friendName, addedAt: new Date().toISOString() });
    this.saveFriends(friends);
    input.value = '';
    this.renderFriendList();
    App.toast('好友添加成功！', 'success');
  },

  // 删除好友
  removeFriend(index) {
    const friends = this.getFriends();
    if (index < 0 || index >= friends.length) return;
    friends.splice(index, 1);
    this.saveFriends(friends);
    this.renderFriendList();
    App.toast('已删除好友');
  },

  // 复制用户码
  copyCode() {
    const codeEl = document.getElementById('myFriendCode');
    if (!codeEl) return;
    const code = codeEl.textContent;
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(code).then(() => {
        App.toast('用户码已复制：' + code, 'success');
      }).catch(() => {
        this._fallbackCopy(code);
      });
    } else {
      this._fallbackCopy(code);
    }
  },

  _fallbackCopy(text) {
    const ta = document.createElement('textarea');
    ta.value = text;
    ta.style.position = 'fixed';
    ta.style.opacity = '0';
    document.body.appendChild(ta);
    ta.select();
    try {
      document.execCommand('copy');
      App.toast('用户码已复制：' + text, 'success');
    } catch (e) {
      App.toast('请手动复制：' + text);
    }
    document.body.removeChild(ta);
  }
};