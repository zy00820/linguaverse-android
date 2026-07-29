const express = require('express');
const { authRequired } = require('../middleware/auth');
const { getUserProgress, readJSON } = require('../lib/storage');
const { getRank } = require('../lib/achievements');

const router = express.Router();

function getCoursesData() {
  return readJSON('courses.json');
}

// 计算某模块类型的平均正确率
function moduleAccuracy(progress, moduleType) {
  let total = 0, correct = 0;
  for (const id in progress.lessons) {
    const lp = progress.lessons[id];
    if (lp[moduleType] && lp[moduleType].done) {
      total += lp[moduleType].total || 0;
      correct += lp[moduleType].correct || 0;
    }
  }
  return total > 0 ? correct / total : null;
}

router.get('/', authRequired, (req, res) => {
  const progress = getUserProgress(req.userId);
  const data = getCoursesData();
  const rank = getRank(progress.points || 0);

  // 1) 确定主语言：用户进度最多的语言，或目标语言
  const langProgress = progress.languages || {};
  let primaryLang = null;
  let maxLessons = -1;
  for (const cid in langProgress) {
    if ((langProgress[cid].lessonsDone || 0) > maxLessons) {
      maxLessons = langProgress[cid].lessonsDone || 0;
      primaryLang = cid;
    }
  }
  // 若尚无进度，取第一个课程作为起步
  if (!primaryLang) {
    primaryLang = data.courses[0].id;
  }
  const primaryCourse = data.courses.find(c => c.id === primaryLang);

  // 2) 找到下一节未完成课程
  let nextLesson = null;
  let nextLevel = null;
  if (primaryCourse) {
    for (const level of primaryCourse.levels) {
      for (const les of (level.lessons || [])) {
        const lp = (progress.lessons || {})[les.id];
        if (!lp || !lp.completed) {
          nextLesson = les;
          nextLevel = level;
          break;
        }
      }
      if (nextLesson) break;
    }
  }

  // 3) 薄弱环节分析
  const modules = ['vocabulary', 'grammar', 'listening'];
  const weaknesses = modules
    .map(m => ({ module: m, accuracy: moduleAccuracy(progress, m) }))
    .filter(w => w.accuracy !== null)
    .sort((a, b) => a.accuracy - b.accuracy);
  const weakest = weaknesses.length ? weaknesses[0] : null;
  const moduleNames = {
    vocabulary: '单词记忆',
    grammar: '语法练习',
    listening: '听力训练',
    speaking: '口语跟读',
  };

  // 4) 学习路径建议
  const path = [];
  if (nextLesson) {
    // 根据薄弱环节决定先学哪个模块
    let moduleOrder = ['vocabulary', 'grammar', 'listening', 'speaking'];
    if (weakest && weakest.accuracy < 0.7) {
      moduleOrder = [weakest.module, ...moduleOrder.filter(m => m !== weakest.module)];
    }
    path.push({
      type: 'continue',
      title: `继续学习：${nextLesson.title}`,
      description: nextLesson.description || '完成本节的全部模块以推进进度。',
      courseId: primaryLang,
      levelId: nextLevel ? nextLevel.id : null,
      lessonId: nextLesson.id,
      suggestedOrder: moduleOrder,
      reason: weakest && weakest.accuracy < 0.7
        ? `检测到你在「${moduleNames[weakest.module]}」正确率较低（${Math.round(weakest.accuracy * 100)}%），建议优先强化。`
        : '按照推荐顺序逐模块攻克本节内容。',
    });
  } else if (primaryCourse) {
    // 主语言已全部完成
    path.push({
      type: 'complete',
      title: `${primaryCourse.name}已全部完成！`,
      description: '你已完成该语言全部课程，太棒了！可以挑战更高难度或开始新语言。',
    });
  }

  // 5) 跨语言推荐
  const studiedLangs = Object.keys(langProgress);
  const notStudied = data.courses.filter(c => !studiedLangs.includes(c.id));
  if (notStudied.length > 0 && (maxLessons >= 3 || studiedLangs.length === 0)) {
    const suggest = notStudied[0];
    path.push({
      type: 'new_language',
      title: `开启新语言：${suggest.name} ${suggest.flag}`,
      description: suggest.description,
      courseId: suggest.id,
      reason: '多掌握一门语言，拓宽视野。开启「多语种探索者」成就！',
    });
  }

  // 6) 每日目标
  const dailyGoal = {
    title: '今日学习目标',
    target: Math.max(1, 3 - Math.min(2, (progress.stats.lessonsCompleted || 0) % 3)),
    streak: progress.streak,
    points: progress.points,
    rank,
  };

  res.json({
    primaryLanguage: primaryCourse ? { id: primaryCourse.id, name: primaryCourse.name, flag: primaryCourse.flag } : null,
    nextLesson: nextLesson ? {
      id: nextLesson.id, title: nextLesson.title,
      courseId: primaryLang, levelId: nextLevel ? nextLevel.id : null,
    } : null,
    weakest: weakest ? { ...weakest, name: moduleNames[weakest.module] } : null,
    path,
    dailyGoal,
  });
});

module.exports = router;
