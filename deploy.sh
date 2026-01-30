#!/bin/bash
# 一键构建并部署到本机 3000 端口（非 Docker 方式）
# 使用限制内存的前端构建，避免 npm build 卡死；生产环境使用 PostgreSQL

set -e
cd "$(dirname "$0")"

echo "========== 1/4 前端构建（限制 Node 内存，防止卡死）=========="
cd src/Web/ClientApp
npm run build:prod
cd ../..

echo "========== 2/4 将前端产物复制到 wwwroot =========="
mkdir -p src/Web/wwwroot
rm -rf src/Web/wwwroot/*
if [ -d "src/Web/ClientApp/dist/browser" ]; then
  cp -r src/Web/ClientApp/dist/browser/. src/Web/wwwroot/
else
  cp -r src/Web/ClientApp/dist/. src/Web/wwwroot/
fi

echo "========== 3/4 编译后端 =========="
dotnet build src/Web/Web.csproj -c Release --no-incremental

echo "========== 4/4 启动服务（监听 0.0.0.0:3000）=========="
cd src/Web
export ASPNETCORE_ENVIRONMENT=Production
export ASPNETCORE_URLS=http://0.0.0.0:3000
echo "访问: http://本机IP:3000 或 http://localhost:3000"
echo "按 Ctrl+C 停止"
exec dotnet run --no-build -c Release
