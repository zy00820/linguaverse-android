// 超级竞技场模块
window.Views = window.Views || {};
window.ArenaView = window.ArenaView || {};

ArenaView = {
  // PK 题库（英语词汇/语法/翻译）
  QUESTIONS: [
    { q: '选择正确的翻译：「图书馆」', opts: ['library', 'laboratory', 'launch', 'league'], ans: 0 },
    { q: '选择正确的翻译：「勇敢的」', opts: ['brave', 'boring', 'broken', 'brief'], ans: 0 },
    { q: '选择正确的翻译：「享受」', opts: ['enjoy', 'enter', 'excuse', 'explain'], ans: 0 },
    { q: '选择正确的翻译：「环境」', opts: ['environment', 'equipment', 'exercise', 'example'], ans: 0 },
    { q: '选择正确的翻译：「困难的」', opts: ['difficult', 'different', 'direct', 'dirty'], ans: 0 },
    { q: '选择正确的翻译：「重要的」', opts: ['important', 'impossible', 'informal', 'instant'], ans: 0 },
    { q: '选择正确的翻译：「成功的」', opts: ['successful', 'sudden', 'sufficient', 'suitable'], ans: 0 },
    { q: '选择正确的翻译：「天气」', opts: ['weather', 'water', 'winter', 'window'], ans: 0 },
    { q: '选择正确的翻译：「知识」', opts: ['knowledge', 'language', 'message', 'village'], ans: 0 },
    { q: '选择正确的翻译：「梦想」', opts: ['dream', 'drink', 'drive', 'dress'], ans: 0 },
    { q: '选择正确的翻译：「友好的」', opts: ['friendly', 'funny', 'frozen', 'frequent'], ans: 0 },
    { q: '选择正确的翻译：「 improve」', opts: ['改善', '印象', '实施', '包含'], ans: 0 },
    { q: '选择正确的翻译：「achieve」', opts: ['实现', '到达', '接受', '积累'], ans: 0 },
    { q: '选择正确的翻译：「ancient」', opts: ['古老的', '焦虑的', '积极的', '相似的'], ans: 0 },
    { q: '选择正确的翻译：「private」', opts: ['私人的', '公开的', '原始的', '首要的'], ans: 0 },
    { q: '填空：I ___ a student.', opts: ['am', 'is', 'are', 'be'], ans: 0 },
    { q: '填空：She ___ to school every day.', opts: ['goes', 'go', 'going', 'went'], ans: 0 },
    { q: '填空：There ___ many books on the desk.', opts: ['are', 'is', 'was', 'be'], ans: 0 },
    { q: '填空：He has ___ this book for two years.', opts: ['had', 'have', 'has', 'having'], ans: 0 },
    { q: '填空：The movie was ___ boring that I fell asleep.', opts: ['so', 'such', 'very', 'too'], ans: 0 },
    { q: '填空：___ you free tomorrow?', opts: ['Are', 'Is', 'Do', 'Will'], ans: 0 },
    { q: '填空：I look forward to ___ from you.', opts: ['hearing', 'hear', 'heard', 'be heard'], ans: 0 },
    { q: '填空：She is ___ than her sister.', opts: ['taller', 'tall', 'tallest', 'more tall'], ans: 0 },
    { q: '填空：The book ___ by millions of readers.', opts: ['has been read', 'read', 'reads', 'is reading'], ans: 0 },
    { q: '填空：I will call you ___ I arrive.', opts: ['as soon as', 'as long as', 'as far as', 'as well as'], ans: 0 },
  ],

  // 随机匹配的虚拟对手池
  BOT_POOL: [
    { name: '英语达人', avatar: '🧑‍🎓', level: '高手' },
    { name: '词汇王者', avatar: '👑', level: '专家' },
    { name: '语法大师', avatar: '🧙', level: '大师' },
    { name: '学霸小明', avatar: '👨‍🎓', level: '高手' },
    { name: '英语爱好者', avatar: '🙋', level: '中级' },
    { name: '单词狂人', avatar: '🤓', level: '高手' },
    { name: '阅读能手', avatar: '📖', level: '中级' },
    { name: '听力精灵', avatar: '👂', level: '中级' },
  ],

  state: null, // { opponent, questions, myScore, oppScore, currentIdx, myAnswers }

  render() {
    const view = document.getElementById('view');
    if (!view) return;
    const user = App.currentUser;
    const myCode = ProfileView.getUserCode();
    const friends = ProfileView.getFriends();

    view.innerHTML = `
      <div class="arena-page">
        <div class="arena-header">
          <div class="arena-logo">⚔️</div>
          <h1 class="arena-title">超级竞技场</h1>
          <p class="arena-subtitle">英语 PK 对战 · 比拼词汇与语法</p>
        </div>

        <div class="arena-stats">
          <div class="arena-stat-item">
            <span class="arena-stat-num">${this.getRecord().wins}</span>
            <span class="arena-stat-label">胜利</span>
          </div>
          <div class="arena-stat-item">
            <span class="arena-stat-num">${this.getRecord().losses}</span>
            <span class="arena-stat-label">失败</span>
          </div>
          <div class="arena-stat-item">
            <span class="arena-stat-num">${this.getRecord().total}</span>
            <span class="arena-stat-label">总场次</span>
          </div>
          <div class="arena-stat-item">
            <span class="arena-stat-num">${this.getRecord().winRate}%</span>
            <span class="arena-stat-label">胜率</span>
          </div>
        </div>

        <div class="arena-modes">
          <div class="arena-mode-card" onclick="ArenaView.startRandomMatch()">
            <div class="arena-mode-icon">🎲</div>
            <h3>随机匹配</h3>
            <p>系统为你匹配一位对手，立即开始 PK</p>
          </div>
          <div class="arena-mode-card" onclick="ArenaView.showFriendInvite()">
            <div class="arena-mode-icon">👥</div>
            <h3>邀请好友</h3>
            <p>选择好友列表中的好友进行对战</p>
          </div>
        </div>

        ${friends.length > 0 ? `
        <div class="arena-friends-section">
          <h3 class="arena-section-title">📋 我的好友（点击挑战）</h3>
          <div class="arena-friend-list">
            ${friends.map((f, i) => `
              <div class="arena-friend-card" onclick="ArenaView.startFriendPK(${i})">
                <div class="arena-friend-avatar">${(f.nickname || f.name || '?')[0].toUpperCase()}</div>
                <div class="arena-friend-info">
                  <div class="arena-friend-name">${App.escape(f.nickname || f.name)}</div>
                  <div class="arena-friend-code">${f.code}</div>
                </div>
                <div class="arena-challenge-btn">⚔️ 挑战</div>
              </div>
            `).join('')}
          </div>
        </div>
        ` : `
        <div class="arena-no-friends">
          <p class="muted">还没有好友，无法邀请 PK</p>
          <p class="muted" style="font-size:13px;margin-top:4px">前往「我的 → 我的好友」添加好友</p>
          <div class="arena-code-display">
            <span>我的用户码：</span>
            <span class="arena-my-code">${myCode}</span>
          </div>
        </div>
        `}

        <div class="arena-rules">
          <h3 class="arena-section-title">📜 PK 规则</h3>
          <ul class="arena-rules-list">
            <li>每场 PK 共 5 道英语题（词汇 + 语法）</li>
            <li>你和对手同时答题，答对得分</li>
            <li>答得越快得分越高（基础 10 分 + 速度奖励）</li>
            <li>5 题结束后，总分高者获胜</li>
          </ul>
        </div>
      </div>
    `;
  },

  // 获取战绩
  getRecord() {
    const r = JSON.parse(localStorage.getItem('lingua_arena_record') || '{"wins":0,"losses":0,"total":0}');
    r.winRate = r.total > 0 ? Math.round(r.wins / r.total * 100) : 0;
    return r;
  },

  saveRecord(result) {
    const r = this.getRecord();
    r.total++;
    if (result === 'win') r.wins++;
    else r.losses++;
    localStorage.setItem('lingua_arena_record', JSON.stringify({ wins: r.wins, losses: r.losses, total: r.total }));
  },

  // 随机匹配
  startRandomMatch() {
    const bot = this.BOT_POOL[Math.floor(Math.random() * this.BOT_POOL.length)];
    App.toast('匹配成功！对手：' + bot.name, 'success');
    setTimeout(() => this.startPK(bot, 'random'), 800);
  },

  // 显示好友邀请提示
  showFriendInvite() {
    const friends = ProfileView.getFriends();
    if (friends.length === 0) {
      App.toast('还没有好友，请先添加好友');
      return;
    }
    document.querySelector('.arena-friends-section')?.scrollIntoView({ behavior: 'smooth' });
    App.toast('在下方好友列表中点击「挑战」即可开始 PK');
  },

  // 好友 PK
  startFriendPK(index) {
    const friends = ProfileView.getFriends();
    if (index < 0 || index >= friends.length) return;
    const f = friends[index];
    const opponent = {
      name: f.nickname || f.name,
      avatar: (f.nickname || f.name || '?')[0].toUpperCase(),
      level: '好友',
      isFriend: true,
      code: f.code,
    };
    App.toast('已向「' + opponent.name + '」发起挑战！', 'success');
    setTimeout(() => this.startPK(opponent, 'friend'), 800);
  },

  // 从题库随机抽取 5 题
  pickQuestions() {
    const pool = [...this.QUESTIONS];
    const picked = [];
    for (let i = 0; i < 5 && pool.length > 0; i++) {
      const idx = Math.floor(Math.random() * pool.length);
      picked.push(pool.splice(idx, 1)[0]);
    }
    return picked;
  },

  // 模拟对手答题（AI 智能度随机）
  simulateOpponent(questions) {
    // 对手每题答对的概率 50%-85%
    const accuracy = 0.5 + Math.random() * 0.35;
    return questions.map(() => {
      const correct = Math.random() < accuracy;
      const time = 3 + Math.random() * 8; // 3-11秒
      return { correct, time, score: correct ? Math.round(10 + Math.max(0, (10 - time)) * 1.5) : 0 };
    });
  },

  // 开始 PK
  startPK(opponent, mode) {
    const questions = this.pickQuestions();
    this.state = {
      opponent,
      mode,
      questions,
      myScore: 0,
      oppScore: 0,
      currentIdx: 0,
      myAnswers: [],
      oppAnswers: this.simulateOpponent(questions),
      startTime: 0,
    };
    this.renderQuestion();
  },

  // 渲染当前题目
  renderQuestion() {
    const view = document.getElementById('view');
    if (!view || !this.state) return;
    const { opponent, questions, currentIdx, myScore, oppScore } = this.state;
    const q = questions[currentIdx];
    this.state.startTime = Date.now();

    view.innerHTML = `
      <div class="pk-page">
        <!-- 对战双方 -->
        <div class="pk-players">
          <div class="pk-player pk-me">
            <div class="pk-avatar">${(App.currentUser.nickname || App.currentUser.username || '?')[0].toUpperCase()}</div>
            <div class="pk-name">我</div>
            <div class="pk-score">${myScore}</div>
          </div>
          <div class="pk-vs">VS</div>
          <div class="pk-player pk-opp">
            <div class="pk-avatar">${opponent.avatar || '🤖'}</div>
            <div class="pk-name">${App.escape(opponent.name)}</div>
            <div class="pk-score">${oppScore}</div>
          </div>
        </div>

        <!-- 进度条 -->
        <div class="pk-progress">
          ${questions.map((_, i) => `<div class="pk-progress-dot ${i < currentIdx ? 'done' : ''} ${i === currentIdx ? 'current' : ''}"></div>`).join('')}
        </div>

        <!-- 题目 -->
        <div class="pk-question-card">
          <div class="pk-q-num">第 ${currentIdx + 1} / ${questions.length} 题</div>
          <div class="pk-q-text">${App.escape(q.q)}</div>
          <div class="pk-options">
            ${q.opts.map((opt, i) => `
              <div class="pk-option" data-idx="${i}" onclick="ArenaView.answer(${i})">
                <span class="pk-option-letter">${String.fromCharCode(65 + i)}</span>
                <span class="pk-option-text">${App.escape(opt)}</span>
              </div>
            `).join('')}
          </div>
        </div>
      </div>
    `;
  },

  // 答题
  answer(idx) {
    if (!this.state) return;
    const { questions, currentIdx } = this.state;
    const q = questions[currentIdx];
    const elapsed = (Date.now() - this.state.startTime) / 1000;
    const correct = idx === q.ans;
    const score = correct ? Math.round(10 + Math.max(0, (10 - elapsed)) * 1.5) : 0;

    this.state.myAnswers.push({ correct, time: elapsed, score });
    this.state.myScore += score;
    this.state.oppScore += this.state.oppAnswers[currentIdx].score;

    // 显示答题反馈
    const options = document.querySelectorAll('.pk-option');
    options.forEach(opt => {
      opt.style.pointerEvents = 'none';
      const optIdx = parseInt(opt.dataset.idx);
      if (optIdx === q.ans) opt.classList.add('pk-correct');
      else if (optIdx === idx) opt.classList.add('pk-wrong');
    });

    setTimeout(() => {
      this.state.currentIdx++;
      if (this.state.currentIdx < questions.length) {
        this.renderQuestion();
      } else {
        this.showResult();
      }
    }, 1200);
  },

  // 显示结果
  showResult() {
    const view = document.getElementById('view');
    if (!view || !this.state) return;
    const { opponent, myScore, oppScore, myAnswers, oppAnswers } = this.state;
    const myCorrect = myAnswers.filter(a => a.correct).length;
    const oppCorrect = oppAnswers.filter(a => a.correct).length;
    const result = myScore > oppScore ? 'win' : (myScore < oppScore ? 'lose' : 'draw');

    if (result !== 'draw') this.saveRecord(result);

    view.innerHTML = `
      <div class="pk-result-page">
        <div class="pk-result-banner ${result}">
          <div class="pk-result-emoji">${result === 'win' ? '🏆' : result === 'lose' ? '😢' : '🤝'}</div>
          <div class="pk-result-text">${result === 'win' ? '胜利！' : result === 'lose' ? '失败' : '平局'}</div>
        </div>

        <div class="pk-result-scores">
          <div class="pk-result-player">
            <div class="pk-avatar">${(App.currentUser.nickname || App.currentUser.username || '?')[0].toUpperCase()}</div>
            <div class="pk-name">我</div>
            <div class="pk-result-score">${myScore}</div>
            <div class="pk-result-detail">答对 ${myCorrect}/5</div>
          </div>
          <div class="pk-result-vs">VS</div>
          <div class="pk-result-player">
            <div class="pk-avatar">${opponent.avatar || '🤖'}</div>
            <div class="pk-name">${App.escape(opponent.name)}</div>
            <div class="pk-result-score">${oppScore}</div>
            <div class="pk-result-detail">答对 ${oppCorrect}/5</div>
          </div>
        </div>

        <div class="pk-result-actions">
          <button class="btn btn-primary btn-block" onclick="ArenaView.startPK(${JSON.stringify(this.state.opponent).replace(/"/g, '&quot;')}, '${this.state.mode}')">再来一局</button>
          <button class="btn btn-ghost btn-block" style="margin-top:10px" onclick="App.navigate('/arena')">返回竞技场</button>
        </div>
      </div>
    `;
    this.state = null;
  },
};
