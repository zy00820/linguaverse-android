const express = require('express');
const { authRequired } = require('../middleware/auth');
const { getUserProgress } = require('../lib/storage');
const { getAchievementsDef, getRank } = require('../lib/achievements');

const router = express.Router();

// 所有成就定义 + 当前用户解锁状态
router.get('/', authRequired, (req, res) => {
  const def = getAchievementsDef();
  const progress = getUserProgress(req.userId);
  const unlocked = new Set(progress.achievements || []);
  const rank = getRank(progress.points || 0);
  const achievements = def.achievements.map(a => ({
    ...a,
    unlocked: unlocked.has(a.id),
  }));
  res.json({
    achievements,
    ranks: def.ranks,
    currentRank: rank,
    points: progress.points || 0,
    unlockedCount: unlocked.size,
  });
});

module.exports = router;
