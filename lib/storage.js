// 简单的 JSON 文件存储层
const fs = require('fs');
const path = require('path');

const DATA_DIR = path.join(__dirname, '..', 'data');

function readJSON(file) {
  const p = path.join(DATA_DIR, file);
  if (!fs.existsSync(p)) return null;
  try {
    return JSON.parse(fs.readFileSync(p, 'utf-8'));
  } catch (e) {
    return null;
  }
}

function writeJSON(file, data) {
  const p = path.join(DATA_DIR, file);
  fs.writeFileSync(p, JSON.stringify(data, null, 2), 'utf-8');
}

// 运行时缓存：避免每次请求都读盘
const cache = {
  users: null,
  progress: null,
  posts: null,
};

function getUsers() {
  if (!cache.users) cache.users = readJSON('users.json') || { users: [] };
  return cache.users;
}
function saveUsers() { writeJSON('users.json', getUsers()); }

function getProgressAll() {
  if (!cache.progress) cache.progress = readJSON('progress.json') || { records: {} };
  return cache.progress;
}
function saveProgress() { writeJSON('progress.json', getProgressAll()); }

function getPosts() {
  if (!cache.posts) cache.posts = readJSON('posts.json') || { posts: [], nextId: 1 };
  return cache.posts;
}
function savePosts() { writeJSON('posts.json', getPosts()); }

// 获取某用户进度记录（不存在则初始化）
function getUserProgress(userId) {
  const all = getProgressAll();
  if (!all.records[userId]) {
    all.records[userId] = {
      userId,
      lessons: {},          // lessonId -> { completed, vocab, grammar, listening, speaking, score }
      languages: {},        // langId -> { started, lessonsDone, totalScore }
      streak: { count: 0, lastDate: null },
      points: 0,
      achievements: [],     // 已解锁成就 id
      stats: {
        lessonsCompleted: 0,
        vocabularyCorrect: 0,
        grammarCorrect: 0,
        listeningCorrect: 0,
        speakingDone: 0,
        perfectModules: [],
        postsCreated: 0,
        daysActive: [],
      },
      lastActive: null,
    };
    saveProgress();
  }
  return all.records[userId];
}

function saveUserProgress(userId, progress) {
  getProgressAll().records[userId] = progress;
  saveProgress();
}

module.exports = {
  readJSON,
  writeJSON,
  getUsers,
  saveUsers,
  getProgressAll,
  saveProgress,
  getPosts,
  savePosts,
  getUserProgress,
  saveUserProgress,
};
