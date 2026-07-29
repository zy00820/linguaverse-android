// 成就激励 & 个人资料
window.Views = window.Views || {};

Views.achievements = async function () {
  const view = document.getElementById('view');
  if (!App.currentUser) { App.requireAuth(); return; }
  App.loader('加载成就...');

  let ach = null, prog = null;
  try { ach = await API.achievements.get(); } catch (e) {}
  try { prog = await API.progress.get(); } catch (e) {}

  if (!ach) {
    view.innerHTML = `<div class="empty"><div class="emoji">🏆</div><p>暂无成就数据</p></div>`;
    return;
  }

  const stats = (prog && prog.stats) || {};
  const unlockedPct = Math.round((ach.unlockedCount / ach.achievements.length) * 100);

  view.innerHTML = `
    <h1 class="page-title">成就中心</h1>
    <p class="page-sub">解锁徽章，攀升等级，让每一步学习都有回报。</p>

    <div class="rank-banner">
      <div class="rank-icon">${ach.currentRank.icon}</div>
      <div style="flex:1">
        <div class="rank-name">${ach.currentRank.name}</div>
        <div class="rank-pts">${ach.points} 积分</div>
      </div>
      <div style="text-align:center">
        <div style="font-size:28px;font-weight:800">${ach.unlockedCount}/${ach.achievements.length}</div>
        <div class="rank-pts">已解锁</div>
      </div>
    </div>

    <div class="bar mb-16"><span style="width:${unlockedPct}%"></span></div>
    <div class="muted mb-16" style="font-size:13px;text-align:center">成就完成度 ${unlockedPct}%</div>

    <h2 class="section-title">🎖️ 全部成就</h2>
    <div class="ach-grid">
      ${ach.achievements.map(a => `
        <div class="ach-card ${a.unlocked ? 'unlocked' : 'locked'}">
          <div class="ach-icon">${a.unlocked ? a.icon : '🔒'}</div>
          <div class="ach-name">${App.escape(a.name)}</div>
          <div class="ach-desc">${App.escape(a.description)}</div>
          <div class="ach-pts">+${a.points} 积分</div>
        </div>
      `).join('')}
    </div>

    <h2 class="section-title">📊 学习统计</h2>
    <div class="grid grid-4">
      <div class="card stat-card"><div class="icon">📚</div><div class="num">${stats.lessonsCompleted || 0}</div><div class="label">完成课程节</div></div>
      <div class="card stat-card"><div class="icon">🌍</div><div class="num">${Object.keys(prog && prog.languages || {}).length}</div><div class="label">学习语言数</div></div>
      <div class="card stat-card"><div class="icon">🔥</div><div class="num">${(prog && prog.streak && prog.streak.count) || 0}</div><div class="label">连续天数</div></div>
      <div class="card stat-card"><div class="icon">💬</div><div class="num">${stats.postsCreated || 0}</div><div class="label">社区动态</div></div>
    </div>

    <h2 class="section-title">🏅 等级体系</h2>
    <div class="grid grid-3">
      ${ach.ranks.map(r => `
        <div class="ach-card ${ach.points >= r.min ? 'unlocked' : 'locked'}">
          <div class="ach-icon">${r.icon}</div>
          <div class="ach-name">${App.escape(r.name)}</div>
          <div class="ach-desc">${r.min} 积分起</div>
        </div>
      `).join('')}
    </div>

    <h2 class="section-title">👤 个人资料</h2>
    <div class="card">
      <div class="flex items-center gap-12 mb-16">
        <div class="avatar" style="width:56px;height:56px;border-radius:50%;background:var(--grad);display:flex;align-items:center;justify-content:center;font-size:24px;font-weight:800">${App.escape((App.currentUser.nickname || App.currentUser.username)[0].toUpperCase())}</div>
        <div>
          <div style="font-size:20px;font-weight:800">${App.escape(App.currentUser.nickname || App.currentUser.username)}</div>
          <div class="muted">@${App.escape(App.currentUser.username)} · ${ach.currentRank.icon} ${ach.currentRank.name}</div>
        </div>
      </div>
      <div class="muted" style="font-size:14px">注册时间：${App.currentUser.createdAt ? new Date(App.currentUser.createdAt).toLocaleDateString('zh-CN') : '-'}</div>
      <div class="mt-16">
        <button class="btn btn-ghost" onclick="App.navigate('/progress')">查看详细进度</button>
        <button class="btn btn-ghost" onclick="App.navigate('/community')">进入社区</button>
      </div>
    </div>
  `;
};
