# 网站部署说明

## Docker 部署（修改前端/配置后如何生效）

用 Docker 跑站时，前端是在 **镜像构建** 时编译进去的。改完 `ClientApp` 下的源码或配置后，必须 **重新构建镜像并重启** 才会在页面上生效。

**推荐步骤：**

```bash
cd /var/www/myweb
# 1. 重新构建 web 镜像（含前端，约 3～8 分钟）
#    若刚改过前端/配置，建议加 --no-cache 确保用最新代码
docker compose build web --no-cache
# 2. 用新镜像重启
docker compose up -d
```

或一条命令完成构建+启动：

```bash
cd /var/www/myweb && docker compose up -d --build
```

构建过程若在终端里因超时被中断，可在服务器上直接执行上述命令，等构建结束后页面即会更新。日志可看：`docker compose logs -f`。

---

## 一键构建并部署（本机直接跑，不用 Docker）

**先执行一次完整构建并启动**（前端会限制 Node 内存，避免 `npm run build` 卡死服务器）：

```bash
cd /var/www/myweb
chmod +x deploy.sh
./deploy.sh
```

部署脚本会：1）用 `build:prod` 构建前端（限定约 1.5GB 内存）；2）将前端产物复制到 wwwroot；3）编译后端 Release；4）在 **3000** 端口启动，可通过 http://8.141.95.103:3000 访问。

### 仅启动（已构建过时）

若已通过 `./deploy.sh` 构建过，之后可直接：

```bash
cd /var/www/myweb
./start.sh
```

## 访问地址

- **前端网站**: http://8.141.95.103:3000
- **后台登录**: http://8.141.95.103:3000/admin/login
- **API文档**: http://8.141.95.103:3000/api

## 后台登录信息

- **账号**: admin@lexisapient.com
- **密码**: Admin@123456

## 配置说明

### 服务器配置
- 监听地址: `0.0.0.0:3000` (所有网络接口)
- 协议: HTTP (生产环境建议配置HTTPS)
- 环境: Production

### 数据库配置（PostgreSQL）

生产环境使用 **PostgreSQL**。在 `src/Web/appsettings.Production.json` 或环境变量中配置：

```json
{
  "ConnectionStrings": {
    "mywebDb": "Host=localhost;Port=5432;Database=mywebDb;Username=postgres;Password=你的密码;"
  }
}
```

或用环境变量：`ConnectionStrings__mywebDb=Host=...;Port=5432;Database=mywebDb;Username=...;Password=...;`

### 防火墙配置
确保服务器防火墙开放 3000 端口：
```bash
# Ubuntu/Debian
sudo ufw allow 3000/tcp

# CentOS/RHEL
sudo firewall-cmd --permanent --add-port=3000/tcp
sudo firewall-cmd --reload
```

## 后台运行（使用 systemd）

创建服务文件 `/etc/systemd/system/myweb.service`:

```ini
[Unit]
Description=Lexi Sapient Website
After=network.target

[Service]
Type=notify
WorkingDirectory=/var/www/myweb/src/Web
ExecStart=/usr/share/dotnet/dotnet run
Restart=always
RestartSec=10
User=www-data
Environment=ASPNETCORE_ENVIRONMENT=Production
Environment=ASPNETCORE_URLS=http://0.0.0.0:3000

[Install]
WantedBy=multi-user.target
```

启动服务：
```bash
sudo systemctl enable myweb
sudo systemctl start myweb
sudo systemctl status myweb
```

## 功能清单

✅ 独立的后台登录系统
✅ 路由守卫保护后台页面
✅ 完整的内容管理功能
✅ 优化的前端动画和设计
✅ 响应式设计支持

## 注意事项

1. **数据库**: 生产使用 PostgreSQL，请在 `appsettings.Production.json` 中填写正确的 Host/Username/Password。
2. **前端构建卡死**: 已通过 `npm run build:prod`（约 1.5GB 内存上限）缓解；若仍卡死，可在 `package.json` 中把 `build:prod` 的 `1536` 调低。
3. **HTTPS**: 生产环境建议配置 HTTPS 与反向代理（如 Nginx）。
4. **安全**: 建议修改默认管理员密码。
