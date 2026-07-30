// ===== 固件查询模块 =====
const FirmwareView = {
  currentBrand: 'all',
  searchQuery: '',

  // 本地预置固件数据
  firmwareDB: [
    // 小米
    { brand: '小米', device: '小米 14', model: '23127PN0CC', android: '14', rom: 'HyperOS 1.0.5', build: 'UKQ1.231003.002', date: '2025-06-15', size: '5.2 GB', region: 'CN' },
    { brand: '小米', device: '小米 14 Pro', model: '23116PN5BC', android: '14', rom: 'HyperOS 1.0.5', build: 'UKQ1.231003.002', date: '2025-06-15', size: '5.4 GB', region: 'CN' },
    { brand: '小米', device: '小米 13', model: '2211133C', android: '14', rom: 'HyperOS 1.0.3', build: 'UKQ1.230917.001', date: '2025-05-20', size: '4.8 GB', region: 'CN' },
    { brand: '小米', device: 'Redmi K70', model: '23117RA68G', android: '14', rom: 'HyperOS 1.0.4', build: 'UKQ1.230804.001', date: '2025-06-01', size: '5.0 GB', region: 'CN' },
    { brand: '小米', device: 'Redmi Note 13 Pro', model: '2312DRA50C', android: '14', rom: 'HyperOS 1.0.2', build: 'UP1A.231005.007', date: '2025-04-18', size: '4.6 GB', region: 'CN' },
    // 三星
    { brand: '三星', device: 'Galaxy S24 Ultra', model: 'SM-S928B', android: '14', rom: 'One UI 6.1', build: 'UP1A.231005.007', date: '2025-06-20', size: '6.1 GB', region: 'Global' },
    { brand: '三星', device: 'Galaxy S24', model: 'SM-S921B', android: '14', rom: 'One UI 6.1', build: 'UP1A.231005.007', date: '2025-06-20', size: '5.8 GB', region: 'Global' },
    { brand: '三星', device: 'Galaxy Z Fold5', model: 'SM-F946B', android: '14', rom: 'One UI 6.1.1', build: 'UP1A.231005.007', date: '2025-05-28', size: '6.3 GB', region: 'Global' },
    { brand: '三星', device: 'Galaxy A55', model: 'SM-A556B', android: '14', rom: 'One UI 6.1', build: 'UP1A.231005.007', date: '2025-04-10', size: '5.2 GB', region: 'Global' },
    // 华为
    { brand: '华为', device: 'Mate 60 Pro', model: 'ALN-AL80', android: '12', rom: 'HarmonyOS 4.0', build: 'HUAWEI ALN-AL80', date: '2025-06-10', size: '5.5 GB', region: 'CN' },
    { brand: '华为', device: 'Pura 70 Ultra', model: 'ADY-AL00', android: '12', rom: 'HarmonyOS 4.2', build: 'HUAWEI ADY-AL00', date: '2025-07-01', size: '5.8 GB', region: 'CN' },
    { brand: '华为', device: 'nova 12 Pro', model: 'FOA-AL00', android: '12', rom: 'HarmonyOS 4.0', build: 'HUAWEI FOA-AL00', date: '2025-05-15', size: '4.9 GB', region: 'CN' },
    { brand: '华为', device: 'Mate X5', model: 'ALT-AL10', android: '12', rom: 'HarmonyOS 4.0', build: 'HUAWEI ALT-AL10', date: '2025-06-05', size: '5.6 GB', region: 'CN' },
    // OPPO
    { brand: 'OPPO', device: 'Find X7 Ultra', model: 'PHY110', android: '14', rom: 'ColorOS 14.0', build: 'UKQ1.230924.001', date: '2025-05-25', size: '5.1 GB', region: 'CN' },
    { brand: 'OPPO', device: 'Find X7', model: 'PHZ110', android: '14', rom: 'ColorOS 14.0', build: 'UKQ1.230924.001', date: '2025-05-25', size: '4.9 GB', region: 'CN' },
    { brand: 'OPPO', device: 'Reno 11 Pro', model: 'PHJ110', android: '14', rom: 'ColorOS 14.0', build: 'UKQ1.230924.001', date: '2025-04-20', size: '4.7 GB', region: 'CN' },
    { brand: 'OPPO', device: '一加 12', model: 'JAD-AL00', android: '14', rom: 'ColorOS 14.0', build: 'UKQ1.230924.001', date: '2025-06-08', size: '5.0 GB', region: 'CN' },
    // vivo
    { brand: 'vivo', device: 'X100 Pro', model: 'V2324A', android: '14', rom: 'OriginOS 4', build: 'UP1A.231005.007', date: '2025-05-10', size: '5.3 GB', region: 'CN' },
    { brand: 'vivo', device: 'X100 Ultra', model: 'V2426A', android: '14', rom: 'OriginOS 4', build: 'UP1A.231005.007', date: '2025-06-25', size: '5.5 GB', region: 'CN' },
    { brand: 'vivo', device: 'iQOO 12', model: 'V2338A', android: '14', rom: 'OriginOS 4', build: 'UP1A.231005.007', date: '2025-04-15', size: '5.1 GB', region: 'CN' },
    { brand: 'vivo', device: 'S18 Pro', model: 'V2326A', android: '14', rom: 'OriginOS 4', build: 'UP1A.231005.007', date: '2025-03-20', size: '4.6 GB', region: 'CN' },
    // 一加
    { brand: '一加', device: '一加 12', model: 'JAD-AL00', android: '14', rom: 'ColorOS 14.0', build: 'UKQ1.230924.001', date: '2025-06-08', size: '5.0 GB', region: 'CN' },
    { brand: '一加', device: 'Ace 3', model: 'PJX110', android: '14', rom: 'ColorOS 14.0', build: 'UKQ1.230924.001', date: '2025-05-05', size: '4.8 GB', region: 'CN' },
    { brand: '一加', device: 'Ace 3 Pro', model: 'PJD110', android: '14', rom: 'ColorOS 14.0', build: 'UKQ1.230924.001', date: '2025-07-10', size: '5.0 GB', region: 'CN' },
  ],

  // 品牌列表
  brands: ['all', '小米', '三星', '华为', 'OPPO', 'vivo', '一加'],

  render() {
    const view = document.getElementById('view');
    if (!view) return;

    const filtered = this.getFiltered();

    view.innerHTML = `
      <div class="fw-page">
        <div class="section-header">
          <div class="section-title">🔍 固件查询</div>
          <div class="section-sub">${filtered.length} 个结果</div>
        </div>

        <!-- 搜索栏 -->
        <div class="fw-search-bar">
          <span class="fw-search-icon">🔍</span>
          <input type="text" id="fwSearchInput" placeholder="搜索机型名称或型号..."
                 value="${App.escape(this.searchQuery)}"
                 oninput="FirmwareView.onSearch(this.value)" />
        </div>

        <!-- 品牌标签 -->
        <div class="fw-tags">
          ${this.brands.map(b => `
            <div class="fw-tag ${this.currentBrand === b ? 'active' : ''}"
                 onclick="FirmwareView.filterBrand('${b}')">
              ${b === 'all' ? '全部' : b}
            </div>
          `).join('')}
        </div>

        <!-- 固件列表 -->
        <div class="fw-list">
          ${filtered.length > 0 ? filtered.map(f => `
            <div class="fw-item">
              <div class="fw-item-head">
                <div class="fw-device-name">${f.device}</div>
                <div class="fw-brand-tag">${f.brand}</div>
              </div>
              <div class="fw-meta">
                <div class="fw-meta-item">📱 ${f.model}</div>
                <div class="fw-meta-item">🤖 ${f.rom}</div>
                <div class="fw-meta-item">📦 Android ${f.android}</div>
                <div class="fw-meta-item">📅 ${f.date}</div>
                <div class="fw-meta-item">💾 ${f.size}</div>
              </div>
            </div>
          `).join('') : `
            <div class="empty">
              <div class="emoji">🔍</div>
              <p>未找到匹配的机型</p>
            </div>
          `}
        </div>
      </div>
    `;
  },

  getFiltered() {
    let list = this.firmwareDB;
    if (this.currentBrand !== 'all') {
      list = list.filter(f => f.brand === this.currentBrand);
    }
    if (this.searchQuery.trim()) {
      const q = this.searchQuery.trim().toLowerCase();
      list = list.filter(f =>
        f.device.toLowerCase().includes(q) ||
        f.model.toLowerCase().includes(q) ||
        f.rom.toLowerCase().includes(q) ||
        f.brand.toLowerCase().includes(q)
      );
    }
    return list;
  },

  filterBrand(brand) {
    this.currentBrand = brand;
    this.render();
  },

  onSearch(value) {
    this.searchQuery = value;
    // 防抖重渲染
    clearTimeout(this._searchTimer);
    this._searchTimer = setTimeout(() => this.render(), 300);
  },
};
