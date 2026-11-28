# 校园闲置交易平台（xianzhi）

同校同学之间的闲置交易平台：发布闲置、浏览广场、商品详情、收藏、留言与个人中心。

## 目录结构

```
xianzhi/
├── backend/                       # Java 后端（Spring Boot）
│   └── .gitkeep
├── frontend/
│   ├── web/
│   │   └── user/                  # Vue Web 用户端（Vue 3 + Vite + Element Plus + Pinia + Vue Router）
│   └── mobile/
│       └── user/                  # 移动端占位（可选）
└── docs/
    ├── 前端技术规范.md
    ├── 后端技术规范.md
    └── api-contract.md            # 前后端 REST 接口契约
```

`frontend/web/user` 包含从 Ardot《校园闲置》导出的页面骨架与样式，并通过
`scripts/generate-ardot-views.mjs` 生成 Vue 视图；原始导出文件位于 `ardot-export/`。

## 技术栈

- 后端：Java 21 / Spring Boot / Spring Web / Spring Validation / Spring Security + JWT / Spring Data JPA / H2 SQL / Lombok / MapStruct / SpringDoc OpenAPI
- 前端 Web：Vue 3 / Vite / Vue Router / Pinia / Axios / Element Plus / MSW
- 协作规范：统一 `/api` 前缀、`Result<T>` 响应、`code = 0` 表示成功、JWT Bearer Token、金额以「分」为单位传输

完整约定见 [docs/前端技术规范.md](docs/前端技术规范.md)、[docs/后端技术规范.md](docs/后端技术规范.md) 与 [docs/api-contract.md](docs/api-contract.md)。

---

## 一、前端启动

### 环境要求

- Node.js 20.19+（推荐 24 LTS）
- npm 10+

### 启动步骤

```bash
cd frontend/web/user
npm install
npm run dev
```

浏览器访问：<http://localhost:5173>

开发服务器默认把 `/api` 代理到 `http://localhost:8080`，因此本地无需配置跨域即可请求后端。

### Mock 模式

开发环境默认开启 MSW：

```env
VITE_USE_MOCK=true
```

此时所有 `/api` 请求由 Service Worker 拦截，无需后端也能完整体验登录、浏览、发布、收藏与订单流程。
需要连接真实后端时改为：

```env
VITE_USE_MOCK=false
```

### 其他命令

```bash
npm run build     # 生产构建，输出到 dist/
npm run preview   # 本地预览构建产物
```

### 路由一览

`/`、`/login`、`/register`、`/square`、`/categories`、`/product/:id`、`/publish`、
`/my-products`、`/favorites`、`/orders`、`/profile`、`/404`。

---

## 二、后端 IDEA 启动

> `backend/` 目录目前为占位；后端代码创建后按以下步骤启动。

### 环境要求

- JDK 21
- Maven 3.8+
- IntelliJ IDEA 2024.1+（Ultimate 或 Community 均可）

### 启动步骤

1. 打开 IDEA，选择 **File → Open**，定位到 `xianzhi/backend`，点击 **Open**。
2. 配置 JDK：
   - **File → Project Structure → Project → SDK** 选择 JDK 21；
   - **Project language level** 选择 21。
3. 开启注解处理（Lombok / MapStruct 需要）：
   - **File → Settings → Build, Execution, Deployment → Compiler → Annotation Processors**；
   - 勾选 **Enable annotation processing**。
4. 刷新 Maven 依赖：
   - 右侧 **Maven** 面板点击 **Reload All Maven Projects**；
   - 等待依赖下载完成。
5. 启动应用（二选一）：
   - 找到 `src/main/java/.../Application.java`，右键 **Run 'Application'**；
   - 或在 Maven 面板双击 `spring-boot:run`。
6. 启动成功后，后端监听 `8080` 端口：
   - 接口前缀：<http://localhost:8080/api>
   - 接口文档：<http://localhost:8080/swagger-ui.html>（以实际配置为准）

### 鉴权开关

后端按规范提供 `security.enabled` 总开关。登录功能接入前可在 `application-dev.yml` 中设置：

```yaml
security:
  enabled: false
```

此时匿名可访问 `/api`，避免前端在未登录阶段被 401 全面拦截。

---

## 三、数据库建表说明

### 1. 数据库选型与模式

按 [docs/后端技术规范.md](docs/后端技术规范.md)，使用 H2 SQL，默认**文件模式**：

```yaml
spring:
  datasource:
    url: jdbc:h2:file:./data/campus-idle
    username: sa
    password:
  sql:
    init:
      mode: always
```

> 若沿用了规范模板的默认库名 `campus-eats`，以 `application-*.yml` 中的实际配置为准。

文件模式会在 `backend/data/` 下生成 `campus-idle.mv.db`，重启后数据保留。
需要干净环境时删除该文件，或临时切换为内存模式 `jdbc:h2:mem:campus-idle`。

### 2. 初始化脚本

建表与初始数据由 Spring Boot 自动执行：

```
backend/src/main/resources/schema.sql   # 建表
backend/src/main/resources/data.sql     # 初始数据
```

`spring.sql.init.mode=always` 保证每次启动都会执行。若使用 Hibernate `ddl-auto=update/create`，
请二选一，避免与 `schema.sql` 重复建表。

### 3. 表清单

| 分类 | 表 | 说明 |
|---|---|---|
| 用户权限 | `sys_user` | 用户、学号、昵称、校园信息、信誉分 |
| | `sys_role` / `sys_menu` / `sys_user_role` | 角色、菜单、用户角色关联 |
| 商品 | `category` | 商品分类（教材、数码、生活等） |
| | `product` | 闲置商品、价格、成色、图片、状态 |
| 交易 | `favorite` | 收藏关系 |
| | `orders` / `order_item` | 订单与订单明细 |
| | `comment` | 商品留言 |
| 文件 | `file_resource` | 上传图片/附件记录 |

### 4. 通用字段约定

每张业务表至少包含：

- `id` 主键
- `create_time` 创建时间
- `update_time` 更新时间
- `deleted` 逻辑删除标记（`0` 正常，`1` 删除）

金额字段统一使用 `BIGINT`，字段名以 `_fen` 结尾，例如 `price_fen`、`pay_amount_fen`。
禁止使用 `FLOAT` / `DOUBLE` 存储金额。

### 5. H2 控制台

开发期可开启：

```yaml
spring:
  h2:
    console:
      enabled: true
      path: /h2-console
```

访问 <http://localhost:8080/h2-console>，JDBC URL 填写 `jdbc:h2:file:./data/campus-idle`，
用户名 `sa`，密码留空，即可查看表结构与数据。

---

## 四、Ardot 页面重新生成

当 Ardot 设计有更新时，重新导出 HTML 到 `frontend/web/user/ardot-export/`，然后执行：

```bash
cd frontend/web/user
node scripts/generate-ardot-views.mjs
```

该脚本会重新生成 `src/views/*.vue`、`src/styles/ardot.css`、`src/components/ArdotDefs.vue`，并复制导出资源到 `src/assets/ardot/`。

## 五、Git 约定

- `main`：稳定分支
- `dev`：开发集成分支
- `feature/*`：功能分支
- 提交信息：`feat: 发布闲置`、`fix: 修复收藏取消`、`docs: 更新规范` 等

## 说明

- `frontend/mobile/user` 目前为占位目录，后续可按移动端方案接入。
- 工作区中旧的 `campus-market-front` 为迁移前的备份副本，不在本仓库管理范围内。
