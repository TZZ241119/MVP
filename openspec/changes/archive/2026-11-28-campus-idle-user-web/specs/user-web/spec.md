# Capability Spec: user-web

## ADDED Requirements

### Requirement: 页面与路由

系统 SHALL 在 `frontend/web/user` 提供以下路由并保留 Ardot 导出页面的定位样式：

- `/login` 登录
- `/register` 注册
- `/` 闲置首页
- `/categories` 商品分类
- `/product/:id` 商品详情
- `/publish` 发布闲置
- `/my-products` 我的闲置
- `/favorites` 收藏
- `/orders` 订单
- `/404` 未匹配路由

#### Scenario: 未登录访问受保护页面

- WHEN 用户未登录且 `VITE_AUTH_GUARD=true` 访问 `/publish`
- THEN 路由守卫重定向到 `/login?redirect=/publish`
- AND 登录后跳回原地址

#### Scenario: 守卫关闭预览

- WHEN `VITE_AUTH_GUARD=false`
- THEN 所有页面可直接访问，不强制登录

---

### Requirement: 统一请求层

系统 SHALL 通过 Axios 封装发起所有请求，`baseURL` 为 `/api`，并注入 `Authorization: Bearer <token>`。

#### Scenario: 业务码非 0

- WHEN 响应 `{ code: 40100, message: '请先登录', data: null }`
- THEN 拦截器用 `ElMessage.error` 展示 `message`
- AND 不把 `data` 透传给业务组件

#### Scenario: 成功响应

- WHEN 响应 `{ code: 0, message: 'success', data: {...} }`
- THEN 拦截器直接返回 `data`

---

### Requirement: MSW Mock

系统 SHALL 在 `VITE_USE_MOCK=true` 时启动 MSW，handler 路径与 `docs/api-contract.md` 完全一致。

#### Scenario: 列表 Mock

- WHEN 首页请求 `GET /api/products?pageNum=1&pageSize=8`
- THEN MSW 返回 `Result<PageData<ProductVO>>`
- AND 页面渲染 8 张商品卡片

#### Scenario: 404 Mock

- WHEN 请求 `GET /api/products/999999`
- THEN MSW 返回 `code = 40400`
- AND 页面展示空态并收到错误提示

---

### Requirement: 用户状态

系统 SHALL 使用 Pinia 保存 `token`、`refreshToken`、`userInfo`，并在刷新后保持登录态。

#### Scenario: 登录成功

- WHEN 登录接口返回 `LoginVO`
- THEN store 保存 token 与用户信息
- AND 路由跳转到首页或 `redirect` 地址

---

### Requirement: 金额展示

系统 SHALL 以「分」传输金额，渲染时格式化为 `¥xx.xx`。

#### Scenario: 价格渲染

- WHEN 商品 `priceFen = 3200`
- THEN 页面显示 `¥32.00`
