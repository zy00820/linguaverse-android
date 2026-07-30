// ===== 我的页面 =====
const ProfileView = {
  VERSION: 'v1.0.6',

  render() {
    const view = document.getElementById('view');
    if (!view) return;
    const user = App.currentUser;
    const initial = user ? (user.nickname || user.username || '?')[0].toUpperCase() : '?';
    const shizukuStatus = localStorage.getItem('tb_shizuku_status') || '未检测';
    const shizukuText = shizukuStatus === 'granted' ? '✅ 已授权' : shizukuStatus === 'denied' ? '❌ 未授权' : '⚠️ 未检测';
    const darkMode = document.body.classList.contains('dark');

    view.innerHTML = `
      <div class="profile-page">
        <!-- 用户信息卡片 -->
        <div class="profile-card">
          <div class="profile-avatar">${initial}</div>
          <div class="profile-info">
            <h2>${App.escape(user?.nickname || user?.username || '未登录')}</h2>
            <p>${App.escape(user?.username || '')}</p>
          </div>
          ${!user ? `<button class="btn btn-primary btn-sm" onclick="Views.auth('login')">登录</button>` : ''}
        </div>

        <!-- 功能列表 -->
        <div class="menu-list">
          <!-- 设置组 -->
          <div class="menu-group">
            <div class="menu-item">
              <span class="menu-icon">🌙</span>
              <span class="menu-text">深色模式</span>
              <label class="switch">
                <input type="checkbox" id="darkModeToggle" ${darkMode ? 'checked' : ''} onchange="ProfileView.toggleDarkMode(this.checked)">
                <span class="slider"></span>
              </label>
            </div>
            <div class="menu-item">
              <span class="menu-icon">🔔</span>
              <span class="menu-text">通知设置</span>
              <label class="switch">
                <input type="checkbox" id="notifyToggle" ${ProfileView.getSetting('notify', false) ? 'checked' : ''} onchange="ProfileView.setSetting('notify', this.checked)">
                <span class="slider"></span>
              </label>
            </div>
            <div class="menu-item">
              <span class="menu-icon">🚫</span>
              <span class="menu-text">自动更新屏蔽</span>
              <label class="switch">
                <input type="checkbox" id="blockUpdateToggle" ${ProfileView.getSetting('blockUpdate', false) ? 'checked' : ''} onchange="ProfileView.setSetting('blockUpdate', this.checked)">
                <span class="slider"></span>
              </label>
            </div>
          </div>

          <!-- 数据组 -->
          <div class="menu-group">
            <div class="menu-item" onclick="ProfileView.exportData()">
              <span class="menu-icon">📤</span>
              <span class="menu-text">导出数据</span>
              <span class="menu-arrow">›</span>
            </div>
            <div class="menu-item" onclick="ProfileView.importData()">
              <span class="menu-icon">📥</span>
              <span class="menu-text">导入数据</span>
              <span class="menu-arrow">›</span>
            </div>
          </div>

          <!-- 信息组 -->
          <div class="menu-group">
            <div class="menu-item" onclick="ProfileView.showShizukuStatus()">
              <span class="menu-icon">🔐</span>
              <span class="menu-text">Shizuku 权限</span>
              <span class="menu-value">${shizukuText}</span>
            </div>
            <div class="menu-item" onclick="ProfileView.showAbout()">
              <span class="menu-icon">ℹ️</span>
              <span class="menu-text">关于软件</span>
              <span class="menu-value">${ProfileView.VERSION}</span>
            </div>
            <div class="menu-item" onclick="ProfileView.showNotices()">
              <span class="menu-icon">📢</span>
              <span class="menu-text">更新日志</span>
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

      <!-- 关于弹窗 -->
      <div class="modal" id="aboutModal" style="display:none">
        <div class="modal-content">
          <div class="modal-header">
            <h3>ℹ️ 关于软件</h3>
            <button class="modal-close" onclick="ProfileView.closeModal('aboutModal')">×</button>
          </div>
          <div class="modal-body">
            <div class="about-section">
              <div class="about-icon">🧰</div>
              <div class="about-name">全能工具箱</div>
              <div class="about-ver">${ProfileView.VERSION}</div>
              <div class="about-desc">
                一款纯离线的 Android 实用工具集。<br>
                集成硬件检测、APK 提取、固件查询等功能。<br>
                无需联网，保护您的隐私安全。
              </div>
              <div class="about-divider"></div>
              <div style="font-size:13px;color:var(--text-dim);line-height:1.8;text-align:left">
                <div>✅ 纯本地离线运行</div>
                <div>✅ 无广告、无弹窗</div>
                <div>✅ 无后台上传</div>
                <div>✅ 最小权限原则</div>
                <div>✅ Material3 简约设计</div>
                <div>✅ 适配手机和平板</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- Shizuku 弹窗 -->
      <div class="modal" id="shizukuModal" style="display:none">
        <div class="modal-content">
          <div class="modal-header">
            <h3>🔐 Shizuku 权限</h3>
            <button class="modal-close" onclick="ProfileView.closeModal('shizukuModal')">×</button>
          </div>
          <div class="modal-body">
            <div style="text-align:center;margin-bottom:20px">
              <div style="font-size:48px;margin-bottom:12px">${shizukuStatus === 'granted' ? '✅' : '⚠️'}</div>
              <div style="font-size:16px;font-weight:700;margin-bottom:4px">
                状态：${shizukuText}
              </div>
            </div>
            <div style="font-size:13px;color:var(--text-dim);line-height:1.8;margin-bottom:16px">
              Shizuku 是一个通过 ADB 授权的高级权限工具。<br>
              工具箱中的 APK 提取、应用信息等功能需要 Shizuku 授权才能使用。<br><br>
              <strong>使用方法：</strong><br>
              1. 安装 Shizuku 应用<br>
              2. 通过无线调试或电脑 ADB 激活 Shizuku<br>
              3. 在本应用中完成授权
            </div>
            <div style="display:flex;gap:10px">
              <button class="btn btn-ghost" style="flex:1" onclick="ProfileView.closeModal('shizukuModal')">关闭</button>
              <button class="btn btn-primary" style="flex:1" onclick="ProfileView.closeModal('shizukuModal');App.navigate('/toolbox');">前往工具箱</button>
            </div>
          </div>
        </div>
      </div>

      <!-- 更新日志弹窗 -->
      <div class="modal" id="noticesModal" style="display:none">
        <div class="modal-content">
          <div class="modal-header">
            <h3>📢 更新日志</h3>
            <button class="modal-close" onclick="ProfileView.closeModal('noticesModal')">×</button>
          </div>
          <div class="modal-body">
            <div class="notice-list">
              <div class="notice-item">
                <div class="notice-head">
                  <span class="notice-version">v1.0.6</span>
                  <span class="notice-date">2025-07-30</span>
                </div>
                <div class="notice-content">1. 全新改版为「全能工具箱」<br>2. 新增设备硬件检测功能<br>3. 新增工具箱（APK提取、应用信息）<br>4. 新增固件查询功能<br>5. 支持深色模式切换<br>6. 支持本地数据导入导出</div>
              </div>
              <div class="notice-item">
                <div class="notice-head">
                  <span class="notice-version">v1.1.3</span>
                  <span class="notice-date">2025-07-29</span>
                </div>
                <div class="notice-content">前版本 LinguaVerse 学习平台<br>最终版本</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- 导入弹窗 -->
      <div class="modal" id="importModal" style="display:none">
        <div class="modal-content">
          <div class="modal-header">
            <h3>📥 导入数据</h3>
            <button class="modal-close" onclick="ProfileView.closeModal('importModal')">×</button>
          </div>
          <div class="modal-body">
            <p style="font-size:14px;margin-bottom:12px">选择之前导出的 JSON 文件进行数据恢复：</p>
            <div class="form-group">
              <input type="file" id="importFileInput" accept=".json" />
            </div>
            <button class="btn btn-primary btn-block" onclick="ProfileView.doImport()">确认导入</button>
            <p class="muted" style="font-size:12px;margin-top:8px">⚠️ 导入将覆盖当前数据</p>
          </div>
        </div>
      </div>
    `;
  },

  // 深色模式
  toggleDarkMode(enabled) {
    if (enabled) {
      document.body.classList.add('dark');
    } else {
      document.body.classList.remove('dark');
    }
    localStorage.setItem('tb_dark_mode', enabled ? '1' : '0');
  },

  // 设置存取
  getSetting(key, defaultVal) {
    const settings = API.settings.get();
    return settings[key] !== undefined ? settings[key] : defaultVal;
  },

  setSetting(key, value) {
    const settings = API.settings.get();
    settings[key] = value;
    API.settings.set(settings);
  },

  // 导出数据
  exportData() {
    const data = API.exportAll();
    const json = JSON.stringify(data, null, 2);
    const blob = new Blob([json], { type: 'application/json;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = '全能工具箱_数据备份_' + new Date().toISOString().slice(0, 10) + '.json';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    App.toast('数据已导出', 'success');
  },

  // 导入数据
  importData() {
    document.getElementById('importModal').style.display = 'flex';
  },

  doImport() {
    const input = document.getElementById('importFileInput');
    if (!input || !input.files || !input.files[0]) {
      App.toast('请选择文件');
      return;
    }
    const reader = new FileReader();
    reader.onload = (e) => {
      try {
        const data = JSON.parse(e.target.result);
        API.importAll(data);
        this.closeModal('importModal');
        App.toast('数据导入成功，即将刷新', 'success');
        setTimeout(() => location.reload(), 1000);
      } catch (err) {
        App.toast('文件格式错误');
      }
    };
    reader.readAsText(input.files[0]);
  },

  // Shizuku 状态
  showShizukuStatus() {
    document.getElementById('shizukuModal').style.display = 'flex';
  },

  // 关于
  showAbout() {
    document.getElementById('aboutModal').style.display = 'flex';
  },

  // 更新日志
  showNotices() {
    document.getElementById('noticesModal').style.display = 'flex';
  },

  closeModal(id) {
    const el = document.getElementById(id);
    if (el) el.style.display = 'none';
  },
};
