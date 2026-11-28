# Change Proposal: 校园闲置交易用户 Web 端页面

- Change ID: `campus-idle-user-web`
- 状态: Archived
- 日期: 2026-11-28
- 归档日期: 2026-11-28
- 执行入口: `/opsx:propose` / `/opsx:apply` / `/opsx:archive`（当前环境未安装这些命令，均按标准产出物手动执行）

## Archive Summary

本变更已实施完成：前端工程基座、8 个 Ardot 导出页面接线、3 个新增页面、Axios/Pinia/路由守卫、MSW Mock 与接口契约均已落地。`npm run build` 构建通过，仅有非阻断的 chunk 体积警告。提交与推送未在本次变更中执行，按用户另行指令处理。

## Why

当前 `xianzhi/frontend/web/user` 只有 Ardot 导出的静态页面骨架与生成脚本，尚缺少：

1. 可用的 Vue 路由、Pinia 状态、Axios 封装、MSW Mock 与权限拦截；
2. 需求中明确要求的「商品分类」「我的闲置」「订单」三个独立页面；
3. 与后端预留 REST 契约对齐的接口层，导致前后端无法并行开发；
4. 统一的错误提示、加载反馈与登录态处理。

## What Changes

### 1. 保留 Ardot 原有视觉

- 使用 `ardot-remote` MCP 读取文件 `752235018781971`，继续复用已导出的 8 个 Frame：
  - `2:1` 主布局 / 闲置广场
  - `2:165` 登录页
  - `2:229` 注册页
  - `2:301` 首页闲置广场
  - `2:411` 商品详情页
  - `2:503` 发布闲置页
  - `2:590` 我的收藏页
  - `2:694` 个人中心页
- 通过 `scripts/generate-ardot-views.mjs` 保留绝对路径定位、字体子集、SVG defs 与背景图样式；
- 动态文本统一经 `text(key)` 映射，由接口返回值覆盖，不在组件内散落 mock 分支。

### 2. 页面映射与新增

| 需求页面 | 来源 | 路由 | 处理方式 |
|---|---|---|---|
| 登录 | Ardot `2:165` | `/login` | 生成 `LoginView.vue` |
| 注册 | Ardot `2:229` | `/register` | 生成 `RegisterView.vue` |
| 闲置首页 | Ardot `2:301`，布局参考 `2:1` | `/` | 生成 `HomeView.vue` / `SquareView.vue` |
| 商品分类 | 由首页分类筛选区扩展 | `/categories` | 新增 `CategoryView.vue`，复用 Ardot 卡片与配色 |
| 商品详情 | Ardot `2:411` | `/product/:id` | 生成 `DetailView.vue` |
| 发布闲置 | Ardot `2:503` | `/publish` | 生成 `PublishView.vue` |
| 我的闲置 | Ardot `2:694` 的「我的发布」 | `/my-products` | 新增 `MyProductsView.vue` |
| 收藏 | Ardot `2:590` | `/favorites` | 生成 `FavoritesView.vue` |
| 订单 | Ardot 未提供 | `/orders` | 新增 `OrdersView.vue`，沿用列表卡片/标签样式 |

> Ardot 中没有独立的「商品分类」和「订单」页面；按现有设计语言（顶部栏、卡片、圆角、主色）新建，保证视觉一致。

### 3. 工程能力

- Vue 3 + Vite + Element Plus（按本次要求；技术规范中的 TypeScript/Tailwind 作为后续增强，不在本变更强制引入）
- Vue Router：`/api` 无关，集中注册全部页面路由，支持懒加载、404、登录守卫开关
- Pinia：`useUserStore` 保存 `token`、`userInfo`，持久化；`useProductStore` 保存列表/详情/筛选条件
- Axios：`baseURL = /api`，请求拦截注入 Bearer Token，响应拦截统一 `Result<T>` 解包、`ElMessage` 错误提示、401 刷新/跳登录
- UI 反馈：`ElMessage` + `ElLoading` 全局加载计数，避免连续请求闪烁
- 权限：`requiresAuth` 路由元信息；`VITE_AUTH_GUARD` 控制是否强制跳转登录，默认开发期关闭以便预览
- MSW（用户写的 WSM 按规范理解为 Mock Service Worker）：`src/mocks/handlers/*` 覆盖成功、业务错误码、401、404；`VITE_USE_MOCK=true` 启用

### 4. 后端预留接口

接口契约见 `docs/api-contract.md`，统一前缀 `/api`：

- `POST /api/auth/login`、`POST /api/auth/register`、`POST /api/auth/refresh`
- `GET /api/user/info`、`PUT /api/user/info`
- `GET /api/categories`
- `GET /api/products`、`GET /api/products/{id}`、`POST /api/products`、`POST /api/products/{id}/offline`、`DELETE /api/products/{id}`
- `GET/POST /api/products/{id}/comments`
- `GET/POST/DELETE /api/favorites`
- `GET /api/orders`、`GET /api/orders/{id}`、`POST /api/orders`、`POST /api/orders/{id}/confirm`、`POST /api/orders/{id}/cancel`
- `POST /api/files/upload`

金额字段统一 `*Fen`，前端渲染时格式化。

## Capabilities

### New Capabilities

- `user-web-auth`：登录/注册表单、Token 持久化、路由守卫
- `user-web-product`：闲置首页、分类筛选、商品详情、发布闲置、我的闲置
- `user-web-favorite`：收藏列表、收藏/取消收藏
- `user-web-order`：订单列表与状态操作
- `user-web-api`：Axios 封装、Result 解包、MSW Mock

### Modified Capabilities

- 无已有能力被修改；当前前端目录仅有脚手架与导出资源。

## Impact

### 受影响文件/目录

- `xianzhi/frontend/web/user/src/router/`
- `xianzhi/frontend/web/user/src/stores/`
- `xianzhi/frontend/web/user/src/api/`
- `xianzhi/frontend/web/user/src/utils/`
- `xianzhi/frontend/web/user/src/mocks/`
- `xianzhi/frontend/web/user/src/views/`（由生成脚本 + 新增页面组成）
- `xianzhi/frontend/web/user/src/styles/ardot.css`（生成脚本产出）
- `xianzhi/docs/api-contract.md`（本提案已创建）
- `xianzhi/frontend/web/user/.env.development` / `.env.production` / `.env.example`

### 兼容性

- 不改变 Ardot 导出目录 `ardot-export/` 原始内容；
- 不移除现有 `scripts/generate-ardot-views.mjs`；
- 不写入任何 token 或凭据到仓库。

## Open Questions

1. 登录方式：Ardot 页面是「用户名 + 密码」，参考契约是「手机号 + 验证码」。本提案默认按 Ardot 设计为 `username/password`，契约已同步调整；若后端坚持短信登录，需要再变更。
2. 订单页面 Ardot 未提供视觉稿，本提案按个人中心列表风格仿制；如后续补充设计稿需重新生成。
3. `WSM` 按前端技术规范理解为 `MSW`；若指其他方案请指出。

## Acceptance Criteria

- `npm run dev` 打开后 9 个路由均可访问且保留 Ardot 样式；
- `VITE_USE_MOCK=true` 时所有请求被 MSW 拦截，无真实后端也能完成登录、浏览、发布、收藏、订单流程；
- `VITE_USE_MOCK=false` 时请求走 `/api` 前缀，契约与 `docs/api-contract.md` 一致；
- 未登录时访问受保护页面按开关跳转或放行；
- 业务错误码、`401`、`404` 均有统一提示。
