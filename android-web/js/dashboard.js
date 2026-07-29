// 首页 / 仪表盘
window.Views = window.Views || {};

Views.dashboard = async function () {
  const view = document.getElementById('view');
  App.loader('加载中...');

  // 加载课程列表
  if (!App.courses) {
    try { const d = await API.courses.list(); App.courses = d.courses; }
    catch (e) { App.courses = []; }
  }
  const courses = App.courses || [];

  // 未登录：展示平台介绍
  if (!App.currentUser) {
    view.innerHTML = `
      <div class="hero">
        <h1>沉浸式英语学习<br/>从这里开始 ✨</h1>
        <p>分级课程体系 · 互动式学习模块 · 智能学习路径 · 社区激励。专注英语学习，让你在沉浸中掌握一门新语言。</p>
        <div class="flex gap-12" style="flex-wrap:wrap">
          <button class="btn btn-primary" onclick="Views.auth('register')">免费开始学习</button>
          <button class="btn btn-ghost" onclick="Views.auth('login')">已有账号，登录</button>
        </div>
        <div class="lang-badges">
          ${courses.map(c => `<span class="lang-badge">${c.flag} ${c.name}</span>`).join('')}
        </div>
      </div>
      <h2 class="section-title">核心能力</h2>
      <div class="grid grid-3">
        ${[
          { icon: '📊', t: '分级课程体系', d: '依据 CEFR 标准（A1-C2）科学分级，循序渐进。' },
          { icon: '🎮', t: '互动式学习', d: '单词记忆、语法练习、口语跟读、听力训练四位一体。' },
          { icon: '📈', t: '进度追踪', d: '实时记录学习数据，连续打卡，看见成长。' },
          { icon: '🧭', t: '个性化路径', d: '智能分析薄弱环节，推荐专属学习路径。' },
          { icon: '👥', t: '社区交流', d: '与语伴互动，分享学习心得，告别孤单。' },
          { icon: '🏆', t: '成就激励', d: '解锁徽章，攀升等级，让学习充满成就感。' },
        ].map(f => `
          <div class="card card-hover">
            <div style="font-size:32px;margin-bottom:10px">${f.icon}</div>
            <h3 style="font-size:18px;margin-bottom:6px">${f.t}</h3>
            <p class="muted" style="font-size:14px;line-height:1.6">${f.d}</p>
          </div>
        `).join('')}
      </div>
      <h2 class="section-title">选择一门语言</h2>
      <div class="grid grid-3">
        ${courses.map(c => `
          <div class="card card-hover lang-card" onclick="App.navigate('/courses/${c.id}')">
            <div class="flag">${c.flag}</div>
            <h3>${c.name}</h3>
            <div class="en">${c.nameEn}</div>
            <p class="desc">${c.description}</p>
            <div class="lang-meta">
              <span>${c.levels.length} 个级别</span>
              <span>${c.levels.reduce((s, l) => s + l.lessonCount, 0)} 节课</span>
            </div>
          </div>
        `).join('')}
      </div>
    `;
    return;
  }

  // 已登录：个性化仪表盘
  let rec = null, prog = null;
  try { rec = await API.recommend.get(); } catch (e) {}
  try { prog = await API.progress.get(); } catch (e) {}

  const streak = (prog && prog.streak) || { count: 0 };
  const points = (prog && prog.points) || 0;
  const rank = (prog && prog.rank) || { name: '语言萌新', icon: '🥚' };
  const stats = (prog && prog.stats) || {};
  const lessonsDone = stats.lessonsCompleted || 0;

  view.innerHTML = `
    <div class="hero" style="padding:32px">
      <div class="row-between" style="flex-wrap:wrap;gap:16px">
        <div>
          <h1 style="font-size:26px">你好，${App.escape(App.currentUser.nickname || App.currentUser.username)} 👋</h1>
          <p style="margin-top:6px">${rec && rec.primaryLanguage ? `当前主修：${rec.primaryLanguage.flag} ${rec.primaryLanguage.name}` : '选择一门语言开始你的旅程吧'}</p>
        </div>
        <div class="flex gap-12">
          <div class="card stat-card" style="min-width:120px">
            <div class="icon">🔥</div><div class="num">${streak.count}</div><div class="label">连续天数</div>
          </div>
          <div class="card stat-card" style="min-width:120px">
            <div class="icon">⭐</div><div class="num">${points}</div><div class="label">总积分</div>
          </div>
          <div class="card stat-card" style="min-width:120px">
            <div class="icon">${rank.icon}</div><div class="num" style="font-size:18px">${rank.name}</div><div class="label">当前等级</div>
          </div>
        </div>
      </div>
    </div>

    ${rec && rec.path && rec.path.length ? `
      <h2 class="section-title">🧭 为你推荐</h2>
      <div class="grid grid-2">
        ${rec.path.map(p => `
          <div class="card card-hover" ${p.lessonId ? `onclick="App.navigate('/learn/${p.courseId}/${p.levelId}/${p.lessonId}')"` : `onclick="App.navigate('/courses/${p.courseId}')"`} style="cursor:pointer">
            <div class="flex items-center gap-8" style="margin-bottom:8px">
              <span style="font-size:24px">${p.type === 'continue' ? '▶️' : p.type === 'new_language' ? '🌍' : '✅'}</span>
              <h3 style="font-size:17px">${App.escape(p.title)}</h3>
            </div>
            <p class="muted" style="font-size:14px;line-height:1.6;margin-bottom:10px">${App.escape(p.description)}</p>
            ${p.reason ? `<div class="explanation">${App.escape(p.reason)}</div>` : ''}
            ${p.suggestedOrder ? `<div class="muted" style="font-size:13px;margin-top:10px">建议顺序：${p.suggestedOrder.map(m => ({vocabulary:'单词',grammar:'语法',listening:'听力',speaking:'口语'}[m])).join(' → ')}</div>` : ''}
          </div>
        `).join('')}
      </div>
    ` : ''}

    <div class="arena-banner" onclick="App.navigate('/arena')">
      <div class="arena-banner-icon">⚔️</div>
      <div class="arena-banner-text">
        <h3>超级竞技场</h3>
        <p>邀请好友 PK · 随机匹配对战</p>
      </div>
      <div class="arena-banner-go">GO ›</div>
    </div>

    <div class="row-between" style="margin-top:28px;margin-bottom:16px">
      <h2 class="section-title" style="margin:0">📊 学习概览</h2>
      <button class="btn btn-ghost btn-sm" onclick="App.navigate('/progress')">查看详细进度</button>
    </div>
    <div class="grid grid-4">
      <div class="card stat-card"><div class="icon">📚</div><div class="num">${lessonsDone}</div><div class="label">完成课程节</div></div>
      <div class="card stat-card"><div class="icon">🔤</div><div class="num">${stats.vocabularyCorrect || 0}</div><div class="label">单词答对</div></div>
      <div class="card stat-card"><div class="icon">🧠</div><div class="num">${stats.grammarCorrect || 0}</div><div class="label">语法答对</div></div>
      <div class="card stat-card"><div class="icon">👂</div><div class="num">${stats.listeningCorrect || 0}</div><div class="label">听力答对</div></div>
    </div>

    ${rec && rec.weakest ? `
      <h2 class="section-title">⚠️ 薄弱环节</h2>
      <div class="card" style="display:flex;align-items:center;gap:16px">
        <div style="font-size:32px">${ {vocabulary:'🔤',grammar:'🧠',listening:'👂'}[rec.weakest.module] || '💡'}</div>
        <div>
          <div style="font-weight:700">「${rec.weakest.name}」需要加强</div>
          <div class="muted" style="font-size:14px">当前正确率 ${Math.round(rec.weakest.accuracy * 100)}%，建议多加练习。</div>
        </div>
      </div>
    ` : ''}

    <h2 class="section-title">🌐 继续探索语言</h2>
    <div class="grid grid-3">
      ${courses.map(c => {
        const lp = prog && prog.languages && prog.languages[c.id];
        const total = c.levels.reduce((s, l) => s + l.lessonCount, 0);
        const done = lp ? lp.lessonsDone : 0;
        const pct = total ? Math.round(done / total * 100) : 0;
        return `
          <div class="card card-hover lang-card" onclick="App.navigate('/courses/${c.id}')">
            <div class="flag">${c.flag}</div>
            <h3>${c.name}</h3>
            <div class="en">${c.nameEn}</div>
            <div class="bar" style="margin:12px 0 8px"><span style="width:${pct}%"></span></div>
            <div class="lang-meta"><span>${done}/${total} 节</span><span>${pct}%</span></div>
          </div>
        `;
      }).join('')}
    </div>
  `;
};
