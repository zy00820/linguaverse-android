// 认证视图：登录 / 注册
window.Views = window.Views || {};

// 本地验证码存储（模拟短信发送）
window.__SMS_CODES__ = window.__SMS_CODES__ || {};

Views.auth = function (mode = 'login', loginType = 'password') {
  const view = document.getElementById('view');
  if (!view) {
    console.error('找不到 #view 元素');
    return;
  }

  // 登录模式才有切换
  const showTabs = mode === 'login';

  view.innerHTML = `
    <div class="auth-wrap card">
      <div style="text-align:center;margin-bottom:24px">
        <div style="font-size:48px">🎓</div>
        <h2 style="margin-top:10px">欢迎来到 LinguaVerse</h2>
        <p class="muted" style="font-size:14px;margin-top:6px">沉浸式英语学习，开启你的语言之旅</p>
      </div>
      <div class="auth-tabs">
        <div class="auth-tab ${mode === 'login' ? 'active' : ''}" data-tab="login">登录</div>
        <div class="auth-tab ${mode === 'register' ? 'active' : ''}" data-tab="register">注册</div>
      </div>

      ${showTabs ? `
      <div class="login-type-tabs">
        <div class="login-type-tab ${loginType === 'password' ? 'active' : ''}" data-ltype="password">账号密码</div>
        <div class="login-type-tab ${loginType === 'phone' ? 'active' : ''}" data-ltype="phone">手机验证码</div>
      </div>
      ` : ''}

      <form id="authForm">
        ${mode === 'register' ? `
          <div class="form-group">
            <label>昵称（选填）</label>
            <input id="f_nickname" placeholder="给自己起个名字" />
          </div>
        ` : ''}

        ${showTabs && loginType === 'phone' ? `
          <div class="form-group">
            <label>手机号</label>
            <input id="f_phone" type="tel" placeholder="请输入 11 位手机号" maxlength="11" autocomplete="tel" />
          </div>
          <div class="form-group">
            <label>验证码</label>
            <div class="sms-row">
              <input id="f_code" type="text" placeholder="6 位验证码" maxlength="6" autocomplete="one-time-code" />
              <button type="button" class="btn btn-ghost btn-sm" id="smsBtn" onclick="Views.sendSMS()">获取验证码</button>
            </div>
          </div>
        ` : `
          <div class="form-group">
            <label>用户名</label>
            <input id="f_username" placeholder="至少3个字符" autocomplete="username" />
          </div>
          <div class="form-group">
            <label>密码</label>
            <input id="f_password" type="password" placeholder="至少6个字符" autocomplete="${mode === 'login' ? 'current-password' : 'new-password'}" />
          </div>
        `}

        <div class="auth-err" id="authErr"></div>
        <button class="btn btn-primary btn-block" type="submit" style="margin-top:8px">
          ${mode === 'login' ? '登录' : '创建账号'}
        </button>
      </form>
    </div>
  `;

  // 顶部 登录/注册 tab 切换
  view.querySelectorAll('.auth-tab').forEach(t => {
    t.onclick = () => Views.auth(t.dataset.tab);
  });

  // 登录方式切换
  view.querySelectorAll('.login-type-tab').forEach(t => {
    t.onclick = () => Views.auth('login', t.dataset.ltype);
  });

  // 表单提交
  view.querySelector('#authForm').onsubmit = async (e) => {
    e.preventDefault();
    const err = document.getElementById('authErr');
    if (!err) {
      console.error('找不到 #authErr 元素');
      return;
    }
    err.textContent = '';
    const btn = e.target.querySelector('button[type=submit]');
    if (!btn) return;
    btn.disabled = true;
    const originalText = btn.textContent;
    btn.textContent = '处理中...';
    try {
      let res;

      if (mode === 'login' && loginType === 'phone') {
        // 手机号 + 验证码登录
        const phoneEl = document.getElementById('f_phone');
        const codeEl = document.getElementById('f_code');
        if (!phoneEl || !codeEl) {
          err.textContent = '表单元素未找到，请刷新页面重试';
          return;
        }
        const phone = phoneEl.value.trim();
        const code = codeEl.value.trim();
        if (!phone || phone.length !== 11) { err.textContent = '请输入正确的 11 位手机号'; return; }
        if (!code || code.length !== 6) { err.textContent = '请输入 6 位验证码'; return; }
        const stored = window.__SMS_CODES__[phone];
        if (!stored) { err.textContent = '请先获取验证码'; return; }
        if (Date.now() - stored.time > 5 * 60 * 1000) { err.textContent = '验证码已过期，请重新获取'; return; }
        if (stored.code !== code) { err.textContent = '验证码不正确'; return; }
        // 验证通过，用手机号作为用户名登录/注册
        const username = 'phone_' + phone;
        try {
          res = await API.auth.login({ username, password: 'sms_' + code });
        } catch (e) {
          // 用户不存在则自动注册
          res = await API.auth.register({ username, password: 'sms_' + code, nickname: '用户' + phone.slice(-4), targetLanguage: 'en' });
        }
      } else {
        // 账号密码登录/注册
        const username = document.getElementById('f_username');
        const password = document.getElementById('f_password');
        if (!username || !password) {
          err.textContent = '表单元素未找到，请刷新页面重试';
          return;
        }
        const usernameVal = username.value.trim();
        const passwordVal = password.value;
        if (!usernameVal || !passwordVal) { err.textContent = '请填写用户名和密码'; return; }
        if (mode === 'login') {
          res = await API.auth.login({ username: usernameVal, password: passwordVal });
        } else {
          const nicknameEl = document.getElementById('f_nickname');
          const nickname = nicknameEl ? nicknameEl.value.trim() : '';
          const targetLanguage = 'en';
          res = await API.auth.register({ username: usernameVal, password: passwordVal, nickname, targetLanguage });
        }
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

// 发送验证码（本地模拟）
Views.sendSMS = function () {
  const phoneEl = document.getElementById('f_phone');
  if (!phoneEl) return;
  const phone = phoneEl.value.trim();
  const err = document.getElementById('authErr');
  if (!phone || phone.length !== 11 || !/^1[3-9]\d{9}$/.test(phone)) {
    if (err) err.textContent = '请输入正确的 11 位手机号';
    return;
  }
  if (err) err.textContent = '';

  // 生成 6 位随机验证码
  const code = String(Math.floor(100000 + Math.random() * 900000));
  window.__SMS_CODES__[phone] = { code, time: Date.now() };

  // 模拟短信提示
  App.toast('验证码已发送：' + code + '（演示模式）', 'success');

  // 倒计时
  const btn = document.getElementById('smsBtn');
  if (!btn) return;
  let countdown = 60;
  btn.disabled = true;
  btn.textContent = countdown + 's';
  const timer = setInterval(() => {
    countdown--;
    if (countdown <= 0) {
      clearInterval(timer);
      btn.disabled = false;
      btn.textContent = '重新获取';
    } else {
      btn.textContent = countdown + 's';
    }
  }, 1000);
};
