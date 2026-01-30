# Lexi Sapient Web

**法科智情** — A corporate website and admin portal for generative AI compliance and tech regulation services (portfolio project).

- **Live Demo:** [http://8.141.95.103/](http://8.141.95.103/)
- **Admin:** [http://8.141.95.103/admin/login](http://8.141.95.103/admin/login) (demo account see below)

---

## Tech Stack

| Layer | Stack |
|-------|--------|
| Frontend | Angular 18, Bootstrap 5, Bootstrap Icons |
| Backend | ASP.NET Core 8, Clean Architecture |
| Data | PostgreSQL (production), SQLite (development) |
| Deploy | Docker & Docker Compose (2 vCPU / 4GB RAM friendly) |

---

## Features

- **Public site:** Single-level navigation, white & light-blue theme, hero carousel, metric cards, feature blocks, core services grid, about/solutions/resources sections.
- **Admin:** Login, content management, route guards.
- **Pages:** Home, About, Services, Advantages, Whitepaper, Contact, etc.

---

## Run Locally

### Option 1: Docker (recommended)

```bash
git clone https://github.com/yanchaoliang369-bot/lexi-sapient-web.git
cd lexi-sapient-web

# Optional: copy .env.example to .env and set POSTGRES_PASSWORD for production
cp .env.example .env   # then edit .env

docker compose up -d
```

Open [http://localhost](http://localhost) or [http://localhost:3000](http://localhost:3000).

### Option 2: Local development

**Backend:**

```bash
cd src/Web
dotnet run
```

**Frontend:**

```bash
cd src/Web/ClientApp
npm install
npm start
```

Use PostgreSQL (see `appsettings.Production.json`) or SQLite for development (`appsettings.Development.json`).

---

## Default Admin (Demo)

- **URL:** `/admin/login`
- **Email:** `admin@lexisapient.com`
- **Password:** `Admin@123456`  
(Change in production.)

---

## Deploy

See [README_DEPLOY.md](README_DEPLOY.md) for Docker build, one-shot deploy script, and Aliyun 2C4G notes.

---

## License

MIT (or add your chosen license).

---

# 法科智情 · 官网与后台

企业官网与管理后台：生成式人工智能备案与科技合规服务展示（简历/作品集项目）。

- **在线演示:** [http://8.141.95.103/](http://8.141.95.103/)
- **后台登录:** [http://8.141.95.103/admin/login](http://8.141.95.103/admin/login)（演示账号见下）

---

## 技术栈

| 层级 | 技术 |
|------|------|
| 前端 | Angular 18、Bootstrap 5、Bootstrap Icons |
| 后端 | ASP.NET Core 8、Clean Architecture |
| 数据 | PostgreSQL（生产）、SQLite（开发） |
| 部署 | Docker / Docker Compose（适配 2 核 4G） |

---

## 功能概览

- **官网：** 单层导航、白蓝风格、Hero 轮播、指标卡、特色卡、核心服务六宫格、关于我们 / 行业方案 / 资源与资讯等。
- **后台：** 登录、内容管理、路由守卫。
- **分支页：** 首页、关于我们、服务项目、我们的优势、备案知识、联系我们等。

---

## 本地运行

### 方式一：Docker（推荐）

```bash
git clone https://github.com/yanchaoliang369-bot/lexi-sapient-web.git
cd lexi-sapient-web

# 可选：复制 .env.example 为 .env 并设置 POSTGRES_PASSWORD（生产环境建议）
cp .env.example .env   # 然后编辑 .env

docker compose up -d
```

浏览器访问 [http://localhost](http://localhost) 或 [http://localhost:3000](http://localhost:3000)。

### 方式二：本机开发

**后端：**

```bash
cd src/Web
dotnet run
```

**前端：**

```bash
cd src/Web/ClientApp
npm install
npm start
```

数据库使用 PostgreSQL（见 `appsettings.Production.json`）或开发用 SQLite（`appsettings.Development.json`）。

---

## 默认后台账号（演示）

- **地址：** `/admin/login`
- **邮箱：** `admin@lexisapient.com`
- **密码：** `Admin@123456`  
（生产环境请修改。）

---

## 部署说明

详见 [README_DEPLOY.md](README_DEPLOY.md)：Docker 构建、一键部署脚本、阿里云 2 核 4G 说明。
