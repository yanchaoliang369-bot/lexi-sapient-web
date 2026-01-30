#!/bin/bash

# 启动网站脚本（需先执行 ./deploy.sh 完成构建，或确保 wwwroot 内已有前端）
# 监听在 0.0.0.0:3000，可通过 http://本机IP:3000 访问
# 数据库使用 PostgreSQL，见 appsettings.Production.json 或环境变量 ConnectionStrings__mywebDb

cd "$(dirname "$0")/src/Web"

echo "正在启动网站服务器..."
echo "访问地址: http://本机IP:3000 或 http://localhost:3000"
echo "后台登录: http://本机IP:3000/admin/login"
echo ""
echo "按 Ctrl+C 停止服务器"
echo ""

export ASPNETCORE_ENVIRONMENT=Production
export ASPNETCORE_URLS=http://0.0.0.0:3000

dotnet run --no-build -c Release
