const express = require('express');
const { authRequired } = require('../middleware/auth');
const { getUserProgress, saveUserProgress, readJSON } = require('../lib/storage');
const { evaluateAchievements, isLevelComplete } = require('../lib/achievements');

const router = express.Router();

function getCoursesData() {
  return readJSON('courses.json');
}

function todayStr() {
  return new Date().toISOString().slice(0, 10);
}

function updateStreak(progress) {
  const today = todayStr();
  const streak = progress.streak || { count: 0, lastDate: null };
  if (streak.lastDate === today) {
    // already counted today
  } else {
    const yesterday = new Date(Date.now() - 86400000).toISOString().slice(0, 10);
    if (streak.lastDate === yesterday) {
      streak.count += 1;
    } else {
      streak.count = 1;
    }
    streak.lastDate = today;
  }
  progress.streak = streak;
  // 记录活跃天数
  const days = progress.stats.daysActive || [];
  if (!days.includes(today)) {
    days.push(today);
    progress.stats.daysActive = days;
  }
  progress.lastActive = today;
}

// 提交模块学习结果
router.post('/submit', authRequired, (req, res) => {
  const { courseId, levelId, lessonId, module, correct, total, speakingCount } = req.body || {};
  if (!lessonId || !module) {
    return res.status(400).json({ error: '缺少必要参数' });
  }
  const validModules = ['vocabulary', 'grammar', 'listening', 'speaking'];
  if (!validModules.includes(module)) {
    return res.status(400).json({ error: '无效的模块类型' });
  }

  const data = getCoursesData();
  const course = data.courses.find(c => c.id === courseId);
  if (!course) return res.status(404).json({ error: '课程不存在' });
  const level = course.levels.find(l => l.id === levelId);
  if (!level) return res.status(404).json({ error: '级别不存在' });
  const lesson = (level.lessons || []).find(l => l.id === lessonId);
  if (!lesson) return res.status(404).json({ error: '课程节不存在' });

  const progress = getUserProgress(req.userId);
  if (!progress.lessons[lessonId]) {
    progress.lessons[lessonId] = {
      courseId,
      levelId,
      vocabulary: null,
      grammar: null,
      listening: null,
      speaking: null,
      completed: false,
      score: 0,
    };
  }
  const lp = progress.lessons[lessonId];

  // 标记语言已开始
  if (!progress.languages[courseId]) {
    progress.languages[courseId] = { started: true, lessonsDone: 0, totalScore: 0 };
  }

  const stats = progress.stats;
  let perfectThisTime = false;

  if (module === 'speaking') {
    const cnt = speakingCount || 1;
    lp.speaking = { done: true, count: cnt };
    stats.speakingDone = (stats.speakingDone || 0) + cnt;
  } else {
    const c = Number(correct) || 0;
    const t = Number(total) || 0;
    const ratio = t > 0 ? c / t : 0;
    lp[module] = { correct: c, total: t, ratio, done: true };
    if (module === 'vocabulary') stats.vocabularyCorrect = (stats.vocabularyCorrect || 0) + c;
    if (module === 'grammar') stats.grammarCorrect = (stats.grammarCorrect || 0) + c;
    if (module === 'listening') stats.listeningCorrect = (stats.listeningCorrect || 0) + c;
    if (t > 0 && c === t) {
      perfectThisTime = true;
      if (!(stats.perfectModules || []).includes(module)) {
        stats.perfectModules = (stats.perfectModules || []).concat(module);
      }
    }
  }

  // 计算课程节是否完成（4 个模块均完成）
  const allDone = lp.vocabulary && lp.vocabulary.done && lp.grammar && lp.grammar.done &&
    lp.listening && lp.listening.done && lp.speaking && lp.speaking.done;
  const wasCompleted = lp.completed;
  if (allDone) {
    // 计算综合得分（满分100）
    const v = lp.vocabulary.ratio || 0;
    const g = lp.grammar.ratio || 0;
    const l = lp.listening.ratio || 0;
    lp.score = Math.round(((v + g + l) / 3) * 100);
    lp.completed = true;
    if (!wasCompleted) {
      stats.lessonsCompleted = (stats.lessonsCompleted || 0) + 1;
      progress.languages[courseId].lessonsDone = (progress.languages[courseId].lessonsDone || 0) + 1;
      progress.languages[courseId].totalScore = (progress.languages[courseId].totalScore || 0) + lp.score;
    }
  }

  // 连续学习天数
  updateStreak(progress);

  // 级别完成检查
  const levelsCompleted = stats.levelsCompleted || [];
  if (!levelsCompleted.includes(levelId) && isLevelComplete(progress, courseId, level)) {
    stats.levelsCompleted = levelsCompleted.concat(levelId);
  }

  // 成就评估
  const newlyUnlocked = evaluateAchievements(progress);

  saveUserProgress(req.userId, progress);

  res.json({
    lessonProgress: lp,
    completed: lp.completed,
    score: lp.score,
    points: progress.points,
    streak: progress.streak,
    newlyUnlocked,
  });
});

module.exports = router;
