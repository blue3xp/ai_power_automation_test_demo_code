# AI 上下文与 Review 记录

## 给 AI 的上下文

```text
请先阅读 app/server.mjs、cucumber.cjs 和 features 目录，再生成测试。

业务需求：
- 有效凭证 learner@example.com / correct-horse 登录后进入 /account，并显示“我的账户”。
- 错误密码时，登录页显示 role=alert 的“账号或密码错误”，不进入账户页。

项目约定：
- 使用 Cucumber.js + Gherkin + Playwright + TypeScript。
- Feature 使用中文 Gherkin；Step Definitions 放在 features/step-definitions。
- World 和 Before/After hooks 放在 features/support，hooks 管理 browser/page 生命周期。
- 使用语义定位器，不使用固定等待；断言验证业务结果。
- 不新增需求未定义的规则。

请生成或更新 Feature 与匹配的 Step Definitions，列出假设和待确认项。
```

## 人工 Review

- Feature 场景映射到需求中的成功与错误密码规则。
- Cucumber 步骤表达业务行为，Step Definitions 负责 Playwright 操作。
- 成功场景检查账户路由和标题；失败场景检查错误提示和未跳转。
- Cucumber 全局 hooks 启停被测应用，场景 hooks 管理浏览器与页面生命周期。
- 测试数据与被测应用一致；无固定 sleep、跨场景状态依赖或弱化断言。
- AI 没有把猜测当作规则。

## 缺陷注入演示

把 `app/server.mjs` 成功分支的 HTTP 200 临时改成 401，再运行 `npm test`，成功登录场景应失败。恢复状态码后重跑，应恢复通过。也可改掉页面标题，观察标题断言失败。不要通过删除或放宽断言来让测试变绿。
