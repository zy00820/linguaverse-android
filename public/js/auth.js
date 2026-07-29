// 认证视图：登录 / 注册
window.Views = window.Views || {};

Views.auth = function (mode = 'login') {
  const view = document.getElementById('view');
  if (!view) {
    console.error('找不到 #view 元素');
    return;
  }
  view.innerHTML = `
    <div class="auth-wrap card">
      <div style="text-align:center;margin-bottom:24px">
        <div style="font-size:48px">🎓</div>
        <h2 style="margin-top:10px">欢迎来到 LinguaVerse</h2>
        <p class="muted" style="font-size:14px;margin-top:6px">沉浸式多语种学习，开启你的语言之旅</p>
      </div>
      <div class="auth-tabs">
        <div class="auth-tab ${mode === 'login' ? 'active' : ''}" data-tab="login">登录</div>
        <div class="auth-tab ${mode === 'register' ? 'active' : ''}" data-tab="register">注册</div>
      </div>
      <form id="authForm">
        ${mode === 'register' ? `
          <div class="form-group">
            <label>昵称（选填）</label>
            <input id="f_nickname" placeholder="给自己起个名字" />
          </div>
        ` : ''}
        <div class="form-group">
          <label>用户名</label>
          <input id="f_username" placeholder="至少3个字符" autocomplete="username" />
        </div>
        <div class="form-group">
          <label>密码</label>
          <input id="f_password" type="password" placeholder="至少6个字符" autocomplete="${mode === 'login' ? 'current-password' : 'new-password'}" />
        </div>
        ${mode === 'register' ? `
          <div class="form-group">
            <label>目标语言</label>
            <select id="f_lang">
              <option value="en">🇬🇧 英语</option>
              <option value="ja">🇯🇵 日语</option>
              <option value="ko">🇰🇷 韩语</option>
            </select>
          </div>
        ` : ''}
        <div class="auth-err" id="authErr"></div>
        <button class="btn btn-primary btn-block" type="submit" style="margin-top:8px">
          ${mode === 'login' ? '登录' : '创建账号'}
        </button>
      </form>
    </div>
  `;

  view.querySelectorAll('.auth-tab').forEach(t => {
    t.onclick = () => Views.auth(t.dataset.tab);
  });

  view.querySelector('#authForm').onsubmit = async (e) => {
    e.preventDefault();
    const err = document.getElementById('authErr');
    if (!err) {
      console.error('找不到 #authErr 元素');
      return;
    }
    err.textContent = '';
    const username = document.getElementById('f_username');
    const password = document.getElementById('f_password');
    if (!username || !password) {
      err.textContent = '表单元素未找到，请刷新页面重试';
      return;
    }
    const usernameVal = username.value.trim();
    const passwordVal = password.value;
    if (!usernameVal || !passwordVal) { err.textContent = '请填写用户名和密码'; return; }
    const btn = e.target.querySelector('button[type=submit]');
    if (!btn) return;
    btn.disabled = true;
    const originalText = btn.textContent;
    btn.textContent = '处理中...';
    try {
      let res;
      if (mode === 'login') {
        res = await API.auth.login({ username: usernameVal, password: passwordVal });
      } else {
        const nicknameEl = document.getElementById('f_nickname');
        const langEl = document.getElementById('f_lang');
        const nickname = nicknameEl ? nicknameEl.value.trim() : '';
        const targetLanguage = langEl ? langEl.value : 'en';
        res = await API.auth.register({ username: usernameVal, password: passwordVal, nickname, targetLanguage });
      }
      API.setToken(res.token);
      App.currentUser = res.user;
      App.toast(mode === 'login' ? '登录成功，欢迎回来！' : '注册成功，开始学习吧！', 'success');
      App.afterAuth();
    } catch (err2) {
      const errEl = document.getElementById('authErr');
      if (errEl) errEl.textContent = err2.message || '登录失败，请重试';
    } finally {
      btn.disabled = false;
      if (btn) btn.textContent = originalText;
    }
  };
};
