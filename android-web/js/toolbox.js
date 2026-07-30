// ===== 工具箱模块 =====
const ToolboxView = {
  // Shizuku 状态（本地存储）
  getShizukuStatus() {
    return localStorage.getItem('tb_shizuku_status') || 'unknown'; // 'granted', 'denied', 'unknown'
  },

  setShizukuStatus(status) {
    localStorage.setItem('tb_shizuku_status', status);
  },

  // 模拟应用数据
  getMockApps() {
    return [
      { name: '微信', pkg: 'com.tencent.mm', version: '8.0.44', size: '256.8 MB', installTime: '2025-06-15', icon: '💬' },
      { name: '支付宝', pkg: 'com.eg.android.AlipayGphone', version: '10.5.36', size: '198.2 MB', installTime: '2025-05-20', icon: '💰' },
      { name: '淘宝', pkg: 'com.taobao.taobao', version: '10.29.20', size: '312.5 MB', installTime: '2025-04-10', icon: '🛒' },
      { name: '高德地图', pkg: 'com.autonavi.minimap', version: '13.08.1', size: '178.6 MB', installTime: '2025-07-01', icon: '🗺️' },
      { name: '哔哩哔哩', pkg: 'tv.danmaku.bili', version: '7.52.0', size: '145.3 MB', installTime: '2025-06-28', icon: '📺' },
      { name: '网易云音乐', pkg: 'com.netease.cloudmusic', version: '9.0.50', size: '167.8 MB', installTime: '2025-03-15', icon: '🎵' },
      { name: '今日头条', pkg: 'com.ss.android.article.news', version: '9.7.5', size: '134.2 MB', installTime: '2025-05-08', icon: '📰' },
      { name: '抖音', pkg: 'com.ss.android.ugc.aweme', version: '28.5.0', size: '287.4 MB', installTime: '2025-04-22', icon: '🎬' },
      { name: '京东', pkg: 'com.jingdong.app.mall', version: '12.7.0', size: '203.1 MB', installTime: '2025-06-01', icon: '📦' },
      { name: '系统设置', pkg: 'com.android.settings', version: '14.0.0', size: '52.3 MB', installTime: '2025-01-01', icon: '⚙️' },
      { name: '文件管理器', pkg: 'com.android.documentsui', version: '14.0.0', size: '28.7 MB', installTime: '2025-01-01', icon: '📁' },
      { name: '相机', pkg: 'com.android.camera', version: '5.2.1', size: '86.4 MB', installTime: '2025-01-01', icon: '📷' },
    ];
  },

  render() {
    const view = document.getElementById('view');
    if (!view) return;
    const status = this.getShizukuStatus();
    const statusText = status === 'granted' ? '已授权' : status === 'denied' ? '未授权' : '未检测';
    const statusClass = status === 'granted' ? 'granted' : status === 'denied' ? 'denied' : 'unknown';

    view.innerHTML = `
      <div class="toolbox-page">
        <div class="section-header">
          <div class="section-title">🧰 工具箱</div>
        </div>

        <!-- Shizuku 授权状态 -->
        <div class="toolbox-status">
          <div class="status-dot ${statusClass}"></div>
          <div class="status-text">Shizuku 授权：${statusText}</div>
          ${status !== 'granted' ? `
            <div class="status-action" onclick="ToolboxView.requestShizuku()">去授权</div>
          ` : `
            <div class="status-action" onclick="ToolboxView.revokeShizuku()">撤销</div>
          `}
        </div>

        ${status !== 'granted' ? `
          <div class="card" style="margin-bottom:16px;font-size:13px;color:var(--text-dim);line-height:1.7">
            ⚠️ 工具箱功能需要 Shizuku 授权才能正常使用。<br>
            请先安装并启动 Shizuku，然后点击下方「去授权」按钮完成授权。
          </div>
        ` : ''}

        <!-- 功能卡片 -->
        <div class="toolbox-grid">
          <div class="toolbox-card card-hover" onclick="App.navigate('/toolbox/apk-extract')">
            <div class="toolbox-icon">📦</div>
            <div class="toolbox-name">APK 提取</div>
            <div class="toolbox-desc">提取已安装应用的 APK 文件</div>
            <div class="toolbox-badge">需 Shizuku</div>
          </div>

          <div class="toolbox-card card-hover" onclick="App.navigate('/toolbox/app-info')">
            <div class="toolbox-icon">📋</div>
            <div class="toolbox-name">应用信息</div>
            <div class="toolbox-desc">查看应用详细信息</div>
            <div class="toolbox-badge">需 Shizuku</div>
          </div>

          <div class="toolbox-card" style="opacity:0.5">
            <div class="toolbox-icon">🧹</div>
            <div class="toolbox-name">缓存清理</div>
            <div class="toolbox-desc">清理应用缓存数据</div>
            <div class="toolbox-badge">即将推出</div>
          </div>

          <div class="toolbox-card" style="opacity:0.5">
            <div class="toolbox-icon">🔒</div>
            <div class="toolbox-name">应用锁</div>
            <div class="toolbox-desc">为应用添加密码锁</div>
            <div class="toolbox-badge">即将推出</div>
          </div>

          <div class="toolbox-card" style="opacity:0.5">
            <div class="toolbox-icon">📊</div>
            <div class="toolbox-name">流量监控</div>
            <div class="toolbox-desc">实时监控应用流量使用</div>
            <div class="toolbox-badge">即将推出</div>
          </div>

          <div class="toolbox-card" style="opacity:0.5">
            <div class="toolbox-icon">🔔</div>
            <div class="toolbox-name">通知管理</div>
            <div class="toolbox-desc">批量管理应用通知</div>
            <div class="toolbox-badge">即将推出</div>
          </div>
        </div>
      </div>
    `;
  },

  requestShizuku() {
    // 模拟 Shizuku 授权流程
    App.toast('正在请求 Shizuku 授权...');
    setTimeout(() => {
      this.setShizukuStatus('granted');
      this.render();
      App.toast('Shizuku 授权成功！', 'success');
    }, 1500);
  },

  revokeShizuku() {
    this.setShizukuStatus('denied');
    this.render();
    App.toast('已撤销 Shizuku 授权');
  },

  // ===== APK 提取子页面 =====
  renderApkExtract() {
    const view = document.getElementById('view');
    if (!view) return;
    const apps = this.getMockApps();

    view.innerHTML = `
      <div class="sub-page">
        <div class="sub-page-header">
          <div class="back-btn" onclick="App.navigate('/toolbox')">←</div>
          <div class="sub-page-title">APK 提取</div>
        </div>
        <p class="muted" style="font-size:13px;margin-bottom:16px">点击应用可提取 APK 文件到本地存储（演示数据）</p>
        <div class="app-list">
          ${apps.map((app, i) => `
            <div class="app-item" onclick="ToolboxView.extractApk(${i})">
              <div class="app-icon-box">${app.icon}</div>
              <div class="app-info">
                <div class="app-name">${app.name}</div>
                <div class="app-pkg">${app.pkg}</div>
              </div>
              <div class="app-size">${app.size}</div>
              <div class="app-action">提取</div>
            </div>
          `).join('')}
        </div>
      </div>
    `;
  },

  extractApk(index) {
    const apps = this.getMockApps();
    const app = apps[index];
    if (!app) return;
    App.toast('正在提取 ' + app.name + ' 的 APK...');
    setTimeout(() => {
      App.toast(app.name + ' APK 已保存（演示模式）', 'success');
    }, 1200);
  },

  // ===== 应用信息子页面 =====
  renderAppInfo() {
    const view = document.getElementById('view');
    if (!view) return;
    const apps = this.getMockApps();

    view.innerHTML = `
      <div class="sub-page">
        <div class="sub-page-header">
          <div class="back-btn" onclick="App.navigate('/toolbox')">←</div>
          <div class="sub-page-title">应用信息</div>
        </div>
        <div class="app-list">
          ${apps.map((app, i) => `
            <div class="app-item" onclick="ToolboxView.showAppDetail(${i})">
              <div class="app-icon-box">${app.icon}</div>
              <div class="app-info">
                <div class="app-name">${app.name}</div>
                <div class="app-pkg">${app.pkg}</div>
              </div>
              <div class="app-size">${app.size}</div>
            </div>
          `).join('')}
        </div>
      </div>
    `;
  },

  showAppDetail(index) {
    const apps = this.getMockApps();
    const app = apps[index];
    if (!app) return;
    const view = document.getElementById('view');
    if (!view) return;

    view.innerHTML = `
      <div class="sub-page">
        <div class="sub-page-header">
          <div class="back-btn" onclick="ToolboxView.renderAppInfo()">←</div>
          <div class="sub-page-title">${app.name}</div>
        </div>
        <div style="text-align:center;margin-bottom:20px">
          <div style="font-size:56px;margin-bottom:8px">${app.icon}</div>
          <div style="font-size:18px;font-weight:700">${app.name}</div>
          <div class="muted" style="font-size:13px">${app.pkg}</div>
        </div>
        <div class="app-detail">
          <div class="app-detail-row">
            <span class="app-detail-label">包名</span>
            <span class="app-detail-value">${app.pkg}</span>
          </div>
          <div class="app-detail-row">
            <span class="app-detail-label">版本</span>
            <span class="app-detail-value">${app.version}</span>
          </div>
          <div class="app-detail-row">
            <span class="app-detail-label">大小</span>
            <span class="app-detail-value">${app.size}</span>
          </div>
          <div class="app-detail-row">
            <span class="app-detail-label">安装时间</span>
            <span class="app-detail-value">${app.installTime}</span>
          </div>
          <div class="app-detail-row">
            <span class="app-detail-label">目标 SDK</span>
            <span class="app-detail-value">API 34 (Android 14)</span>
          </div>
          <div class="app-detail-row">
            <span class="app-detail-label">最低 SDK</span>
            <span class="app-detail-value">API 21 (Android 5.0)</span>
          </div>
          <div class="app-detail-row">
            <span class="app-detail-label">权限数</span>
            <span class="app-detail-value">${Math.floor(Math.random() * 20 + 5)} 个</span>
          </div>
          <div class="app-detail-row">
            <span class="app-detail-label">数据来源</span>
            <span class="app-detail-value">本地模拟</span>
          </div>
        </div>
        <button class="btn btn-primary btn-block" style="margin-top:16px" onclick="ToolboxView.extractApk(${index});">
          📦 提取 APK
        </button>
      </div>
    `;
  },
};
