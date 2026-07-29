const express = require('express');
const { readJSON } = require('../lib/storage');
const { authRequired } = require('../middleware/auth');
const { getUserProgress } = require('../lib/storage');

const router = express.Router();

function getCoursesData() {
  return readJSON('courses.json');
}

// 所有课程概览（含级别结构，用于浏览）
router.get('/', (req, res) => {
  const data = getCoursesData();
  const courses = data.courses.map(c => ({
    id: c.id,
    name: c.name,
    nameEn: c.nameEn,
    flag: c.flag,
    voice: c.voice,
    description: c.description,
    levels: c.levels.map(l => ({
      id: l.id,
      name: l.name,
      cefr: l.cefr,
      description: l.description,
      lessonCount: (l.lessons || []).length,
      lessons: (l.lessons || []).map(les => ({ id: les.id, title: les.title, description: les.description })),
    })),
  }));
  res.json({ courses });
});

// 单个课程详情
router.get('/:courseId', (req, res) => {
  const data = getCoursesData();
  const course = data.courses.find(c => c.id === req.params.courseId);
  if (!course) return res.status(404).json({ error: '课程不存在' });
  res.json({ course });
});

// 单节课完整内容
router.get('/:courseId/levels/:levelId/lessons/:lessonId', authRequired, (req, res) => {
  const data = getCoursesData();
  const course = data.courses.find(c => c.id === req.params.courseId);
  if (!course) return res.status(404).json({ error: '课程不存在' });
  const level = course.levels.find(l => l.id === req.params.levelId);
  if (!level) return res.status(404).json({ error: '级别不存在' });
  const lesson = (level.lessons || []).find(l => l.id === req.params.lessonId);
  if (!lesson) return res.status(404).json({ error: '课程节不存在' });

  const progress = getUserProgress(req.userId);
  const lessonProgress = progress.lessons[lesson.id] || null;

  res.json({
    course: { id: course.id, name: course.name, flag: course.flag, voice: course.voice },
    level: { id: level.id, name: level.name, cefr: level.cefr },
    lesson,
    progress: lessonProgress,
  });
});

module.exports = router;
