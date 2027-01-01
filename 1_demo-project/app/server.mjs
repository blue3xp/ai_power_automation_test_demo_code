import http from 'node:http';

const port = Number(process.env.PORT ?? 4173);
const validEmail = 'learner@example.com';
const validPassword = 'correct-horse';

function loginPage(language) {
  const english = language === 'en';
  const copy = english
    ? { title: 'Demo Account Sign In', heading: 'Sign in', email: 'Email', password: 'Password', button: 'Sign in' }
    : { title: '示例账户登录', heading: '登录', email: '邮箱', password: '密码', button: '登录' };
  return `<!doctype html>
<html lang="${english ? 'en' : 'zh-CN'}">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1" />
  <title>${copy.title}</title>
  <style>
    body { font: 16px system-ui, sans-serif; max-width: 34rem; margin: 5rem auto; padding: 0 1rem; }
    label, input, button { display: block; width: 100%; box-sizing: border-box; }
    input, button { margin: .35rem 0 1rem; padding: .7rem; }
    [role="alert"] { color: #a21; }
  </style>
</head>
<body>
  <main>
    <h1>${copy.heading}</h1>
    <form id="login-form">
      <label for="email">${copy.email}</label>
      <input id="email" name="email" type="email" autocomplete="username" required />
      <label for="password">${copy.password}</label>
      <input id="password" name="password" type="password" autocomplete="current-password" required />
      <button type="submit">${copy.button}</button>
    </form>
    <p id="error" role="alert" hidden></p>
  </main>
  <script>
    const form = document.querySelector('#login-form');
    const error = document.querySelector('#error');
    const english = location.pathname.startsWith('/en/');
    form.addEventListener('submit', async (event) => {
      event.preventDefault();
      error.hidden = true;
      const response = await fetch('/api/login', {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify({
          email: form.elements.email.value,
          password: form.elements.password.value,
          language: english ? 'en' : 'zh',
        }),
      });
      const result = await response.json();
      if (!response.ok) {
        error.textContent = result.message;
        error.hidden = false;
        return;
      }
      window.location.assign(english ? '/en/account' : '/account');
    });
  </script>
</body>
</html>`;
}

function accountPage(language) {
  const english = language === 'en';
  const heading = english ? 'My Account' : '我的账户';
  const message = english ? 'Sign-in successful.' : '登录成功。';
  return `<!doctype html>
<html lang="${english ? 'en' : 'zh-CN'}"><head><meta charset="utf-8" /><title>${heading}</title></head>
<body><main><h1>${heading}</h1><p>${message}</p></main></body></html>`;
}

const server = http.createServer((request, response) => {
  const pathname = new URL(request.url ?? '/', 'http://localhost').pathname;
  const isEnglish = pathname.startsWith('/en/');
  const route = isEnglish ? pathname.slice(3) : pathname;

  if (request.method === 'GET' && route === '/login') {
    response.writeHead(200, { 'content-type': 'text/html; charset=utf-8' });
    response.end(loginPage(isEnglish ? 'en' : 'zh'));
    return;
  }
  if (request.method === 'GET' && route === '/account') {
    response.writeHead(200, { 'content-type': 'text/html; charset=utf-8' });
    response.end(accountPage(isEnglish ? 'en' : 'zh'));
    return;
  }
  if (request.method === 'POST' && pathname === '/api/login') {
    let body = '';
    request.on('data', (chunk) => { body += chunk; });
    request.on('end', () => {
      let payload;
      try { payload = JSON.parse(body); } catch {
        response.writeHead(400, { 'content-type': 'application/json; charset=utf-8' });
        response.end(JSON.stringify({ message: 'Invalid request format' }));
        return;
      }
      if (payload.email !== validEmail || payload.password !== validPassword) {
        const message = payload.language === 'en' ? 'Email or password is incorrect' : '账号或密码错误';
        response.writeHead(401, { 'content-type': 'application/json; charset=utf-8' });
        response.end(JSON.stringify({ message }));
        return;
      }
      response.writeHead(200, { 'content-type': 'application/json; charset=utf-8' });
      response.end(JSON.stringify({ ok: true }));
    });
    return;
  }
  response.writeHead(404, { 'content-type': 'text/plain; charset=utf-8' });
  response.end('Not found');
});

server.listen(port, '127.0.0.1', () => {
  console.log(`Demo app listening at http://127.0.0.1:${port}`);
});
