// ===== 硬件检测模块 =====
const HardwareView = {
  data: {},

  async render() {
    const view = document.getElementById('view');
    if (!view) return;

    view.innerHTML = `<div class="loader"><div class="spinner"></div>正在检测设备信息...</div>`;

    await this.collectInfo();

    const d = this.data;
    view.innerHTML = `
      <div class="hw-page">
        <div class="hw-header">
          <h1>📱 设备硬件检测</h1>
          <p class="muted">实时获取您的设备硬件信息</p>
        </div>

        <!-- 概览卡片 -->
        <div class="hw-summary">
          <div class="hw-summary-card">
            <div class="hw-summary-icon">📐</div>
            <div class="hw-summary-value">${d.screen.resolution}</div>
            <div class="hw-summary-label">分辨率</div>
          </div>
          <div class="hw-summary-card">
            <div class="hw-summary-icon">🖥️</div>
            <div class="hw-summary-value">${d.screen.size}"</div>
            <div class="hw-summary-label">屏幕尺寸</div>
          </div>
          <div class="hw-summary-card">
            <div class="hw-summary-icon">🔋</div>
            <div class="hw-summary-value">${d.battery.level}%</div>
            <div class="hw-summary-label">电池电量</div>
          </div>
        </div>

        <!-- CPU 信息 -->
        <div class="hw-card">
          <div class="hw-card-header">
            <div class="hw-card-icon">⚡</div>
            <div class="hw-card-title">CPU 信息</div>
          </div>
          <div class="hw-card-body">
            <div class="hw-row">
              <span class="hw-row-label">处理器架构</span>
              <span class="hw-row-value">${d.cpu.architecture}</span>
            </div>
            <div class="hw-row">
              <span class="hw-row-label">逻辑核心数</span>
              <span class="hw-row-value">${d.cpu.cores}</span>
            </div>
            <div class="hw-row">
              <span class="hw-row-label">设备内存</span>
              <span class="hw-row-value">${d.cpu.memory}</span>
            </div>
          </div>
        </div>

        <!-- 屏幕参数 -->
        <div class="hw-card">
          <div class="hw-card-header">
            <div class="hw-card-icon">🖥️</div>
            <div class="hw-card-title">屏幕参数</div>
          </div>
          <div class="hw-card-body">
            <div class="hw-row">
              <span class="hw-row-label">逻辑分辨率</span>
              <span class="hw-row-value">${d.screen.logical}</span>
            </div>
            <div class="hw-row">
              <span class="hw-row-label">物理分辨率</span>
              <span class="hw-row-value">${d.screen.resolution}</span>
            </div>
            <div class="hw-row">
              <span class="hw-row-label">像素密度比</span>
              <span class="hw-row-value">${d.screen.pixelRatio}x</span>
            </div>
            <div class="hw-row">
              <span class="hw-row-label">色深</span>
              <span class="hw-row-value">${d.screen.colorDepth} bit</span>
            </div>
            <div class="hw-row">
              <span class="hw-row-label">屏幕方向</span>
              <span class="hw-row-value">${d.screen.orientation}</span>
            </div>
          </div>
        </div>

        <!-- 存储信息 -->
        <div class="hw-card">
          <div class="hw-card-header">
            <div class="hw-card-icon">💾</div>
            <div class="hw-card-title">存储信息</div>
          </div>
          <div class="hw-card-body">
            <div class="hw-row">
              <span class="hw-row-label">可用空间</span>
              <span class="hw-row-value">${d.storage.quota}</span>
            </div>
            <div class="hw-row">
              <span class="hw-row-label">已使用</span>
              <span class="hw-row-value">${d.storage.usage}</span>
            </div>
            <div class="hw-row">
              <span class="hw-row-label">使用率</span>
              <span class="hw-row-value">${d.storage.percent}%</span>
            </div>
          </div>
        </div>

        <!-- 电池信息 -->
        <div class="hw-card">
          <div class="hw-card-header">
            <div class="hw-card-icon">🔋</div>
            <div class="hw-card-title">电池健康</div>
          </div>
          <div class="hw-card-body">
            <div class="hw-row">
              <span class="hw-row-label">电量</span>
              <span class="hw-row-value">${d.battery.level}%</span>
            </div>
            <div>
              <div class="battery-bar">
                <div class="battery-fill ${d.battery.level > 50 ? 'high' : d.battery.level > 20 ? 'mid' : 'low'}" 
                     style="width:${d.battery.level}%"></div>
              </div>
            </div>
            <div class="hw-row">
              <span class="hw-row-label">充电状态</span>
              <span class="hw-row-value">${d.battery.charging ? '⚡ 充电中' : '🔌 未充电'}</span>
            </div>
            <div class="hw-row">
              <span class="hw-row-label">充电时间</span>
              <span class="hw-row-value">${d.battery.chargeTime}</span>
            </div>
            <div class="hw-row">
              <span class="hw-row-label">放电时间</span>
              <span class="hw-row-value">${d.battery.dischargeTime}</span>
            </div>
          </div>
        </div>

        <!-- 传感器 -->
        <div class="hw-card">
          <div class="hw-card-header">
            <div class="hw-card-icon">📡</div>
            <div class="hw-card-title">传感器</div>
          </div>
          <div class="hw-card-body">
            ${d.sensors.map(s => `
              <div class="hw-row">
                <span class="hw-row-label">${s.name}</span>
                <span class="hw-row-value">${s.supported ? '✅ 支持' : '❌ 不支持'}</span>
              </div>
            `).join('')}
          </div>
        </div>

        <!-- 系统信息 -->
        <div class="hw-card">
          <div class="hw-card-header">
            <div class="hw-card-icon">🔧</div>
            <div class="hw-card-title">系统信息</div>
          </div>
          <div class="hw-card-body">
            <div class="hw-row">
              <span class="hw-row-label">平台</span>
              <span class="hw-row-value">${d.system.platform}</span>
            </div>
            <div class="hw-row">
              <span class="hw-row-label">系统</span>
              <span class="hw-row-value">${d.system.os}</span>
            </div>
            <div class="hw-row">
              <span class="hw-row-label">浏览器内核</span>
              <span class="hw-row-value">${d.system.engine}</span>
            </div>
            <div class="hw-row">
              <span class="hw-row-label">语言</span>
              <span class="hw-row-value">${d.system.language}</span>
            </div>
            <div class="hw-row">
              <span class="hw-row-label">触摸支持</span>
              <span class="hw-row-value">${d.system.touch ? '✅ 是' : '❌ 否'}</span>
            </div>
          </div>
        </div>

        <!-- 导出按钮 -->
        <button class="btn btn-primary btn-block hw-export-btn" onclick="HardwareView.exportReport()">
          📄 导出硬件报告 (TXT)
        </button>
      </div>
    `;
  },

  async collectInfo() {
    const ua = navigator.userAgent;

    // CPU
    this.data.cpu = {
      architecture: this._detectArch(ua),
      cores: navigator.hardwareConcurrency || '未知',
      memory: navigator.deviceMemory ? navigator.deviceMemory + ' GB' : '未知',
    };

    // 屏幕
    const pw = screen.width * (window.devicePixelRatio || 1);
    const ph = screen.height * (window.devicePixelRatio || 1);
    const diagInch = Math.sqrt(screen.width ** 2 + screen.height ** 2) / (window.devicePixelRatio || 1) / 160;
    this.data.screen = {
      logical: screen.width + ' x ' + screen.height,
      resolution: pw + ' x ' + ph,
      pixelRatio: (window.devicePixelRatio || 1).toFixed(2),
      colorDepth: screen.colorDepth,
      orientation: this._getOrientation(),
      size: diagInch.toFixed(1),
    };

    // 存储
    try {
      if (navigator.storage && navigator.storage.estimate) {
        const est = await navigator.storage.estimate();
        const quotaGB = (est.quota / (1024 ** 3)).toFixed(2);
        const usageMB = (est.usage / (1024 ** 2)).toFixed(2);
        const percent = est.quota > 0 ? ((est.usage / est.quota) * 100).toFixed(2) : '0';
        this.data.storage = { quota: quotaGB + ' GB', usage: usageMB + ' MB', percent };
      } else {
        this.data.storage = { quota: '未知', usage: '未知', percent: '0' };
      }
    } catch (_) {
      this.data.storage = { quota: '未知', usage: '未知', percent: '0' };
    }

    // 电池
    try {
      if (navigator.getBattery) {
        const bat = await navigator.getBattery();
        const fmtTime = (s) => {
          if (!isFinite(s) || s <= 0) return '未知';
          const h = Math.floor(s / 3600);
          const m = Math.floor((s % 3600) / 60);
          return (h > 0 ? h + '时' : '') + m + '分';
        };
        this.data.battery = {
          level: Math.round(bat.level * 100),
          charging: bat.charging,
          chargeTime: fmtTime(bat.chargingTime),
          dischargeTime: fmtTime(bat.dischargingTime),
        };
      } else {
        this.data.battery = { level: '未知', charging: false, chargeTime: '未知', dischargeTime: '未知' };
      }
    } catch (_) {
      this.data.battery = { level: '未知', charging: false, chargeTime: '未知', dischargeTime: '未知' };
    }

    // 传感器
    this.data.sensors = [
      { name: '设备方向（陀螺仪）', supported: 'DeviceOrientationEvent' in window },
      { name: '设备运动（加速度计）', supported: 'DeviceMotionEvent' in window },
      { name: '环境光传感器', supported: 'AmbientLightSensor' in window },
      { name: '加速度传感器', supported: 'Accelerometer' in window },
      { name: '陀螺仪传感器', supported: 'Gyroscope' in window },
      { name: '磁力计', supported: 'Magnetometer' in window },
      { name: '地理位置', supported: 'geolocation' in navigator },
      { name: 'NFC', supported: 'NDEFReader' in window },
      { name: '蓝牙', supported: 'bluetooth' in navigator },
    ];

    // 系统
    this.data.system = {
      platform: navigator.platform || '未知',
      os: this._detectOS(ua),
      engine: this._detectEngine(ua),
      language: navigator.language || '未知',
      touch: ('ontouchstart' in window) || (navigator.maxTouchPoints > 0),
    };
  },

  _detectArch(ua) {
    if (/arm64|aarch64/i.test(ua)) return 'ARM64';
    if (/armv7|arm/i.test(ua)) return 'ARM';
    if (/x86_64|x64|amd64/i.test(ua)) return 'x86_64';
    if (/x86|i686/i.test(ua)) return 'x86';
    return '未知';
  },

  _detectOS(ua) {
    if (/Android/i.test(ua)) {
      const m = ua.match(/Android\s([\d.]+)/);
      return 'Android ' + (m ? m[1] : '');
    }
    if (/iPhone|iPad|iPod/i.test(ua)) {
      const m = ua.match(/OS\s([\d_]+)/);
      return 'iOS ' + (m ? m[1].replace(/_/g, '.') : '');
    }
    if (/Windows/i.test(ua)) return 'Windows';
    if (/Macintosh|Mac OS/i.test(ua)) return 'macOS';
    if (/Linux/i.test(ua)) return 'Linux';
    return '未知';
  },

  _detectEngine(ua) {
    if (/Edg\//i.test(ua)) return 'Edge (Chromium)';
    if (/Chrome\//i.test(ua)) return 'Chromium';
    if (/Safari\//i.test(ua) && /Version\//i.test(ua)) return 'WebKit';
    if (/Firefox\//i.test(ua)) return 'Gecko';
    return '未知';
  },

  _getOrientation() {
    if (screen.orientation && screen.orientation.type) {
      return screen.orientation.type.includes('portrait') ? '竖屏' : '横屏';
    }
    return window.innerWidth > window.innerHeight ? '横屏' : '竖屏';
  },

  exportReport() {
    const d = this.data;
    const lines = [
      '═══════════════════════════════════════',
      '        全能工具箱 - 硬件检测报告',
      '═══════════════════════════════════════',
      '生成时间：' + new Date().toLocaleString('zh-CN'),
      '',
      '【CPU 信息】',
      '  架构：' + d.cpu.architecture,
      '  核心数：' + d.cpu.cores,
      '  设备内存：' + d.cpu.memory,
      '',
      '【屏幕参数】',
      '  逻辑分辨率：' + d.screen.logical,
      '  物理分辨率：' + d.screen.resolution,
      '  像素密度比：' + d.screen.pixelRatio + 'x',
      '  色深：' + d.screen.colorDepth + ' bit',
      '  屏幕方向：' + d.screen.orientation,
      '  估算尺寸：' + d.screen.size + ' 英寸',
      '',
      '【存储信息】',
      '  可用空间：' + d.storage.quota,
      '  已使用：' + d.storage.usage,
      '  使用率：' + d.storage.percent + '%',
      '',
      '【电池信息】',
      '  电量：' + d.battery.level + '%',
      '  充电状态：' + (d.battery.charging ? '充电中' : '未充电'),
      '  充满时间：' + d.battery.chargeTime,
      '  剩余时间：' + d.battery.dischargeTime,
      '',
      '【传感器支持】',
      ...d.sensors.map(s => '  ' + s.name + '：' + (s.supported ? '支持' : '不支持')),
      '',
      '【系统信息】',
      '  平台：' + d.system.platform,
      '  操作系统：' + d.system.os,
      '  浏览器内核：' + d.system.engine,
      '  语言：' + d.system.language,
      '  触摸支持：' + (d.system.touch ? '是' : '否'),
      '',
      '═══════════════════════════════════════',
      '  全能工具箱 v1.0.6',
      '═══════════════════════════════════════',
    ];

    const blob = new Blob([lines.join('\n')], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = '硬件报告_' + new Date().toISOString().slice(0, 10) + '.txt';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    App.toast('报告已导出', 'success');
  },
};
