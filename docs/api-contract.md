# 校园闲置交易平台 · REST 接口契约（api-contract）

> 本文档对齐 `docs/前端技术规范.md`，作为 Web 用户端与 Java 后端的共同契约。
> 前端统一使用 `/api` 前缀；后端预留实现；开发期由 MSW 在 Service Worker 层拦截同名请求。

## 0. 全局约定

| 项 | 约定 |
|---|---|
| Base URL | `/api`（开发期 Vite 代理到 `http://localhost:8080`） |
| 响应体 | `Result<T>`：`{ code, message, data }` |
| 成功码 | `code = 0`；非 0 为业务/系统错误，前端统一 `ElMessage` 提示 |
| 鉴权 | JWT，`Authorization: Bearer <accessToken>` |
| 分页入参 | `pageNum`（从 1 开始）、`pageSize` |
| 分页出参 | `list`、`total`、`pageNum`、`pageSize` |
| 金额 | 以「分」为整数，字段名以 `Fen` 结尾；展示层格式化为 `¥xx.xx` |
| 时间 | `yyyy-MM-dd HH:mm:ss` |
| 删除 | 业务数据逻辑删除，不物理删除 |

### 0.1 分页响应结构

```json
{
  "code": 0,
  "message": "success",
  "data": { "list": [], "total": 0, "pageNum": 1, "pageSize": 10 }
}
```

### 0.2 错误码表

| code | 含义 | 前端处理 |
|---|---|---|
| 0 | 成功 | 取 `data` |
| 40000 | 参数校验失败 | 取 `message` 提示 |
| 40100 | 未登录 / Token 缺失 | 清登录跳登录（受 `VITE_AUTH_GUARD` 约束） |
| 40101 | Token 过期 | 尝试刷新，失败跳登录 |
| 40102 | Token 无效 | 清登录跳登录 |
| 40300 | 无权限 | 提示无权限 |
| 40400 | 资源不存在 | 空态提示 |
| 40900 | 业务冲突（如已收藏、已下架） | 提示 |
| 50000 | 系统异常 | 提示稍后重试 |

### 0.3 鉴权端点（无需 Token）

- `POST /api/auth/login` 登录
- `POST /api/auth/register` 注册
- `POST /api/auth/refresh` 刷新 Token

其余接口均需携带 Bearer Token；后端提供 `security.enabled` 总开关，接入前可匿名放行 `/api`。

---

## 1. 认证与用户

### 1.1 登录

`POST /api/auth/login`

```json
{ "username": "20240001", "password": "123456" }
```

→ `Result<LoginVO>`

```json
{
  "accessToken": "eyJ...",
  "refreshToken": "eyJ...",
  "expiresIn": 7200,
  "user": { "id": 1, "nickname": "林同学", "avatar": "", "campus": "计算机学院 · 2024 级" }
}
```

### 1.2 注册

`POST /api/auth/register`

```json
{ "username": "20240001", "nickname": "林同学", "password": "123456", "confirmPassword": "123456" }
```

→ `Result<LoginVO>`

### 1.3 当前用户信息

`GET /api/user/info` → `Result<UserVO>`

```json
{
  "id": 1,
  "nickname": "林同学",
  "avatar": "",
  "campus": "计算机学院 · 2024 级",
  "bio": "喜欢淘二手书和桌搭好物，闲置优先校内面交。",
  "credit": 4.9,
  "publishCount": 8,
  "favoriteCount": 8,
  "dealCount": 12
}
```

### 1.4 更新用户信息

`PUT /api/user/info` → `Result<UserVO>`

```json
{ "nickname": "小林", "avatar": "", "bio": "..." }
```

---

## 2. 商品分类

`GET /api/categories` → `Result<CategoryVO[]>`

```json
[
  { "id": 1, "name": "教材书籍", "icon": "" },
  { "id": 2, "name": "数码电子", "icon": "" },
  { "id": 3, "name": "生活好物", "icon": "" },
  { "id": 4, "name": "服饰美妆", "icon": "" },
  { "id": 5, "name": "运动器材", "icon": "" },
  { "id": 6, "name": "其他闲置", "icon": "" }
]
```

