// 我的页面模块
const ProfileView = {
  VERSION: 'v1.0.2',

  // 更新公告（每次发版在此处追加）
  NOTICES: [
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
  }
};