// 成就评估与解锁引擎
const { readJSON } = require('./storage');

function getAchievementsDef() {
  return readJSON('achievements.json');
}

function getRank(points) {
  const def = getAchievementsDef();
  const ranks = def.ranks || [];
  let rank = ranks[0];
  for (const r of ranks) {
    if (points >= r.min) rank = r;
  }
  return rank;
}

// 根据用户进度评估并解锁新成就，返回新解锁的成就列表
function evaluateAchievements(progress) {
  const def = getAchievementsDef();
  const all = def.achievements || [];
  const unlocked = new Set(progress.achievements || []);
  const newlyUnlocked = [];
  const stats = progress.stats || {};

  for (const ach of all) {
    if (unlocked.has(ach.id)) continue;
    const c = ach.condition;
    let ok = false;
    switch (c.type) {
      case 'lessons_completed':
        ok = stats.lessonsCompleted >= c.value;
        break;
      case 'streak':
        ok = (progress.streak || {}).count >= c.value;
        break;
      case 'perfect_module':
        ok = (stats.perfectModules || []).includes(c.module);
        break;
      case 'speaking_done':
        ok = stats.speakingDone >= (c.value || 1);
        break;
      case 'languages_started':
        ok = Object.keys(progress.languages || {}).length >= c.value;
        break;
      case 'posts_created':
        ok = stats.postsCreated >= c.value;
        break;
      case 'level_completed':
        ok = (stats.levelsCompleted || []).length > 0;
        break;
    }
    if (ok) {
      unlocked.add(ach.id);
      progress.points = (progress.points || 0) + (ach.points || 0);
      newlyUnlocked.push(ach);
    }
  }
  progress.achievements = Array.from(unlocked);
  return newlyUnlocked;
}

// 计算从课程结构中某语言某级别的完成情况
function isLevelComplete(progress, courseId, level) {
  const lessons = (level.lessons || []);
  if (!lessons.length) return false;
  return lessons.every(l => {
    const rec = (progress.lessons || {})[l.id];
    return rec && rec.completed;
  });
}

module.exports = { getAchievementsDef, getRank, evaluateAchievements, isLevelComplete };
