// 学习进度可视化
window.Views = window.Views || {};

Views.progress = async function () {
  const view = document.getElementById('view');
  if (!App.currentUser) { App.requireAuth(); return; }
  App.loader('加载进度数据...');

  let prog = null, detail = null;
  try { prog = await API.progress.get(); } catch (e) {}
  try { detail = await API.progress.detail(); } catch (e) {}

  if (!prog) {
    view.innerHTML = `<div class="empty"><div class="emoji">📊</div><p>暂无进度数据，去学习第一节课吧</p><button class="btn btn-primary mt-16" onclick="App.navigate('/courses')">浏览课程</button></div>`;
    return;
  }

  const stats = prog.stats || {};
  const streak = prog.streak || { count: 0 };
  const rank = prog.rank || { name: '语言萌新', icon: '🥚' };

  view.innerHTML = `
    <h1 class="page-title">学习进度</h1>
    <p class="page-sub">追踪你的每一步成长，坚持就是胜利。</p>

    <div class="rank-banner">
      <div class="rank-icon">${rank.icon}</div>
      <div style="flex:1">
        <div class="rank-name">${rank.name}</div>
        <div class="rank-pts">${prog.points} 积分 · 已解锁 ${prog.achievements.length}/${prog.totalAchievements} 成就</div>
      </div>
      <div style="text-align:center">
        <div style="font-size:32px;font-weight:800">${streak.count}</div>
        <div class="rank-pts">连续天数 🔥</div>
      </div>
    </div>

    <div class="grid grid-4">
      <div class="card stat-card"><div class="icon">📚</div><div class="num">${stats.lessonsCompleted || 0}</div><div class="label">完成课程节</div></div>
      <div class="card stat-card"><div class="icon">🔤</div><div class="num">${stats.vocabularyCorrect || 0}</div><div class="label">单词答对</div></div>
      <div class="card stat-card"><div class="icon">🧠</div><div class="num">${stats.grammarCorrect || 0}</div><div class="label">语法答对</div></div>
      <div class="card stat-card"><div class="icon">🎙️</div><div class="num">${stats.speakingDone || 0}</div><div class="label">口语练习句数</div></div>
    </div>

    <h2 class="section-title">📅 活跃记录</h2>
    <div class="card">
      <div class="row-between mb-16">
        <div><span style="font-weight:700">${(stats.daysActive || []).length}</span> <span class="muted">天有学习记录</span></div>
        <div class="muted" style="font-size:13px">最近活跃：${prog.lastActive || '暂无'}</div>
      </div>
      <div style="display:flex;flex-wrap:wrap;gap:6px">
        ${(stats.daysActive || []).slice(-30).map(d => `<div style="width:28px;height:28px;border-radius:6px;background:var(--green);display:flex;align-items:center;justify-content:center;font-size:10px;color:#07221a" title="${d}">✓</div>`).join('') || '<div class="muted">还没有学习记录</div>'}
      </div>
    </div>

    <h2 class="section-title">📖 各语言进度</h2>
    ${(detail && detail.detail || []).map(c => `
      <div class="card mb-16">
        <div class="row-between mb-16">
          <h3 style="font-size:18px">${c.flag} ${App.escape(c.name)}</h3>
          <span class="muted" style="font-size:14px">${c.doneLessons}/${c.totalLessons} 节 · ${c.progress}%</span>
        </div>
        <div class="bar mb-16"><span style="width:${c.progress}%"></span></div>
        ${c.levels.map(l => `
          <div style="margin-bottom:14px">
            <div class="row-between mb-16">
              <div class="flex items-center gap-8"><span class="cefr-tag" style="font-size:11px;padding:2px 8px">${l.cefr}</span><span style="font-weight:600">${App.escape(l.name)}</span></div>
              <span class="muted" style="font-size:13px">${l.done}/${l.total}</span>
            </div>
            <div style="display:grid;grid-template-columns:repeat(auto-fill,minmax(160px,1fr));gap:8px">
              ${l.lessons.map(les => `
                <div class="${les.completed ? '' : ''}" style="padding:10px 12px;border-radius:10px;background:${les.completed ? 'rgba(56,211,159,.12)' : 'var(--bg-2)'};border:1px solid ${les.completed ? 'var(--green)' : 'var(--border)'};cursor:pointer" onclick="App.navigate('/learn/${c.id}/${les.id.split('-')[1]}/${les.id}')">
                  <div style="font-size:13px;font-weight:600">${les.completed ? '✓ ' : ''}${App.escape(les.title)}</div>
                  <div style="display:flex;gap:4px;margin-top:6px">
                    ${['vocabulary','grammar','listening','speaking'].map(m => `<span style="font-size:11px">${les.modules[m] ? '🟢' : '⚪'}</span>`).join('')}
                  </div>
                </div>
              `).join('')}
            </div>
          </div>
        `).join('')}
      </div>
    `).join('')}
  `;
};
