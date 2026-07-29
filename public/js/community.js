// 社区交流
window.Views = window.Views || {};

Views.community = async function (filterLang) {
  const view = document.getElementById('view');
  if (!App.currentUser) { App.requireAuth(); return; }
  App.loader('加载社区动态...');

  let posts = [];
  try { const d = await API.community.list(); posts = d.posts; } catch (e) {}

  function langName(l) {
    return ({ all: '全部', en: '🇬🇧 英语', ja: '🇯🇵 日语', ko: '🇰🇷 韩语' })[l] || l;
  }

  view.innerHTML = `
    <h1 class="page-title">学习社区</h1>
    <p class="page-sub">和语伴们交流心得，互相鼓励，一起进步。</p>

    <div class="card mb-16">
      <div class="form-group">
        <label>发布动态</label>
        <input id="p_title" placeholder="标题（如：日语五十音记忆小技巧）" />
      </div>
      <div class="form-group">
        <textarea id="p_content" placeholder="分享你的学习心得、提问或讨论..."></textarea>
      </div>
      <div class="row-between">
        <select id="p_lang" style="padding:10px 14px;border-radius:10px;background:var(--bg-2);border:1px solid var(--border);color:var(--text);font-size:14px">
          <option value="all">通用</option>
          <option value="en">🇬🇧 英语</option>
          <option value="ja">🇯🇵 日语</option>
          <option value="ko">🇰🇷 韩语</option>
        </select>
        <button class="btn btn-primary" id="postBtn">发布</button>
      </div>
    </div>

    <div class="flex gap-8 mb-16" style="flex-wrap:wrap">
      ${['all','en','ja','ko'].map(l => `<button class="btn btn-ghost btn-sm" data-lang="${l}" style="${filterLang === l ? 'background:var(--grad);color:#fff;border-color:transparent' : ''}">${langName(l)}</button>`).join('')}
    </div>

    <div id="postList"></div>
  `;

  // 语言过滤
  view.querySelectorAll('[data-lang]').forEach(b => {
    b.onclick = () => {
      const l = b.dataset.lang;
      filterLang = (l === 'all') ? undefined : l;
      Views.community(filterLang);
    };
  });

  // 发布
  document.getElementById('postBtn').onclick = async () => {
    const title = document.getElementById('p_title').value.trim();
    const content = document.getElementById('p_content').value.trim();
    const lang = document.getElementById('p_lang').value;
    if (!title || !content) { App.toast('请填写标题和内容'); return; }
    const btn = document.getElementById('postBtn');
    btn.disabled = true; btn.textContent = '发布中...';
    try {
      const res = await API.community.create({ title, content, lang });
      if (res.newlyUnlocked && res.newlyUnlocked.length) App.showAchievements(res.newlyUnlocked);
      App.toast('发布成功！', 'success');
      Views.community(filterLang);
    } catch (e) {
      App.toast(e.message);
    } finally { btn.disabled = false; btn.textContent = '发布'; }
  };

  renderPosts(filterLang ? posts.filter(p => p.lang === filterLang || p.lang === 'all') : posts);
};

function renderPosts(posts) {
  const list = document.getElementById('postList');
  if (!posts.length) {
    list.innerHTML = `<div class="empty"><div class="emoji">💬</div><p>还没有动态，来发布第一条吧！</p></div>`;
    return;
  }
  list.innerHTML = posts.map(p => `
    <div class="card post-card" id="post_${p.id}">
      <div class="post-head">
        <div class="avatar">${App.escape((p.author || '?')[0].toUpperCase())}</div>
        <div>
          <div class="author">${App.escape(p.author)} <span class="lang-badge" style="font-size:11px;padding:2px 8px">${({all:'通用',en:'🇬🇧',ja:'🇯🇵',ko:'🇰🇷'})[p.lang] || ''}</span></div>
          <div class="meta">${App.timeAgo(p.createdAt)}</div>
        </div>
      </div>
      <h3>${App.escape(p.title)}</h3>
      <div class="body">${App.escape(p.content)}</div>
      <div class="post-actions">
        <button id="like_${p.id}">👍 ${p.likes || 0}</button>
        <button id="cmt_${p.id}">💬 ${p.comments.length} 评论</button>
      </div>
      <div id="cmtlist_${p.id}" style="display:none;margin-top:12px">
        ${p.comments.map(c => `<div class="comment"><span class="c-author">${App.escape(c.author)}：</span>${App.escape(c.content)}</div>`).join('')}
        <div class="flex gap-8 mt-16">
          <input id="cmtinput_${p.id}" placeholder="写评论..." style="flex:1;padding:10px 12px;border-radius:10px;background:var(--bg-2);border:1px solid var(--border);color:var(--text);font-size:14px" />
          <button class="btn btn-primary btn-sm" id="cmtsend_${p.id}">发送</button>
        </div>
      </div>
    </div>
  `).join('');

  posts.forEach(p => {
    document.getElementById('like_' + p.id).onclick = async (e) => {
      try {
        const r = await API.community.like(p.id);
        e.currentTarget.innerHTML = '👍 ' + r.likes;
      } catch (err) { App.toast(err.message); }
    };
    document.getElementById('cmt_' + p.id).onclick = () => {
      const el = document.getElementById('cmtlist_' + p.id);
      el.style.display = el.style.display === 'none' ? 'block' : 'none';
    };
    const send = document.getElementById('cmtsend_' + p.id);
    if (send) {
      send.onclick = async () => {
        const inp = document.getElementById('cmtinput_' + p.id);
        const txt = inp.value.trim();
        if (!txt) return;
        try {
          const r = await API.community.comment(p.id, txt);
          const list = document.getElementById('cmtlist_' + p.id);
          const html = `<div class="comment"><span class="c-author">${App.escape(r.comment.author)}：</span>${App.escape(r.comment.content)}</div>`;
          list.insertAdjacentHTML('afterbegin', html);
          inp.value = '';
          App.toast('评论成功', 'success');
        } catch (err) { App.toast(err.message); }
      };
    }
  });
}
