const express = require('express');
const { authRequired } = require('../middleware/auth');
const { getPosts, savePosts, getUserProgress, saveUserProgress } = require('../lib/storage');
const { evaluateAchievements } = require('../lib/achievements');

const router = express.Router();

// 帖子列表（支持按语言过滤）
router.get('/', (req, res) => {
  const { lang } = req.query;
  const data = getPosts();
  let posts = data.posts;
  if (lang) posts = posts.filter(p => p.lang === lang || p.lang === 'all');
  // 倒序，最新在前
  posts = posts.slice().reverse().map(p => ({
    id: p.id,
    title: p.title,
    content: p.content,
    lang: p.lang,
    author: p.author,
    authorId: p.authorId,
    createdAt: p.createdAt,
    likes: p.likes || 0,
    likedBy: p.likedBy || [],
    comments: p.comments || [],
  }));
  res.json({ posts });
});

// 发帖（需登录）
router.post('/', authRequired, (req, res) => {
  const { title, content, lang } = req.body || {};
  if (!title || !content) {
    return res.status(400).json({ error: '标题和内容不能为空' });
  }
  const data = getPosts();
  const post = {
    id: data.nextId++,
    title: title.trim(),
    content: content.trim(),
    lang: lang || 'all',
    author: req.username,
    authorId: req.userId,
    createdAt: new Date().toISOString(),
    likes: 0,
    likedBy: [],
    comments: [],
  };
  data.posts.push(post);
  savePosts();

  // 社交成就
  const progress = getUserProgress(req.userId);
  progress.stats.postsCreated = (progress.stats.postsCreated || 0) + 1;
  const newlyUnlocked = evaluateAchievements(progress);
  saveUserProgress(req.userId, progress);

  res.json({ post, newlyUnlocked });
});

// 点赞
router.post('/:id/like', authRequired, (req, res) => {
  const data = getPosts();
  const post = data.posts.find(p => p.id === Number(req.params.id));
  if (!post) return res.status(404).json({ error: '帖子不存在' });
  post.likedBy = post.likedBy || [];
  if (post.likedBy.includes(req.userId)) {
    post.likedBy = post.likedBy.filter(u => u !== req.userId);
    post.likes = Math.max(0, (post.likes || 0) - 1);
  } else {
    post.likedBy.push(req.userId);
    post.likes = (post.likes || 0) + 1;
  }
  savePosts();
  res.json({ likes: post.likes, liked: post.likedBy.includes(req.userId) });
});

// 评论
router.post('/:id/comment', authRequired, (req, res) => {
  const { content } = req.body || {};
  if (!content || !content.trim()) {
    return res.status(400).json({ error: '评论内容不能为空' });
  }
  const data = getPosts();
  const post = data.posts.find(p => p.id === Number(req.params.id));
  if (!post) return res.status(404).json({ error: '帖子不存在' });
  const comment = {
    id: (post.comments || []).length + 1,
    author: req.username,
    authorId: req.userId,
    content: content.trim(),
    createdAt: new Date().toISOString(),
  };
  post.comments = (post.comments || []).concat(comment);
  savePosts();
  res.json({ comment });
});

module.exports = router;
