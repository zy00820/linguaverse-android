// 客户端本地数据层：替代后端 API，使用 localStorage 持久化
// 使应用可作为独立安卓 APK 运行，无需服务器
(function () {
  const COURSES = window.__COURSES_DATA__;
  const ACH_DEF = window.__ACHIEVEMENTS_DATA__;

  const KEYS = {
    users: 'lv_users',
    session: 'lv_session',
    progress: 'lv_progress',
    posts: 'lv_posts',
  };

  function read(key, def) {
    try { const v = localStorage.getItem(key); return v ? JSON.parse(v) : def; }
    catch (e) { return def; }
  }
  function write(key, val) { localStorage.setItem(key, JSON.stringify(val)); }

  // 简单哈希（非安全用途，仅本地演示）
  function hash(s) {
    let h = 0;
    for (let i = 0; i < s.length; i++) { h = ((h << 5) - h) + s.charCodeAt(i); h |= 0; }
    return String(h);
  }

  function getUsers() { return read(KEYS.users, { users: [] }); }
  function saveUsers(u) { write(KEYS.users, u); }

  function getSession() { return read(KEYS.session, null); }
  function setSession(s) { if (s) write(KEYS.session, s); else localStorage.removeItem(KEYS.session); }

  function getAllProgress() { return read(KEYS.progress, { records: {} }); }
  function saveAllProgress(p) { write(KEYS.progress, p); }

  function getUserProgress(userId) {
    const all = getAllProgress();
    if (!all.records[userId]) {
      all.records[userId] = {
        userId,
        lessons: {},
        languages: {},
        streak: { count: 0, lastDate: null },
        points: 0,
        achievements: [],
        stats: {
          lessonsCompleted: 0, vocabularyCorrect: 0, grammarCorrect: 0,
          listeningCorrect: 0, speakingDone: 0, perfectModules: [],
          postsCreated: 0, daysActive: [], levelsCompleted: [],
        },
        lastActive: null,
      };
      saveAllProgress(all);
    }
    return all.records[userId];
  }
  function saveUserProgress(userId, p) {
    const all = getAllProgress();
    all.records[userId] = p;
    saveAllProgress(all);
  }

  function getPosts() { return read(KEYS.posts, { posts: [], nextId: 1 }); }
  function savePosts(p) { write(KEYS.posts, p); }

  function todayStr() { return new Date().toISOString().slice(0, 10); }

  function updateStreak(progress) {
    const today = todayStr();
    const s = progress.streak || { count: 0, lastDate: null };
    if (s.lastDate !== today) {
      const yesterday = new Date(Date.now() - 86400000).toISOString().slice(0, 10);
      s.count = (s.lastDate === yesterday) ? s.count + 1 : 1;
      s.lastDate = today;
    }
    progress.streak = s;
    const days = progress.stats.daysActive || [];
    if (!days.includes(today)) { days.push(today); progress.stats.daysActive = days; }
    progress.lastActive = today;
  }

  function isLevelComplete(progress, courseId, level) {
    const lessons = level.lessons || [];
    if (!lessons.length) return false;
    return lessons.every(l => { const r = (progress.lessons || {})[l.id]; return r && r.completed; });
  }

  function evaluateAchievements(progress) {
    const all = ACH_DEF.achievements;
    const unlocked = new Set(progress.achievements || []);
    const newly = [];
    const stats = progress.stats || {};
    for (const ach of all) {
      if (unlocked.has(ach.id)) continue;
      const c = ach.condition; let ok = false;
      switch (c.type) {
        case 'lessons_completed': ok = stats.lessonsCompleted >= c.value; break;
        case 'streak': ok = (progress.streak || {}).count >= c.value; break;
        case 'perfect_module': ok = (stats.perfectModules || []).includes(c.module); break;
        case 'speaking_done': ok = stats.speakingDone >= (c.value || 1); break;
        case 'languages_started': ok = Object.keys(progress.languages || {}).length >= c.value; break;
        case 'posts_created': ok = stats.postsCreated >= c.value; break;
        case 'level_completed': ok = (stats.levelsCompleted || []).length > 0; break;
      }
      if (ok) {
        unlocked.add(ach.id);
        progress.points = (progress.points || 0) + (ach.points || 0);
        newly.push(ach);
      }
    }
    progress.achievements = Array.from(unlocked);
    return newly;
  }

  function getRank(points) {
    let rank = ACH_DEF.ranks[0];
    for (const r of ACH_DEF.ranks) if (points >= r.min) rank = r;
    return rank;
  }

  // ===== 模拟 API =====
  window.API = {
    getToken: () => getSession() ? 'local' : null,
    setToken: () => {},

    auth: {
      register: (b) => {
        const { username, password, nickname, targetLanguage } = b;
        if (!username || !password) throw Object.assign(new Error('用户名和密码不能为空'), { status: 400 });
        if (username.length < 3) throw Object.assign(new Error('用户名至少3个字符'), { status: 400 });
        if (password.length < 6) throw Object.assign(new Error('密码至少6个字符'), { status: 400 });
        const data = getUsers();
        if (data.users.find(u => u.username === username)) throw Object.assign(new Error('用户名已存在'), { status: 409 });
        const user = {
          id: 'u_' + Date.now() + '_' + Math.random().toString(36).slice(2, 8),
          username, password: hash(password),
          nickname: nickname || username,
          targetLanguage: targetLanguage || 'en',
          createdAt: new Date().toISOString(),
        };
        data.users.push(user); saveUsers(data);
        setSession({ userId: user.id });
        return { token: 'local', user: { id: user.id, username: user.username, nickname: user.nickname, targetLanguage: user.targetLanguage, createdAt: user.createdAt } };
      },
      login: (b) => {
        const { username, password } = b;
        if (!username || !password) throw Object.assign(new Error('用户名和密码不能为空'), { status: 400 });
        const data = getUsers();
        const user = data.users.find(u => u.username === username);
        if (!user || user.password !== hash(password)) throw Object.assign(new Error('用户名或密码错误'), { status: 401 });
        setSession({ userId: user.id });
        return { token: 'local', user: { id: user.id, username: user.username, nickname: user.nickname, targetLanguage: user.targetLanguage, createdAt: user.createdAt } };
      },
      me: () => {
        const s = getSession(); if (!s) throw Object.assign(new Error('未登录'), { status: 401 });
        const data = getUsers();
        const u = data.users.find(x => x.id === s.userId);
        if (!u) throw Object.assign(new Error('用户不存在'), { status: 404 });
        return { id: u.id, username: u.username, nickname: u.nickname, targetLanguage: u.targetLanguage, createdAt: u.createdAt };
      },
    },

    courses: {
      list: () => {
        const courses = COURSES.courses.map(c => ({
          id: c.id, name: c.name, nameEn: c.nameEn, flag: c.flag, voice: c.voice, description: c.description,
          levels: c.levels.map(l => ({
            id: l.id, name: l.name, cefr: l.cefr, description: l.description,
            lessonCount: (l.lessons || []).length,
            lessons: (l.lessons || []).map(les => ({ id: les.id, title: les.title, description: les.description })),
          })),
        }));
        return { courses };
      },
      get: (id) => {
        const c = COURSES.courses.find(x => x.id === id);
        if (!c) throw Object.assign(new Error('课程不存在'), { status: 404 });
        return { course: c };
      },
      lesson: (cid, lid, leid) => {
        const s = getSession(); if (!s) throw Object.assign(new Error('未登录'), { status: 401 });
        const c = COURSES.courses.find(x => x.id === cid);
        if (!c) throw Object.assign(new Error('课程不存在'), { status: 404 });
        const level = c.levels.find(l => l.id === lid);
        if (!level) throw Object.assign(new Error('级别不存在'), { status: 404 });
        const lesson = (level.lessons || []).find(l => l.id === leid);
        if (!lesson) throw Object.assign(new Error('课程节不存在'), { status: 404 });
        const progress = getUserProgress(s.userId);
        return {
          course: { id: c.id, name: c.name, flag: c.flag, voice: c.voice },
          level: { id: level.id, name: level.name, cefr: level.cefr },
          lesson, progress: progress.lessons[lesson.id] || null,
        };
      },
    },

    learning: {
      submit: (b) => {
        const s = getSession(); if (!s) throw Object.assign(new Error('未登录'), { status: 401 });
        const { courseId, levelId, lessonId, module, correct, total, speakingCount } = b;
        const valid = ['vocabulary', 'grammar', 'listening', 'speaking'];
        if (!valid.includes(module)) throw Object.assign(new Error('无效模块'), { status: 400 });
        const c = COURSES.courses.find(x => x.id === courseId);
        if (!c) throw Object.assign(new Error('课程不存在'), { status: 404 });
        const level = c.levels.find(l => l.id === levelId);
        if (!level) throw Object.assign(new Error('级别不存在'), { status: 404 });
        const lesson = (level.lessons || []).find(l => l.id === lessonId);
        if (!lesson) throw Object.assign(new Error('课程节不存在'), { status: 404 });

        const progress = getUserProgress(s.userId);
        if (!progress.lessons[lessonId]) {
          progress.lessons[lessonId] = { courseId, levelId, vocabulary: null, grammar: null, listening: null, speaking: null, completed: false, score: 0 };
        }
        const lp = progress.lessons[lessonId];
        if (!progress.languages[courseId]) progress.languages[courseId] = { started: true, lessonsDone: 0, totalScore: 0 };
        const stats = progress.stats;

        if (module === 'speaking') {
          const cnt = speakingCount || 1;
          lp.speaking = { done: true, count: cnt };
          stats.speakingDone = (stats.speakingDone || 0) + cnt;
        } else {
          const cc = Number(correct) || 0, tt = Number(total) || 0;
          const ratio = tt > 0 ? cc / tt : 0;
          lp[module] = { correct: cc, total: tt, ratio, done: true };
          if (module === 'vocabulary') stats.vocabularyCorrect = (stats.vocabularyCorrect || 0) + cc;
          if (module === 'grammar') stats.grammarCorrect = (stats.grammarCorrect || 0) + cc;
          if (module === 'listening') stats.listeningCorrect = (stats.listeningCorrect || 0) + cc;
          if (tt > 0 && cc === tt && !(stats.perfectModules || []).includes(module)) {
            stats.perfectModules = (stats.perfectModules || []).concat(module);
          }
        }

        const allDone = lp.vocabulary && lp.vocabulary.done && lp.grammar && lp.grammar.done && lp.listening && lp.listening.done && lp.speaking && lp.speaking.done;
        const was = lp.completed;
        if (allDone) {
          const v = lp.vocabulary.ratio || 0, g = lp.grammar.ratio || 0, l = lp.listening.ratio || 0;
          lp.score = Math.round(((v + g + l) / 3) * 100);
          lp.completed = true;
          if (!was) {
            stats.lessonsCompleted = (stats.lessonsCompleted || 0) + 1;
            progress.languages[courseId].lessonsDone = (progress.languages[courseId].lessonsDone || 0) + 1;
            progress.languages[courseId].totalScore = (progress.languages[courseId].totalScore || 0) + lp.score;
          }
        }
        updateStreak(progress);
        const levelsCompleted = stats.levelsCompleted || [];
        if (!levelsCompleted.includes(levelId) && isLevelComplete(progress, courseId, level)) stats.levelsCompleted = levelsCompleted.concat(levelId);
        const newly = evaluateAchievements(progress);
        saveUserProgress(s.userId, progress);
        return { lessonProgress: lp, completed: lp.completed, score: lp.score, points: progress.points, streak: progress.streak, newlyUnlocked: newly };
      },
    },

    progress: {
      get: () => {
        const s = getSession(); if (!s) throw Object.assign(new Error('未登录'), { status: 401 });
        const p = getUserProgress(s.userId);
        const rank = getRank(p.points || 0);
        const unlocked = (p.achievements || []).map(id => ACH_DEF.achievements.find(a => a.id === id)).filter(Boolean);
        return { points: p.points || 0, rank, streak: p.streak, stats: p.stats, languages: p.languages, lessons: p.lessons, achievements: unlocked, totalAchievements: ACH_DEF.achievements.length, lastActive: p.lastActive };
      },
      detail: () => {
        const s = getSession(); if (!s) throw Object.assign(new Error('未登录'), { status: 401 });
        const p = getUserProgress(s.userId);
        const detail = COURSES.courses.map(course => {
          const levels = course.levels.map(level => {
            const lessons = (level.lessons || []).map(les => {
              const lp = (p.lessons || {})[les.id];
              return { id: les.id, title: les.title, completed: !!(lp && lp.completed), score: lp ? lp.score : 0,
                modules: lp ? { vocabulary: !!(lp.vocabulary && lp.vocabulary.done), grammar: !!(lp.grammar && lp.grammar.done), listening: !!(lp.listening && lp.listening.done), speaking: !!(lp.speaking && lp.speaking.done) } : { vocabulary: false, grammar: false, listening: false, speaking: false } };
            });
            const done = lessons.filter(l => l.completed).length;
            return { id: level.id, name: level.name, cefr: level.cefr, total: lessons.length, done, progress: lessons.length ? Math.round(done / lessons.length * 100) : 0, lessons };
          });
          const totalLessons = levels.reduce((a, l) => a + l.total, 0);
          const doneLessons = levels.reduce((a, l) => a + l.done, 0);
          return { id: course.id, name: course.name, flag: course.flag, voice: course.voice, totalLessons, doneLessons, progress: totalLessons ? Math.round(doneLessons / totalLessons * 100) : 0, levels };
        });
        return { detail };
      },
    },

    recommend: {
      get: () => {
        const s = getSession(); if (!s) throw Object.assign(new Error('未登录'), { status: 401 });
        const p = getUserProgress(s.userId);
        const rank = getRank(p.points || 0);
        const langProgress = p.languages || {};
        let primaryLang = null, maxLessons = -1;
        for (const cid in langProgress) { if ((langProgress[cid].lessonsDone || 0) > maxLessons) { maxLessons = langProgress[cid].lessonsDone || 0; primaryLang = cid; } }
        if (!primaryLang) primaryLang = COURSES.courses[0].id;
        const primaryCourse = COURSES.courses.find(c => c.id === primaryLang);
        let nextLesson = null, nextLevel = null;
        if (primaryCourse) {
          for (const level of primaryCourse.levels) {
            for (const les of (level.lessons || [])) {
              const lp = (p.lessons || {})[les.id];
              if (!lp || !lp.completed) { nextLesson = les; nextLevel = level; break; }
            }
            if (nextLesson) break;
          }
        }
        const moduleAccuracy = (m) => { let t = 0, c = 0; for (const id in p.lessons) { const lp = p.lessons[id]; if (lp[m] && lp[m].done) { t += lp[m].total || 0; c += lp[m].correct || 0; } } return t > 0 ? c / t : null; };
        const mods = ['vocabulary', 'grammar', 'listening'].map(m => ({ module: m, accuracy: moduleAccuracy(m) })).filter(w => w.accuracy !== null).sort((a, b) => a.accuracy - b.accuracy);
        const weakest = mods.length ? mods[0] : null;
        const mNames = { vocabulary: '单词记忆', grammar: '语法练习', listening: '听力训练', speaking: '口语跟读' };
        const path = [];
        if (nextLesson) {
          let order = ['vocabulary', 'grammar', 'listening', 'speaking'];
          if (weakest && weakest.accuracy < 0.7) order = [weakest.module, ...order.filter(m => m !== weakest.module)];
          path.push({ type: 'continue', title: '继续学习：' + nextLesson.title, description: nextLesson.description || '完成本节全部模块以推进进度。', courseId: primaryLang, levelId: nextLevel ? nextLevel.id : null, lessonId: nextLesson.id, suggestedOrder: order, reason: (weakest && weakest.accuracy < 0.7) ? '检测到你在「' + mNames[weakest.module] + '」正确率较低（' + Math.round(weakest.accuracy * 100) + '%），建议优先强化。' : '按推荐顺序逐模块攻克本节内容。' });
        } else if (primaryCourse) {
          path.push({ type: 'complete', title: primaryCourse.name + '已全部完成！', description: '你已完成该语言全部课程，太棒了！' });
        }
        const studied = Object.keys(langProgress);
        const notStudied = COURSES.courses.filter(c => !studied.includes(c.id));
        if (notStudied.length > 0 && (maxLessons >= 3 || studied.length === 0)) {
          const sug = notStudied[0];
          path.push({ type: 'new_language', title: '开启新语言：' + sug.name + ' ' + sug.flag, description: sug.description, courseId: sug.id, reason: '多掌握一门语言，开启「多语种探索者」成就！' });
        }
        return { primaryLanguage: primaryCourse ? { id: primaryCourse.id, name: primaryCourse.name, flag: primaryCourse.flag } : null, nextLesson: nextLesson ? { id: nextLesson.id, title: nextLesson.title, courseId: primaryLang, levelId: nextLevel ? nextLevel.id : null } : null, weakest: weakest ? { ...weakest, name: mNames[weakest.module] } : null, path, dailyGoal: { title: '今日学习目标', target: Math.max(1, 3 - Math.min(2, (p.stats.lessonsCompleted || 0) % 3)), streak: p.streak, points: p.points, rank } };
      },
    },

    community: {
      list: (lang) => {
        const s = getSession();
        const data = getPosts();
        let posts = data.posts;
        if (lang) posts = posts.filter(p => p.lang === lang || p.lang === 'all');
        return { posts: posts.slice().reverse() };
      },
      create: (b) => {
        const s = getSession(); if (!s) throw Object.assign(new Error('未登录'), { status: 401 });
        const { title, content, lang } = b;
        if (!title || !content) throw Object.assign(new Error('标题和内容不能为空'), { status: 400 });
        const data = getPosts();
        const u = getUsers().users.find(x => x.id === s.userId);
        const post = { id: data.nextId++, title: title.trim(), content: content.trim(), lang: lang || 'all', author: u ? u.nickname || u.username : '匿名', authorId: s.userId, createdAt: new Date().toISOString(), likes: 0, likedBy: [], comments: [] };
        data.posts.push(post); savePosts(data);
        const p = getUserProgress(s.userId);
        p.stats.postsCreated = (p.stats.postsCreated || 0) + 1;
        const newly = evaluateAchievements(p);
        saveUserProgress(s.userId, p);
        return { post, newlyUnlocked: newly };
      },
      like: (id) => {
        const s = getSession(); if (!s) throw Object.assign(new Error('未登录'), { status: 401 });
        const data = getPosts();
        const post = data.posts.find(p => p.id === Number(id));
        if (!post) throw Object.assign(new Error('帖子不存在'), { status: 404 });
        post.likedBy = post.likedBy || [];
        if (post.likedBy.includes(s.userId)) { post.likedBy = post.likedBy.filter(u => u !== s.userId); post.likes = Math.max(0, (post.likes || 0) - 1); }
        else { post.likedBy.push(s.userId); post.likes = (post.likes || 0) + 1; }
        savePosts(data);
        return { likes: post.likes, liked: post.likedBy.includes(s.userId) };
      },
      comment: (id, content) => {
        const s = getSession(); if (!s) throw Object.assign(new Error('未登录'), { status: 401 });
        if (!content || !content.trim()) throw Object.assign(new Error('评论内容不能为空'), { status: 400 });
        const data = getPosts();
        const post = data.posts.find(p => p.id === Number(id));
        if (!post) throw Object.assign(new Error('帖子不存在'), { status: 404 });
        const u = getUsers().users.find(x => x.id === s.userId);
        const comment = { id: (post.comments || []).length + 1, author: u ? u.nickname || u.username : '匿名', authorId: s.userId, content: content.trim(), createdAt: new Date().toISOString() };
        post.comments = (post.comments || []).concat(comment);
        savePosts(data);
        return { comment };
      },
    },

    achievements: {
      get: () => {
        const s = getSession(); if (!s) throw Object.assign(new Error('未登录'), { status: 401 });
        const p = getUserProgress(s.userId);
        const unlocked = new Set(p.achievements || []);
        const rank = getRank(p.points || 0);
        return {
          achievements: ACH_DEF.achievements.map(a => ({ ...a, unlocked: unlocked.has(a.id) })),
          ranks: ACH_DEF.ranks, currentRank: rank, points: p.points || 0, unlockedCount: unlocked.size,
        };
      },
    },
  };

  // 退出登录清除会话
  window.__logout = () => setSession(null);
})();
