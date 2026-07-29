// 课程浏览 & 课程详情（级别 + 课程节列表）
window.Views = window.Views || {};

Views.courses = async function () {
  App.loader('加载课程...');
  if (!App.courses) {
    try { const d = await API.courses.list(); App.courses = d.courses; }
    catch (e) { App.courses = []; }
  }
  let prog = null;
  if (App.currentUser) { try { prog = await API.progress.get(); } catch (e) {} }

  const view = document.getElementById('view');
  view.innerHTML = `
    <h1 class="page-title">选择课程</h1>
    <p class="page-sub">每门语言按 CEFR 标准分级，从入门到精通，循序渐进。</p>
    <div class="grid grid-3">
      ${App.courses.map(c => {
        const lp = prog && prog.languages && prog.languages[c.id];
        const total = c.levels.reduce((s, l) => s + l.lessonCount, 0);
        const done = lp ? lp.lessonsDone : 0;
        const pct = total ? Math.round(done / total * 100) : 0;
        return `
          <div class="card card-hover lang-card" onclick="App.navigate('/courses/${c.id}')">
            <div class="flag">${c.flag}</div>
            <h3>${c.name}</h3>
            <div class="en">${c.nameEn}</div>
            <p class="desc">${App.escape(c.description)}</p>
            <div class="bar" style="margin:12px 0 8px"><span style="width:${pct}%"></span></div>
            <div class="lang-meta"><span>${done}/${total} 节 · ${c.levels.length} 级</span><span>${pct}%</span></div>
          </div>
        `;
      }).join('')}
    </div>
  `;
};

Views.courseDetail = async function (courseId) {
  App.loader('加载课程详情...');
  let course = null, prog = null;
  try { course = (await API.courses.get(courseId)).course; } catch (e) {}
  if (App.currentUser) { try { prog = await API.progress.get(); } catch (e) {} }

  const view = document.getElementById('view');
  if (!course) {
    view.innerHTML = `<div class="empty"><div class="emoji">😕</div><p>课程不存在</p><button class="btn btn-ghost mt-16" onclick="App.navigate('/courses')">返回课程列表</button></div>`;
    return;
  }

  const lessonsProgress = (prog && prog.lessons) || {};

  view.innerHTML = `
    <button class="btn btn-ghost btn-sm mb-16" onclick="App.navigate('/courses')">← 返回课程列表</button>
    <div class="hero" style="padding:30px">
      <div style="font-size:48px">${course.flag}</div>
      <h1 style="font-size:30px;margin-top:10px">${course.name} <span class="muted" style="font-size:18px">${course.nameEn}</span></h1>
      <p style="margin-top:8px">${App.escape(course.description)}</p>
    </div>
    ${course.levels.map((level, li) => {
      const lessons = level.lessons || [];
      return `
        <div class="level-block">
          <div class="level-head">
            <span class="cefr-tag">${level.cefr}</span>
            <h2 style="font-size:20px">${App.escape(level.name)}</h2>
          </div>
          <p class="muted" style="font-size:14px;margin-bottom:14px">${App.escape(level.description)}</p>
          ${lessons.map((les, i) => {
            const lp = lessonsProgress[les.id];
            const done = lp && lp.completed;
            return `
              <div class="lesson-item ${done ? 'done' : ''}" onclick="App.navigate('/learn/${course.id}/${level.id}/${les.id}')">
                <div class="num">${i + 1}</div>
                <div class="info">
                  <h4>${App.escape(les.title)}</h4>
                  <p>${App.escape(les.description || '')}</p>
                </div>
                ${done ? `<div class="check">✓</div><div class="muted" style="font-size:13px">${lp.score}分</div>` : '<div class="arrow">→</div>'}
              </div>
            `;
          }).join('')}
        </div>
      `;
    }).join('')}
  `;
};
