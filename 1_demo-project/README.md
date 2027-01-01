# AI 测试闭环演示工程

本工程包含可运行的本地登录应用，以及 **Cucumber.js + Gherkin + Playwright + TypeScript** UI 自动化。同一个本地应用支持中文和英文页面；共享 Cucumber.js + Gherkin + Playwright + TypeScript 配置。Feature 和步骤实现的英文对应文件带 `.en` 后缀。

## 环境要求

- Node.js 20 或更高版本
- npm
- 首次安装依赖与 Chromium 浏览器时需要访问 npm / Playwright 下载源

## 安装与运行

在本目录执行：

```bash
npm ci
npx playwright install chromium
npm test
```

Cucumber 配置会加载 Feature 和 TypeScript support code。全局 BeforeAll/AfterAll hook 自动启动并停止被测应用；每个场景的 Before/After hook 启动并关闭 Playwright 浏览器。默认同时运行中英文场景，应看到 4 个场景通过。

也可以不跑测试，单独启动应用手动查看页面：

```bash
npm run app
```

中文页面：<http://127.0.0.1:4173/login>；英文页面：<http://127.0.0.1:4173/en/login>。演示账号为 `learner@example.com`，密码为 `correct-horse`。

## 闭环说明

1. 人提供需求、`app/server.mjs` 和项目约定作为 AI 上下文。
2. AI 生成 `features/login.feature` 场景与 Cucumber Step Definitions 初稿。
3. 人 Review 业务规则、步骤映射、定位器和断言。
4. Cucumber 执行 Gherkin 场景，Step Definitions 使用 Playwright 驱动本地被测应用。
5. 失败时根据证据修订，再由人复核。

AI 上下文与审核提示见 [`AI上下文与Review.md`](AI上下文与Review.md)；英文对应说明见 [`README.en.md`](README.en.md) 和 [`AI上下文与Review.en.md`](AI上下文与Review.en.md)。英文 Feature 与步骤文件分别是 `features/login.en.feature` 和 `features/step-definitions/login.steps.en.ts`。使用 `npm run test:en` 单独运行英文场景，`npm run test:zh` 单独运行中文场景。本项目是教学示例，不包含生产级认证、安全措施或持久化数据。