---

## 3. 闲置商品

### 3.1 商品列表（首页 / 分类 / 我的闲置）

`GET /api/products`

| 参数 | 说明 |
|---|---|
| `keyword` | 搜索词 |
| `categoryId` | 分类 ID |
| `sortType` | 1 综合 2 最新 3 价格最低 |
| `mine` | 1 仅当前用户发布 |
| `status` | 1 在售 2 已下架 |
| `pageNum` / `pageSize` | 分页 |

→ `Result<PageData<ProductVO>>`

```json
{
  "id": 1,
  "title": "考研英语真题解析 全新未拆封",
  "priceFen": 3200,
  "originalFen": 6800,
  "cover": "",
  "images": [],
  "categoryId": 1,
  "condition": "9 成新",
  "description": "去年备考时买的真题册...",
  "sellerId": 2,
  "sellerName": "陈同学",
  "sellerAvatar": "",
  "location": "东区宿舍",
  "publishTime": "2026-11-28 10:00:00",
  "viewCount": 126,
  "favoriteCount": 8,
  "status": 1
}
```

### 3.2 商品详情

`GET /api/products/{id}` → `Result<ProductDetailVO>`（含 `images`、`seller`、`comments`）

### 3.3 发布闲置

`POST /api/products`

```json
{
  "title": "考研英语真题解析 全新未拆封",
  "priceFen": 3200,
  "categoryId": 1,
  "condition": "9 成新",
  "description": "...",
  "images": ["https://..."],
  "location": "东区宿舍"
}
```

→ `Result<ProductVO>`

### 3.4 下架 / 删除

- `POST /api/products/{id}/offline` → `Result<Void>`
- `DELETE /api/products/{id}` → `Result<Void>`（逻辑删除）

### 3.5 商品留言

- `GET /api/products/{id}/comments` → `Result<CommentVO[]>`
- `POST /api/products/{id}/comments` `{ "content": "请问笔记是手写的吗？" }` → `Result<CommentVO>`

---

## 4. 收藏

- `GET /api/favorites?pageNum=1&pageSize=10` → `Result<PageData<ProductVO>>`
- `POST /api/favorites/{productId}` → `Result<Void>`（收藏）
- `DELETE /api/favorites/{productId}` → `Result<Void>`（取消收藏）

---

## 5. 订单（预留契约）

> 校园闲置为同校面交/自提场景，订单状态按交易流程简化。

### 5.1 创建订单

`POST /api/orders`

```json
{ "productId": 1, "dealType": 1, "meetLocation": "图书馆门口", "remark": "" }
```

`dealType`：1 校内自提 2 快递

→ `Result<OrderVO>`

### 5.2 订单列表

`GET /api/orders?status=&pageNum=1&pageSize=10` → `Result<PageData<OrderVO>>`

`status`：0 待面交 1 交易中 2 已完成 3 已取消

### 5.3 订单详情

`GET /api/orders/{id}` → `Result<OrderDetailVO>`

### 5.4 更新订单状态

- `POST /api/orders/{id}/confirm` → `Result<Void>`（确认收货）
- `POST /api/orders/{id}/cancel` → `Result<Void>`

---

## 6. 文件上传

`POST /api/files/upload`（`multipart/form-data`，字段名 `file`）→ `Result<{ url: string }>`

---

## 7. MSW 覆盖要求

前端 Mock 目录 `src/mocks/`，按业务拆分 handlers：

- `auth.ts`：登录成功、`code != 0`、`401`
- `product.ts`：列表/详情/发布/下架、`404`
- `favorite.ts`：收藏/取消收藏、`40900` 重复收藏
- `order.ts`：订单列表/创建/状态流转
- `user.ts`：用户信息与权限

所有 handler 返回结构与本契约 `Result<T>` 完全一致；`VITE_USE_MOCK=true` 时启用，生产默认关闭。
