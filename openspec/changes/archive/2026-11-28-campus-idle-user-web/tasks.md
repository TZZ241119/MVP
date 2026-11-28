# Tasks: campus-idle-user-web

## 1. 工程基座

- [x] 安装 `vue-router`、`pinia`、`pinia-plugin-persistedstate`、`axios`、`element-plus`、`@element-plus/icons-vue`、`msw`
- [x] 配置 Vite：`@` 别名、`/api` 代理到 `http://localhost:8080`、Element Plus 按需引入
- [x] 添加 `.env.development` / `.env.production` / `.env.example`
- [x] 建立 `src/api`、`src/stores`、`src/utils`、`src/mocks`、`src/types`、`src/layouts` 目录

## 2. 基础设施

- [x] `src/api/request.js`：baseURL `/api`、Token 注入、`Result<T>` 解包、错误码提示、401 处理
- [x] `src/stores/user.js`：token / refreshToken / userInfo，持久化
- [x] `src/utils/loading.js`：全局加载计数 + `ElLoading`
- [x] `src/router/index.js`：注册全部路由、懒加载、404、`VITE_AUTH_GUARD` 守卫
- [x] `src/main.js`：挂载 Pinia、Router、Element Plus、按环境启动 MSW

## 3. Ardot 页面生成与接线

- [x] 运行 `node scripts/generate-ardot-views.mjs` 生成 8 个 View 与 `ardot.css` / `ArdotDefs.vue`
- [x] 为 8 个 View 编写对应 `Logic.js`：数据加载、`text()` 覆盖映射、事件绑定
- [x] 校验登录/注册/发布/留言表单可输入并提交

## 4. 新增页面

- [x] `CategoryView.vue`：分类筛选 + 商品列表，复用 Ardot 卡片
- [x] `MyProductsView.vue`：我的发布、下架、删除
- [x] `OrdersView.vue`：订单列表、状态标签、确认/取消

## 5. MSW Mock

- [x] `src/mocks/handlers/auth.js`
- [x] `src/mocks/handlers/product.js`
- [x] `src/mocks/handlers/favorite.js`
- [x] `src/mocks/handlers/order.js`
- [x] `src/mocks/handlers/user.js`
- [x] `src/mocks/browser.js` / `server.js` / `index.js`
- [x] `public/mockServiceWorker.js`（由 `msw init` 生成）
- [x] 覆盖成功、`code != 0`、401、404 边界

## 6. 验证

- [x] `npm run dev`：9 个路由视觉与交互正常
- [x] `VITE_USE_MOCK=true` 全流程可走通
- [x] `VITE_USE_MOCK=false` 请求路径符合 `docs/api-contract.md`
- [x] `npm run build` 通过
- [ ] 提交并推送（按用户另行指令，本次归档未执行）
