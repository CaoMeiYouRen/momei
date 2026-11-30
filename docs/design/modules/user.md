# 用户中心模块 (User Center Module)

## 1. 概述 (Overview)

本模块负责用户个人信息的查看与管理，包括个人资料修改、账号安全设置等。

## 2. 页面设计 (UI Design)

### 2.1 个人设置页 (`/settings`)

-   **布局**: 侧边栏导航 (Sidebar Navigation) + 内容区域。
    -   侧边栏: 个人资料 (Profile), 安全设置 (Security), API 密钥 (API Keys).

#### 2.1.1 个人资料 (Profile)

-   **头像上传**: 圆形头像区域，点击上传。
-   **基本信息**: 昵称 (Name)、语言偏好 (Language)、时区 (Timezone)。

#### 2.1.2 安全设置 (Security)

-   **密码管理**: 修改登录密码。
-   **账号绑定**: 管理 GitHub/Google 等第三方账号关联。

#### 2.1.3 API 密钥 (API Keys)

-   **列表展示**: 显示已创建的密钥名称、前缀、最后使用时间。
-   **创建密钥**: 用户可自定义密钥名称。
-   **删除密钥**: 撤销已发放的密钥。

## 3. 接口设计 (API Design)

### 3.1 用户设置

| Method | Endpoint               | Description                                    | Auth |
| :----- | :--------------------- | :--------------------------------------------- | :--- |
| POST   | `/api/auth/update-user` | 更新当前登录用户的昵称、头像、语言与时区（better-auth） | User |
| POST   | `/api/user/avatar`     | 上传并更新头像                                 | User |

> 个人资料写入由 better-auth 的 `/api/auth/update-user` 承担：目标用户固定取自当前会话，不接受 `userId` / `id`；可写字段限于昵称、头像、语言、时区，以及 `socialLinks` / `donationLinks` 两个扩展字段；`role`、`banned`、`emailVerified` 等字段为 `input: false`，不会被该接口写入。

### 3.2 API 密钥管理

| Method | Endpoint                    | Description      | Auth |
| :----- | :-------------------------- | :--------------- | :--- |
| GET    | `/api/user/api-keys`        | 获取密钥列表     | User |
| POST   | `/api/user/api-keys`        | 创建新密钥       | User |
| DELETE | `/api/user/api-keys/:id`    | 删除指定密钥     | User |
