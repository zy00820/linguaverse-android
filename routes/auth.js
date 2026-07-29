const express = require('express');
const bcrypt = require('bcryptjs');
const { getUsers, saveUsers } = require('../lib/storage');
const { signToken } = require('../middleware/auth');

const router = express.Router();

router.post('/register', (req, res) => {
  const { username, password, nickname, targetLanguage } = req.body || {};
  if (!username || !password) {
    return res.status(400).json({ error: '用户名和密码不能为空' });
  }
  if (username.length < 3) {
    return res.status(400).json({ error: '用户名至少3个字符' });
  }
  if (password.length < 6) {
    return res.status(400).json({ error: '密码至少6个字符' });
  }
  const data = getUsers();
  if (data.users.find(u => u.username === username)) {
    return res.status(409).json({ error: '用户名已存在' });
  }
  const hash = bcrypt.hashSync(password, 10);
  const user = {
    id: 'u_' + Date.now() + '_' + Math.random().toString(36).slice(2, 8),
    username,
    password: hash,
    nickname: nickname || username,
    targetLanguage: targetLanguage || 'en',
    createdAt: new Date().toISOString(),
  };
  data.users.push(user);
  saveUsers();
  const token = signToken({ userId: user.id, username: user.username });
  res.json({
    token,
    user: { id: user.id, username: user.username, nickname: user.nickname, targetLanguage: user.targetLanguage },
  });
});

router.post('/login', (req, res) => {
  const { username, password } = req.body || {};
  if (!username || !password) {
    return res.status(400).json({ error: '用户名和密码不能为空' });
  }
  const data = getUsers();
  const user = data.users.find(u => u.username === username);
  if (!user || !bcrypt.compareSync(password, user.password)) {
    return res.status(401).json({ error: '用户名或密码错误' });
  }
  const token = signToken({ userId: user.id, username: user.username });
  res.json({
    token,
    user: { id: user.id, username: user.username, nickname: user.nickname, targetLanguage: user.targetLanguage },
  });
});

module.exports = router;
