// 超级竞技场模块
window.Views = window.Views || {};
window.ArenaView = window.ArenaView || {};

ArenaView = {
  // 段位定义：name 段位名, levels 级数, icon 图标, color 主题色
  RANKS: [
    { id: 'bronze',  name: '青铜',   levels: 3, icon: '🥉', color: '#CD7F32' },
    { id: 'silver',  name: '白银',   levels: 3, icon: '🥈', color: '#C0C0C0' },
    { id: 'gold',    name: '黄金',   levels: 3, icon: '🥇', color: '#FFD700' },
    { id: 'platinum',name: '铂金',   levels: 3, icon: '💎', color: '#E5E4E2' },
    { id: 'diamond', name: '钻石',   levels: 5, icon: '💠', color: '#00CED1' },
    { id: 'master',  name: '大师',   levels: 5, icon: '🎖️', color: '#9932CC' },
    { id: 'king',    name: '王者',   levels: 5, icon: '👑', color: '#FF6B6B' },
    { id: 'god',     name: '战神',   levels: 5, icon: '⚔️', color: '#FF1744' },
  ],
  STARS_PER_LEVEL: 3,
  POINTS_PER_STAR: 100,

  // 计算总级数
  get totalLevels() { return this.RANKS.reduce((s, r) => s + r.levels, 0); },

  // PK 题库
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
    { q: '选择正确的翻译：「improve」', opts: ['改善', '印象', '实施', '包含'], ans: 0 },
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

  // 虚拟对手池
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

  state: null,

  // ===== 段位系统 =====
  // 获取当前段位数据 { rank, rankLevel, stars, points, record }
  getRankData() {
    const saved = JSON.parse(localStorage.getItem('lingua_arena_rank') || 'null');
    if (saved) return saved;
    const init = {
      rankIdx: 0,         // 青铜
      rankLevel: 1,       // 青铜 I
      stars: 0,
      points: 0,
      wins: 0,
      losses: 0,
      total: 0,
    };
    localStorage.setItem('lingua_arena_rank', JSON.stringify(init));
    return init;
  },

  saveRankData(data) {
    localStorage.setItem('lingua_arena_rank', JSON.stringify(data));
  },

  // 获取段位显示信息
  getRankDisplay() {
    const d = this.getRankData();
    const rank = this.RANKS[d.rankIdx];
    return {
      ...d,
      rankName: rank.name,
      rankIcon: rank.icon,
      rankColor: rank.color,
      levelText: `${rank.name} ${this._romanize(d.rankLevel)}`,
      starsPerLevel: this.STARS_PER_LEVEL,
      pointsPerStar: this.POINTS_PER_STAR,
      winRate: d.total > 0 ? Math.round(d.wins / d.total * 100) : 0,
    };
  },

  _romanize(n) {
    const map = ['', 'I', 'II', 'III', 'IV', 'V'];
    return map[n] || n;
  },

  // 计算 100 分制评分（正确 80% + 速度 20%）
  calculateScore(myAnswers, totalQuestions) {
    const correct = myAnswers.filter(a => a.correct).length;
    const accScore = Math.round((correct / totalQuestions) * 80);
    // 速度分：每题 10s 以内得满分，平均时间计算
    const avgTime = myAnswers.length > 0 ? myAnswers.reduce((s, a) => s + a.time, 0) / myAnswers.length : 10;
    const speedScore = Math.max(0, Math.round((1 - Math.min(avgTime, 10) / 10) * 20));
    return { score: accScore + speedScore, correct, accScore, speedScore, avgTime };
  },

  // 应用评分结果：积分→星→段升级
  applyScore(score, winLose) {
    const d = this.getRankData();
    const prev = { ...d };
    // 胜场获得积分，败场获得一半积分（保底），平局 60%
    let earnedPoints;
    if (winLose === 'win') earnedPoints = score;
    else if (winLose === 'draw') earnedPoints = Math.round(score * 0.6);
    else earnedPoints = Math.round(score * 0.3);

    d.points += earnedPoints;
    d.total++;
    if (winLose === 'win') d.wins++;
    else if (winLose === 'lose') d.losses++;

    const changes = {
      earnedPoints,
      starsGained: 0,
      levelsGained: 0,
      prevLevelText: `${this.RANKS[prev.rankIdx].name} ${this._romanize(prev.rankLevel)}`,
      newLevelText: '',
      maxReached: false,
    };

    // 积分转星
    while (d.points >= this.POINTS_PER_STAR) {
      d.points -= this.POINTS_PER_STAR;
      d.stars++;
      changes.starsGained++;
      // 3 星升级
      if (d.stars >= this.STARS_PER_LEVEL) {
        d.stars = 0;
        const curRank = this.RANKS[d.rankIdx];
        if (d.rankLevel < curRank.levels) {
          d.rankLevel++;
          changes.levelsGained++;
        } else {
          // 段位升级
          if (d.rankIdx < this.RANKS.length - 1) {
            d.rankIdx++;
            d.rankLevel = 1;
            changes.levelsGained++;
          } else {
            // 最高段位：星数保留满
            d.stars = this.STARS_PER_LEVEL - 1;
            changes.maxReached = true;
            break;
          }
        }
      }
    }

    changes.newLevelText = `${this.RANKS[d.rankIdx].name} ${this._romanize(d.rankLevel)}`;
    this.saveRankData(d);
    return changes;
  },

  // ===== 渲染 =====
  render() {
    const view = document.getElementById('view');
    if (!view) return;
    const myCode = ProfileView.getUserCode();
    const friends = ProfileView.getFriends();
    const rd = this.getRankDisplay();
    const progressPct = Math.min(100, Math.round((rd.points / this.POINTS_PER_STAR) * 100));

    view.innerHTML = `
      <div class="arena-page">
        <div class="arena-header">
          <div class="arena-logo">⚔️</div>
          <h1 class="arena-title">超级竞技场</h1>
          <p class="arena-subtitle">英语 PK 对战 · 争夺战神之位</p>
        </div>

        <!-- 当前段位卡片 -->
        <div class="rank-card" style="background: linear-gradient(135deg, ${rd.rankColor}33, ${rd.rankColor}11); border: 1px solid ${rd.rankColor}66;">
          <div class="rank-card-row">
            <div class="rank-icon-lg" style="color: ${rd.rankColor}">${rd.rankIcon}</div>
            <div class="rank-info">
              <div class="rank-name-lg" style="color: ${rd.rankColor}">${rd.levelText}</div>
              <div class="rank-stars">
                ${Array.from({ length: this.STARS_PER_LEVEL }).map((_, i) => `<span class="rank-star ${i < rd.stars ? 'on' : ''}">★</span>`).join('')}
              </div>
            </div>
            <div class="rank-stat-col">
              <div class="rank-stat-num">${rd.total}</div>
              <div class="rank-stat-label">总场次</div>
            </div>
            <div class="rank-stat-col">
              <div class="rank-stat-num" style="color: var(--green)">${rd.winRate}%</div>
              <div class="rank-stat-label">胜率</div>
            </div>
          </div>
          <div class="rank-progress-row">
            <span class="rank-progress-label">积分 ${rd.points} / ${this.POINTS_PER_STAR}</span>
            <div class="rank-progress-bar">
              <div class="rank-progress-fill" style="width: ${progressPct}%; background: ${rd.rankColor}"></div>
            </div>
          </div>
          <p class="muted" style="font-size:12px;margin-top:8px;text-align:center">100 积分 = 1 星 · 3 星升段</p>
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
            <li>对战后系统自动评分（满分 100）：胜利 100% 兑换积分，平局 60%，失败 30%</li>
            <li>100 积分 = 1 颗星，集满 3 颗星自动升段</li>
          </ul>
        </div>
      </div>
    `;
  },

  startRandomMatch() {
    const bot = this.BOT_POOL[Math.floor(Math.random() * this.BOT_POOL.length)];
    App.toast('匹配成功！对手：' + bot.name, 'success');
    setTimeout(() => this.startPK(bot, 'random'), 800);
  },

  showFriendInvite() {
    const friends = ProfileView.getFriends();
    if (friends.length === 0) {
      App.toast('还没有好友，请先添加好友');
      return;
    }
    document.querySelector('.arena-friends-section')?.scrollIntoView({ behavior: 'smooth' });
    App.toast('在下方好友列表中点击「挑战」即可开始 PK');
  },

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

  pickQuestions() {
    const pool = [...this.QUESTIONS];
    const picked = [];
    for (let i = 0; i < 5 && pool.length > 0; i++) {
      const idx = Math.floor(Math.random() * pool.length);
      picked.push(pool.splice(idx, 1)[0]);
    }
    return picked;
  },

  simulateOpponent(questions) {
    const accuracy = 0.5 + Math.random() * 0.35;
    return questions.map(() => {
      const correct = Math.random() < accuracy;
      const time = 3 + Math.random() * 8;
      return { correct, time, score: correct ? Math.round(10 + Math.max(0, (10 - time)) * 1.5) : 0 };
    });
  },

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

  renderQuestion() {
    const view = document.getElementById('view');
    if (!view || !this.state) return;
    const { opponent, questions, currentIdx, myScore, oppScore } = this.state;
    const q = questions[currentIdx];
    this.state.startTime = Date.now();

    view.innerHTML = `
      <div class="pk-page">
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

        <div class="pk-progress">
          ${questions.map((_, i) => `<div class="pk-progress-dot ${i < currentIdx ? 'done' : ''} ${i === currentIdx ? 'current' : ''}"></div>`).join('')}
        </div>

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

  showResult() {
    const view = document.getElementById('view');
    if (!view || !this.state) return;
    const { opponent, myScore, oppScore, myAnswers, oppAnswers, questions } = this.state;
    const myCorrect = myAnswers.filter(a => a.correct).length;
    const oppCorrect = oppAnswers.filter(a => a.correct).length;
    const result = myScore > oppScore ? 'win' : (myScore < oppScore ? 'lose' : 'draw');

    // 评分 & 段位计算
    const rating = this.calculateScore(myAnswers, questions.length);
    const changes = this.applyScore(rating.score, result);
    const rd = this.getRankDisplay();
    const prevDisplay = changes.prevLevelText;
    const newDisplay = changes.newLevelText;
    const promoted = changes.levelsGained > 0;

    const savedState = JSON.parse(JSON.stringify(this.state));
    this.state = null;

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

        <!-- 评分卡片 -->
        <div class="rating-card">
          <div class="rating-header">
            <span class="rating-label">综合评分</span>
            <span class="rating-score">${rating.score}<span class="rating-max">/100</span></span>
          </div>
          <div class="rating-breakdown">
            <div class="rating-item">
              <span>正确率 ${Math.round(rating.correct / 5 * 100)}%</span>
              <span>${rating.accScore} 分</span>
            </div>
            <div class="rating-item">
              <span>速度（平均 ${rating.avgTime.toFixed(1)}s）</span>
              <span>${rating.speedScore} 分</span>
            </div>
          </div>
          <div class="rating-gain-row">
            <span>本次获得积分</span>
            <span class="rating-gain">+${changes.earnedPoints}</span>
          </div>
        </div>

        <!-- 段位变化 -->
        <div class="rank-change-card" style="border: 1px solid ${rd.rankColor}55;">
          ${promoted ? `
            <div class="rank-change-head promote">🎉 升段！</div>
          ` : changes.starsGained > 0 ? `
            <div class="rank-change-head gain">✨ 获得 ${changes.starsGained} 颗星</div>
          ` : changes.maxReached ? `
            <div class="rank-change-head max">🔥 已达最高段位！</div>
          ` : `
            <div class="rank-change-head">📈 段位未变化</div>
          `}
          <div class="rank-change-row">
            <div class="rank-change-item">
              <div class="rank-change-label">之前</div>
              <div class="rank-change-level">${prevDisplay}</div>
              <div class="rank-stars">
                ${Array.from({ length: 3 }).map((_, i) => `<span class="rank-star">★</span>`).join('')}
              </div>
            </div>
            <div class="rank-change-arrow">→</div>
            <div class="rank-change-item">
              <div class="rank-change-label">当前</div>
              <div class="rank-change-level" style="color: ${rd.rankColor}">${newDisplay}</div>
              <div class="rank-stars">
                ${Array.from({ length: 3 }).map((_, i) => `<span class="rank-star ${i < rd.stars ? 'on' : ''}">★</span>`).join('')}
              </div>
            </div>
          </div>
          <div class="rank-change-progress">
            <span>积分 ${rd.points} / ${this.POINTS_PER_STAR}</span>
          </div>
        </div>

        <div class="pk-result-actions">
          <button class="btn btn-primary btn-block" onclick='ArenaView.reMatch(${JSON.stringify(savedState.opponent)}, "${savedState.mode}")'>再来一局</button>
          <button class="btn btn-ghost btn-block" style="margin-top:10px" onclick="App.navigate('/arena')">返回竞技场</button>
        </div>
      </div>
    `;
  },

  reMatch(opponent, mode) {
    this.startPK(opponent, mode);
  },
};
