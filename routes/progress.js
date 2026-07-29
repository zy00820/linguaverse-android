const express = require('express');
const { authRequired } = require('../middleware/auth');
const { getUserProgress, readJSON } = require('../lib/storage');
const { getRank, getAchievementsDef } = require('../lib/achievements');

const router = express.Router();

function getCoursesData() {
  return readJSON('courses.json');
}

// 当前用户进度概览
router.get('/', authRequired, (req, res) => {
  const progress = getUserProgress(req.userId);
  const rank = getRank(progress.points || 0);
  const def = getAchievementsDef();
  const unlocked = (progress.achievements || []).map(id => def.achievements.find(a => a.id === id)).filter(Boolean);
  res.json({
    points: progress.points || 0,
    rank,
    streak: progress.streak,
    stats: progress.stats,
    languages: progress.languages,
    lessons: progress.lessons,
    achievements: unlocked,
    totalAchievements: def.achievements.length,
    lastActive: progress.lastActive,
  });
});

// 各课程的完成度详情（用于进度页可视化）
router.get('/detail', authRequired, (req, res) => {
  const progress = getUserProgress(req.userId);
  const data = getCoursesData();
  const detail = data.courses.map(course => {
    const levels = course.levels.map(level => {
      const lessons = (level.lessons || []).map(les => {
        const lp = (progress.lessons || {})[les.id];
        return {
          id: les.id,
          title: les.title,
          completed: !!(lp && lp.completed),
          score: lp ? lp.score : 0,
          modules: lp ? {
            vocabulary: !!(lp.vocabulary && lp.vocabulary.done),
            grammar: !!(lp.grammar && lp.grammar.done),
            listening: !!(lp.listening && lp.listening.done),
            speaking: !!(lp.speaking && lp.speaking.done),
          } : { vocabulary: false, grammar: false, listening: false, speaking: false },
        };
      });
      const doneCount = lessons.filter(l => l.completed).length;
      return {
        id: level.id,
        name: level.name,
        cefr: level.cefr,
        total: lessons.length,
        done: doneCount,
        progress: lessons.length ? Math.round((doneCount / lessons.length) * 100) : 0,
        lessons,
      };
    });
    const totalLessons = levels.reduce((s, l) => s + l.total, 0);
    const doneLessons = levels.reduce((s, l) => s + l.done, 0);
    return {
      id: course.id,
      name: course.name,
      flag: course.flag,
      voice: course.voice,
      totalLessons,
      doneLessons,
      progress: totalLessons ? Math.round((doneLessons / totalLessons) * 100) : 0,
      levels,
    };
  });
  res.json({ detail });
});

module.exports = router;
