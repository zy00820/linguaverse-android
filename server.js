const express = require('express');
const path = require('path');
const fs = require('fs');

const { authRequired } = require('./middleware/auth');
const { getUserProgress } = require('./lib/storage');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json({ limit: '1mb' }));
app.use(express.static(path.join(__dirname, 'public')));

// API 路由
app.use('/api/auth', require('./routes/auth'));
app.use('/api/courses', require('./routes/courses'));
app.use('/api/learning', require('./routes/learning'));
app.use('/api/progress', require('./routes/progress'));
app.use('/api/recommend', require('./routes/recommend'));
app.use('/api/community', require('./routes/community'));
app.use('/api/achievements', require('./routes/achievements'));

// 当前用户信息
app.get('/api/me', authRequired, (req, res) => {
  const { getUsers } = require('./lib/storage');
  const data = getUsers();
  const user = data.users.find(u => u.id === req.userId);
  if (!user) return res.status(404).json({ error: '用户不存在' });
  res.json({
    id: user.id,
    username: user.username,
    nickname: user.nickname,
    targetLanguage: user.targetLanguage,
    createdAt: user.createdAt,
  });
});

// SPA 回退：所有非 API、非静态资源请求返回 index.html
app.get('*', (req, res, next) => {
  if (req.path.startsWith('/api/')) return next();
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

// 全局错误处理
app.use((err, req, res, next) => {
  console.error('服务器错误:', err);
  res.status(500).json({ error: '服务器内部错误' });
});

app.listen(PORT, () => {
  console.log(`🎓 LinguaVerse 多语种学习平台已启动`);
  console.log(`   访问地址: http://localhost:${PORT}`);
});
