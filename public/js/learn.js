// 学习模块：单词记忆 / 语法练习 / 听力训练 / 口语跟读
window.Views = window.Views || {};

Views.learn = async function (courseId, levelId, lessonId) {
  const view = document.getElementById('view');

  if (!App.currentUser) { App.requireAuth(); return; }
  if (!courseId || !levelId || !lessonId) {
    view.innerHTML = `<div class="empty"><div class="emoji">🧭</div><p>请从课程列表选择一节课</p></div>`;
    return;
  }

  App.loader('加载课程内容...');
  let data = null;
  try {
    data = await API.courses.lesson(courseId, levelId, lessonId);
  } catch (e) {
    view.innerHTML = `<div class="empty"><div class="emoji">😕</div><p>${App.escape(e.message)}</p></div>`;
    return;
  }

  const { course, level, lesson, progress } = data;
  const voice = course.voice || 'en-US';

  // 模块完成状态
  const state = {
    vocabulary: !!(progress && progress.vocabulary && progress.vocabulary.done),
    grammar: !!(progress && progress.grammar && progress.grammar.done),
    listening: !!(progress && progress.listening && progress.listening.done),
    speaking: !!(progress && progress.speaking && progress.speaking.done),
    current: 'vocabulary',
  };
  // 若已有完成记录，默认进入第一个未完成模块
  const order = ['vocabulary', 'grammar', 'listening', 'speaking'];
  if (!state.vocabulary) state.current = 'vocabulary';
  else if (!state.grammar) state.current = 'grammar';
  else if (!state.listening) state.current = 'listening';
  else if (!state.speaking) state.current = 'speaking';
  else state.current = 'vocabulary';

  const labels = { vocabulary: '单词记忆', grammar: '语法练习', listening: '听力训练', speaking: '口语跟读' };
  const icons = { vocabulary: '🔤', grammar: '🧠', listening: '👂', speaking: '🎙️' };

  function renderShell() {
    view.innerHTML = `
      <button class="btn btn-ghost btn-sm mb-16" onclick="App.navigate('/courses/${courseId}')">← 返回课程</button>
      <div class="learn-header">
        <div class="muted" style="font-size:13px">${course.flag} ${App.escape(course.name)} · ${level.cefr} ${App.escape(level.name)}</div>
        <h1 class="page-title" style="margin-top:4px">${App.escape(lesson.title)}</h1>
        <p class="page-sub">${App.escape(lesson.description || '')}</p>
      </div>
      <div class="module-tabs" id="modTabs">
        ${order.map(m => `<div class="module-tab ${state.current === m ? 'active' : ''} ${state[m] ? 'done' : ''}" data-mod="${m}">${icons[m]} ${labels[m]}</div>`).join('')}
      </div>
      <div id="modContent"></div>
    `;
    view.querySelectorAll('.module-tab').forEach(t => {
      t.onclick = () => { state.current = t.dataset.mod; renderShell(); renderModule(); };
    });
    renderModule();
  }

  function refreshTabs() {
    view.querySelectorAll('.module-tab').forEach(t => {
      const m = t.dataset.mod;
      t.classList.toggle('done', state[m]);
      t.classList.toggle('active', state.current === m);
    });
  }

  function renderModule() {
    const c = document.getElementById('modContent');
    if (state.current === 'vocabulary') renderVocab(c);
    else if (state.current === 'grammar') renderGrammar(c);
    else if (state.current === 'listening') renderListening(c);
    else if (state.current === 'speaking') renderSpeaking(c);
  }

  // ===== TTS 播放 =====
  function speak(text, lang) {
    if (!('speechSynthesis' in window)) return;
    window.speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(text);
    u.lang = lang || voice;
    u.rate = 0.9;
    window.speechSynthesis.speak(u);
  }

  // ===== 单词记忆：闪卡复习 + 测验 =====
  function renderVocab(c) {
    const words = lesson.vocabulary || [];
    if (!words.length) { c.innerHTML = `<div class="empty"><p>本节暂无单词内容</p></div>`; return; }
    let idx = 0, flipped = false, phase = 'review';

    function drawReview() {
      const w = words[idx];
      c.innerHTML = `
        <div class="card" style="max-width:560px;margin:0 auto">
          <div class="row-between mb-16"><span class="muted" style="font-size:13px">闪卡复习 ${idx + 1}/${words.length}</span><span class="muted" style="font-size:13px">点击卡片翻转</span></div>
          <div class="flashcard" id="flash">
            ${!flipped ? `
              <div class="word">${App.escape(w.word)}</div>
              <div class="phonetic">${App.escape(w.phonetic || '')}</div>
              <button class="btn btn-ghost btn-sm" id="speakBtn">🔊 发音</button>
              <div class="flip-hint">点击查看释义</div>
            ` : `
              <div class="translation">${App.escape(w.translation)}</div>
              <div class="example">${App.escape(w.example || '')}<br/><span class="muted">${App.escape(w.exampleTrans || '')}</span></div>
              <div class="flip-hint">点击返回</div>
            `}
          </div>
          <div class="flex gap-12 mt-24" style="justify-content:center">
            <button class="btn btn-ghost" id="prevBtn" ${idx === 0 ? 'disabled' : ''}>上一张</button>
            <button class="btn btn-primary" id="nextBtn">${idx === words.length - 1 ? '开始测验' : '下一张'}</button>
          </div>
        </div>
      `;
      document.getElementById('flash').onclick = () => { flipped = !flipped; drawReview(); };
      const sb = document.getElementById('speakBtn');
      if (sb) sb.onclick = (e) => { e.stopPropagation(); speak(w.word); };
      document.getElementById('prevBtn').onclick = () => { if (idx > 0) { idx--; flipped = false; drawReview(); } };
      document.getElementById('nextBtn').onclick = () => {
        if (idx < words.length - 1) { idx++; flipped = false; drawReview(); }
        else { phase = 'quiz'; drawQuiz(); }
      };
    }

    // 测验：看单词选释义
    let qIdx = 0, correct = 0, answered = false;
    const quiz = words.slice(0, Math.min(words.length, 6)).map(w => {
      const opts = [w.translation];
      const pool = words.filter(x => x.translation !== w.translation);
      while (opts.length < 4 && pool.length) {
        const pick = pool.splice(Math.floor(Math.random() * pool.length), 1)[0];
        opts.push(pick.translation);
      }
      opts.sort(() => Math.random() - 0.5);
      return { word: w.word, phonetic: w.phonetic, answer: w.translation, options: opts };
    });

    function drawQuiz() {
      if (qIdx >= quiz.length) { finishQuiz(); return; }
      const q = quiz[qIdx];
      c.innerHTML = `
        <div class="card" style="max-width:560px;margin:0 auto">
          <div class="quiz-progress" id="dots">${quiz.map((_, i) => `<div class="dot ${i < qIdx ? (quiz[i].picked ? 'correct' : 'wrong') : ''} ${i === qIdx ? 'current' : ''}"></div>`).join('')}</div>
          <div class="quiz-question">选择正确的释义：</div>
          <div class="quiz-prompt">${App.escape(q.word)} <span class="muted" style="font-size:14px">${App.escape(q.phonetic || '')}</span> <button class="btn btn-ghost btn-sm" id="qspeak">🔊</button></div>
          <div class="quiz-options" id="opts">
            ${q.options.map((o, i) => `<button class="quiz-opt" data-i="${i}">${App.escape(o)}</button>`).join('')}
          </div>
          <div id="feedback"></div>
        </div>
      `;
      document.getElementById('qspeak').onclick = () => speak(q.word);
      document.querySelectorAll('#opts .quiz-opt').forEach(btn => {
        btn.onclick = () => {
          if (answered) return; answered = true;
          const chosen = q.options[btn.dataset.i];
          const isRight = chosen === q.answer;
          if (isRight) { correct++; quiz[qIdx].picked = true; btn.classList.add('correct'); }
          else { btn.classList.add('wrong'); document.querySelectorAll('#opts .quiz-opt').forEach(b => { if (q.options[b.dataset.i] === q.answer) b.classList.add('correct'); }); }
          document.querySelectorAll('#opts .quiz-opt').forEach(b => b.disabled = true);
          document.getElementById('feedback').innerHTML = `<div class="explanation">${isRight ? '✅ 回答正确！' : '❌ 正确答案：' + App.escape(q.answer)}</div>
            <div class="flex gap-12 mt-16" style="justify-content:center"><button class="btn btn-primary" id="nextQ">${qIdx === quiz.length - 1 ? '完成测验' : '下一题'}</button></div>`;
          document.getElementById('nextQ').onclick = () => { qIdx++; answered = false; drawQuiz(); };
        };
      });
    }

    async function finishQuiz() {
      const total = quiz.length;
      c.innerHTML = `<div class="card" style="max-width:560px;margin:0 auto;text-align:center"><div class="big-emoji" style="font-size:56px">🎉</div><h2>单词测验完成</h2><p class="muted mt-16">答对 ${correct}/${total}</p><div class="loader" id="submitting"><div class="spinner"></div>保存中...</div></div>`;
      try {
        const res = await API.learning.submit({ courseId, levelId, lessonId, module: 'vocabulary', correct, total });
        state.vocabulary = true;
        if (res.newlyUnlocked && res.newlyUnlocked.length) App.showAchievements(res.newlyUnlocked);
        refreshTabs();
        c.innerHTML = `<div class="card" style="max-width:560px;margin:0 auto;text-align:center">
          <div class="big-emoji" style="font-size:56px">🎉</div><h2>单词测验完成</h2><p class="muted mt-16">答对 ${correct}/${total}</p>
          <div class="flex gap-12 mt-24" style="justify-content:center">
            <button class="btn btn-ghost" onclick="App.navigate('/learn/${courseId}/${levelId}/${lessonId}')">重做</button>
            <button class="btn btn-primary" id="goNext">下一模块：语法练习 →</button>
          </div></div>`;
        document.getElementById('goNext').onclick = () => { state.current = 'grammar'; renderShell(); checkAllDone(); };
      } catch (e) {
        c.querySelector('#submitting').innerHTML = `<p style="color:var(--red)">${App.escape(e.message)}</p>`;
      }
    }

    drawReview();
  }

  // ===== 语法练习 =====
  function renderGrammar(c) {
    const items = lesson.grammar || [];
    if (!items.length) { c.innerHTML = `<div class="empty"><p>本节暂无语法练习</p></div>`; return; }
    let idx = 0, correct = 0, answered = false;

    function draw() {
      if (idx >= items.length) { finish(); return; }
      const q = items[idx];
      c.innerHTML = `
        <div class="card" style="max-width:620px;margin:0 auto">
          <div class="quiz-progress">${items.map((_, i) => `<div class="dot ${i < idx ? (items[i]._right ? 'correct' : 'wrong') : ''} ${i === idx ? 'current' : ''}"></div>`).join('')}</div>
          <div class="quiz-question">${App.escape(q.question)}</div>
          <div class="quiz-prompt">${App.escape(q.prompt || '')}</div>
          <div class="quiz-options" id="opts">
            ${q.options.map((o, i) => `<button class="quiz-opt" data-i="${i}">${App.escape(o)}</button>`).join('')}
          </div>
          <div id="feedback"></div>
        </div>
      `;
      document.querySelectorAll('#opts .quiz-opt').forEach(btn => {
        btn.onclick = () => {
          if (answered) return; answered = true;
          const i = Number(btn.dataset.i);
          const isRight = i === q.answer;
          items[idx]._right = isRight;
          if (isRight) { correct++; btn.classList.add('correct'); }
          else { btn.classList.add('wrong'); document.querySelectorAll('#opts .quiz-opt').forEach(b => { if (Number(b.dataset.i) === q.answer) b.classList.add('correct'); }); }
          document.querySelectorAll('#opts .quiz-opt').forEach(b => b.disabled = true);
          document.getElementById('feedback').innerHTML = `<div class="explanation">${App.escape(q.explanation || '')}</div>
            <div class="flex gap-12 mt-16" style="justify-content:center"><button class="btn btn-primary" id="nextQ">${idx === items.length - 1 ? '完成练习' : '下一题'}</button></div>`;
          document.getElementById('nextQ').onclick = () => { idx++; answered = false; draw(); };
        };
      });
    }

    async function finish() {
      c.innerHTML = `<div class="card" style="max-width:620px;margin:0 auto;text-align:center"><div class="loader"><div class="spinner"></div>保存中...</div></div>`;
      try {
        const res = await API.learning.submit({ courseId, levelId, lessonId, module: 'grammar', correct, total: items.length });
        state.grammar = true;
        if (res.newlyUnlocked && res.newlyUnlocked.length) App.showAchievements(res.newlyUnlocked);
        refreshTabs();
        c.innerHTML = `<div class="card" style="max-width:620px;margin:0 auto;text-align:center">
          <div class="big-emoji" style="font-size:56px">🧠</div><h2>语法练习完成</h2><p class="muted mt-16">答对 ${correct}/${items.length}</p>
          <div class="flex gap-12 mt-24" style="justify-content:center">
            <button class="btn btn-ghost" onclick="App.navigate('/learn/${courseId}/${levelId}/${lessonId}')">重做</button>
            <button class="btn btn-primary" id="goNext">下一模块：听力训练 →</button>
          </div></div>`;
        document.getElementById('goNext').onclick = () => { state.current = 'listening'; renderShell(); checkAllDone(); };
      } catch (e) {
        c.innerHTML = `<div class="card" style="max-width:620px;margin:0 auto;text-align:center"><p style="color:var(--red)">${App.escape(e.message)}</p></div>`;
      }
    }

    draw();
  }

  // ===== 听力训练 =====
  function renderListening(c) {
    const l = lesson.listening;
    if (!l || !l.questions || !l.questions.length) { c.innerHTML = `<div class="empty"><p>本节暂无听力内容</p></div>`; return; }
    const qs = l.questions;
    let idx = 0, correct = 0, answered = false, played = 0;

    function draw() {
      if (idx >= qs.length) { finish(); return; }
      const q = qs[idx];
      c.innerHTML = `
        <div class="card" style="max-width:620px;margin:0 auto">
          <div class="quiz-progress">${qs.map((_, i) => `<div class="dot ${i < idx ? (qs[i]._right ? 'correct' : 'wrong') : ''} ${i === idx ? 'current' : ''}"></div>`).join('')}</div>
          <div class="audio-box">
            <button class="play-btn" id="playBtn">🔊</button>
            <div class="muted" style="font-size:13px">点击播放听力（第 ${idx + 1}/${qs.length} 题）</div>
            <div class="muted" style="font-size:12px;margin-top:4px">已播放 ${played} 次</div>
          </div>
          <div class="quiz-question">${App.escape(q.question)}</div>
          <div class="quiz-options" id="opts">
            ${q.options.map((o, i) => `<button class="quiz-opt" data-i="${i}">${App.escape(o)}</button>`).join('')}
          </div>
          <div id="feedback"></div>
        </div>
      `;
      document.getElementById('playBtn').onclick = () => { played++; speak(l.audioText); document.querySelector('.audio-box .muted:last-child').textContent = '已播放 ' + played + ' 次'; };
      speak(l.audioText);
      document.querySelectorAll('#opts .quiz-opt').forEach(btn => {
        btn.onclick = () => {
          if (answered) return; answered = true;
          const i = Number(btn.dataset.i);
          const isRight = i === q.answer;
          qs[idx]._right = isRight;
          if (isRight) { correct++; btn.classList.add('correct'); }
          else { btn.classList.add('wrong'); document.querySelectorAll('#opts .quiz-opt').forEach(b => { if (Number(b.dataset.i) === q.answer) b.classList.add('correct'); }); }
          document.querySelectorAll('#opts .quiz-opt').forEach(b => b.disabled = true);
          document.getElementById('feedback').innerHTML = `<div class="explanation">${isRight ? '✅ 正确！' : '❌ 再听一次试试'}<br/>原文：${App.escape(l.audioText)}</div>
            <div class="flex gap-12 mt-16" style="justify-content:center"><button class="btn btn-primary" id="nextQ">${idx === qs.length - 1 ? '完成听力' : '下一题'}</button></div>`;
          document.getElementById('nextQ').onclick = () => { idx++; answered = false; played = 0; draw(); };
        };
      });
    }

    async function finish() {
      c.innerHTML = `<div class="card" style="max-width:620px;margin:0 auto;text-align:center"><div class="loader"><div class="spinner"></div>保存中...</div></div>`;
      try {
        const res = await API.learning.submit({ courseId, levelId, lessonId, module: 'listening', correct, total: qs.length });
        state.listening = true;
        if (res.newlyUnlocked && res.newlyUnlocked.length) App.showAchievements(res.newlyUnlocked);
        refreshTabs();
        c.innerHTML = `<div class="card" style="max-width:620px;margin:0 auto;text-align:center">
          <div class="big-emoji" style="font-size:56px">👂</div><h2>听力训练完成</h2><p class="muted mt-16">答对 ${correct}/${qs.length}</p>
          <div class="flex gap-12 mt-24" style="justify-content:center">
            <button class="btn btn-ghost" onclick="App.navigate('/learn/${courseId}/${levelId}/${lessonId}')">重做</button>
            <button class="btn btn-primary" id="goNext">下一模块：口语跟读 →</button>
          </div></div>`;
        document.getElementById('goNext').onclick = () => { state.current = 'speaking'; renderShell(); checkAllDone(); };
      } catch (e) {
        c.innerHTML = `<div class="card" style="max-width:620px;margin:0 auto;text-align:center"><p style="color:var(--red)">${App.escape(e.message)}</p></div>`;
      }
    }

    draw();
  }

  // ===== 口语跟读 =====
  function renderSpeaking(c) {
    const phrases = lesson.speaking || [];
    if (!phrases.length) { c.innerHTML = `<div class="empty"><p>本节暂无口语内容</p></div>`; return; }
    let idx = 0, practiced = 0;
    const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
    let recognition = null;
    if (SR) { recognition = new SR(); recognition.lang = voice; recognition.interimResults = false; recognition.maxAlternatives = 1; }

    function draw() {
      if (idx >= phrases.length) { finish(); return; }
      const p = phrases[idx];
      c.innerHTML = `
        <div class="card" style="max-width:560px;margin:0 auto">
          <div class="row-between mb-16"><span class="muted" style="font-size:13px">口语跟读 ${idx + 1}/${phrases.length}</span><span class="muted" style="font-size:13px">已练习 ${practiced}</span></div>
          <div class="speak-card">
            <div class="speak-phrase">${App.escape(p.phrase)}</div>
            <div class="speak-trans">${App.escape(p.translation)}</div>
            <button class="btn btn-ghost btn-sm" id="hearBtn" style="margin-bottom:18px">🔊 听标准发音</button>
            <div class="mic-btn" id="micBtn">🎤</div>
            <div class="muted" style="font-size:13px" id="micHint">${recognition ? '点击麦克风开始跟读' : '点击麦克风标记已练习'}</div>
            <div id="speakResult"></div>
          </div>
          <div class="flex gap-12 mt-16" style="justify-content:center">
            <button class="btn btn-ghost" id="prevBtn" ${idx === 0 ? 'disabled' : ''}>上一句</button>
            <button class="btn btn-primary" id="nextBtn">${idx === phrases.length - 1 ? '完成口语' : '下一句'}</button>
          </div>
        </div>
      `;
      document.getElementById('hearBtn').onclick = () => speak(p.phrase);
      const mic = document.getElementById('micBtn');
      const hint = document.getElementById('micHint');
      const result = document.getElementById('speakResult');

      mic.onclick = () => {
        if (!recognition) {
          // 无语音识别：手动标记
          practiced++;
          result.innerHTML = `<div class="speak-result good">✓ 已完成跟读练习</div>`;
          hint.textContent = '已练习 ' + practiced + ' 句';
          return;
        }
        try {
          mic.classList.add('recording');
          hint.textContent = '正在聆听...请大声朗读';
          recognition.onresult = (ev) => {
            const transcript = ev.results[0][0].transcript.trim();
            mic.classList.remove('recording');
            const sim = similarity(transcript.toLowerCase(), p.phrase.toLowerCase());
            practiced++;
            if (sim >= 0.6) {
              result.innerHTML = `<div class="speak-result good">✅ 很棒！识别：${App.escape(transcript)}（相似度 ${Math.round(sim * 100)}%）</div>`;
            } else {
              result.innerHTML = `<div class="speak-result try">💡 再试一次。识别：${App.escape(transcript)}（相似度 ${Math.round(sim * 100)}%）</div>`;
            }
            hint.textContent = '已练习 ' + practiced + ' 句';
          };
          recognition.onerror = () => { mic.classList.remove('recording'); hint.textContent = '识别失败，点击麦克风重试，或直接标记练习'; 
            result.innerHTML = `<div class="speak-result try">未识别到语音，可点击下方按钮标记已练习</div>`; };
          recognition.onend = () => { mic.classList.remove('recording'); };
          recognition.start();
        } catch (e) {
          mic.classList.remove('recording');
          hint.textContent = '识别不可用，可手动标记';
        }
      };

      document.getElementById('prevBtn').onclick = () => { if (idx > 0) { idx--; draw(); } };
      document.getElementById('nextBtn').onclick = () => { idx++; draw(); };
    }

    async function finish() {
      c.innerHTML = `<div class="card" style="max-width:560px;margin:0 auto;text-align:center"><div class="loader"><div class="spinner"></div>保存中...</div></div>`;
      try {
        const res = await API.learning.submit({ courseId, levelId, lessonId, module: 'speaking', speakingCount: Math.max(1, practiced) });
        state.speaking = true;
        if (res.newlyUnlocked && res.newlyUnlocked.length) App.showAchievements(res.newlyUnlocked);
        refreshTabs();
        if (res.completed) {
          showComplete(res.score);
        } else {
          c.innerHTML = `<div class="card" style="max-width:560px;margin:0 auto;text-align:center">
            <div class="big-emoji" style="font-size:56px">🎙️</div><h2>口语跟读完成</h2><p class="muted mt-16">共练习 ${practiced} 句</p>
            <div class="flex gap-12 mt-24" style="justify-content:center"><button class="btn btn-primary" onclick="App.navigate('/courses/${courseId}')">返回课程</button></div></div>`;
        }
      } catch (e) {
        c.innerHTML = `<div class="card" style="max-width:560px;margin:0 auto;text-align:center"><p style="color:var(--red)">${App.escape(e.message)}</p></div>`;
      }
    }

    draw();
  }

  // 全部完成检查
  function checkAllDone() {
    if (state.vocabulary && state.grammar && state.listening && state.speaking) {
      // 最后一模块完成后会触发 showComplete
    }
  }

  function showComplete(score) {
    const view = document.getElementById('view');
    const pct = Math.max(0, Math.min(100, score || 0));
    view.innerHTML = `
      <div class="complete-screen card" style="max-width:600px;margin:40px auto">
        <div class="big-emoji">🏆</div>
        <h2>课程节全部完成！</h2>
        <p class="muted mt-16">恭喜你完成了「${App.escape(lesson.title)}」的全部学习模块</p>
        <div class="score-ring" style="--p:${pct * 3.6}deg"><span>${pct}</span></div>
        <p class="muted">综合得分</p>
        <div class="flex gap-12 mt-24" style="justify-content:center">
          <button class="btn btn-ghost" onclick="App.navigate('/courses/${courseId}')">返回课程</button>
          <button class="btn btn-primary" onclick="App.navigate('/progress')">查看进度</button>
        </div>
      </div>
    `;
    App.toast('🎉 课程节已完成！', 'success');
  }

  // 简单字符串相似度（基于编辑距离）
  function similarity(a, b) {
    if (!a || !b) return 0;
    const la = a.length, lb = b.length;
    if (la === 0 && lb === 0) return 1;
    const dp = Array.from({ length: la + 1 }, () => new Array(lb + 1).fill(0));
    for (let i = 0; i <= la; i++) dp[i][0] = i;
    for (let j = 0; j <= lb; j++) dp[0][j] = j;
    for (let i = 1; i <= la; i++) {
      for (let j = 1; j <= lb; j++) {
        dp[i][j] = a[i - 1] === b[j - 1] ? dp[i - 1][j - 1] : 1 + Math.min(dp[i - 1][j], dp[i][j - 1], dp[i - 1][j - 1]);
      }
    }
    return 1 - dp[la][lb] / Math.max(la, lb);
  }

  renderShell();
};
