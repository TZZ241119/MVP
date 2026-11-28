# 校园闲置交易平台（xianzhi）

同校同学之间的闲置交易平台：发布闲置、浏览广场、商品详情、收藏、留言与个人中心。

## 目录结构

```
xianzhi/
├── backend/                     # Java 后端（Spring Boot）
│   └── .gitkeep
├── frontend/
│   ├── web/
│   │   └── user/                # Vue Web 用户端（Vue 3 + Vite + Element Plus + Pinia + Vue Router）
│   └── mobile/
│       └── user/                # 移动端占位（可选）
│           └── .gitkeep
└── docs/
    ├── 前端技术规范.md
    └── 后端技术规范.md
```

`frontend/web/user` 包含从 Ardot《校园闲置》导出的 8 个页面骨架与样式，并通过
`scripts/generate-ardot-views.mjs` 生成 Vue 视图；原始导出文件位于 `ardot-export/`。

## 技术栈

- 后端：Java 21 / Spring Boot / Spring Web / Spring Validation / Spring Security + JWT / Spring Data JPA / H2 SQL / Lombok / MapStruct / SpringDoc OpenAPI
- 前端 Web：Vue 3 / Vite / Vue Router / Pinia / Axios / Element Plus
- 协作规范：统一 `/api` 前缀、`Result<T>` 响应、`code = 0` 表示成功、JWT Bearer Token、金额以「分」为单位传输

完整约定见 [docs/前端技术规范.md](docs/前端技术规范.md) 与 [docs/后端技术规范.md](docs/后端技术规范.md)。

## 快速开始

### 启动后端

```bash
cd backend
mvn spring-boot:run
```

后端默认端口 `8080`，接口文档地址 `http://localhost:8080/swagger-ui.html`（以实际配置为准）。

### 启动 Web 用户端

```bash
cd frontend/web/user
npm install
npm run dev
```

前端开发服务器默认端口 `5173`，通过 `/api` 代理或直接请求 `http://localhost:8080/api`。

### 构建

```bash
# 后端
cd backend && mvn clean package

# 前端
cd frontend/web/user && npm run build
```

## 环境变量

前端示例变量（放在 `frontend/web/user/.env.development` 等文件）：

```env
VITE_API_BASE_URL=http://localhost:8080/api
VITE_USE_MOCK=false
VITE_AUTH_GUARD=false
```

- `VITE_API_BASE_URL`：后端接口基础地址
- `VITE_USE_MOCK`：是否启用 MSW Mock（生产固定为 `false`）
- `VITE_AUTH_GUARD`：是否开启未登录跳转登录页的路由守卫

后端多环境配置见 `backend/src/main/resources/application-*.yml`（创建后按规范补充）。

## Ardot 页面重新生成

当 Ardot 设计有更新时，重新导出 HTML 到 `frontend/web/user/ardot-export/`，然后执行：

```bash
cd frontend/web/user
node scripts/generate-ardot-views.mjs
```

该脚本会重新生成 `src/views/*.vue`、`src/styles/ardot.css`、`src/components/ArdotDefs.vue`，并复制导出资源到 `src/assets/ardot/`。

## Git 约定

- `main`：稳定分支
- `dev`：开发集成分支
- `feature/*`：功能分支
- 提交信息：`feat: 发布闲置`、`fix: 修复收藏取消`、`docs: 更新规范` 等

## 说明

- `frontend/mobile/user` 目前为占位目录，后续可按移动端方案接入。
- 工作区中旧的 `campus-market-front` 为迁移前的备份副本，不在本仓库管理范围内。
