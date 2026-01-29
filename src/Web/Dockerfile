# 1. 编译环境：使用 .NET 8 SDK
FROM mcr.microsoft.com/dotnet/sdk:8.0 AS build

# 配置淘宝源加速 Node.js 下载
ENV NODE_VERSION=v20.10.0
ENV NODE_DISTRO=linux-x64
RUN wget https://npmmirror.com/mirrors/node/${NODE_VERSION}/node-${NODE_VERSION}-${NODE_DISTRO}.tar.gz \
    && tar -xzf node-${NODE_VERSION}-${NODE_DISTRO}.tar.gz -C /usr/local --strip-components=1 \
    && rm node-${NODE_VERSION}-${NODE_DISTRO}.tar.gz \
    && npm config set registry https://registry.npmmirror.com

WORKDIR /app

# 复制配置文件
COPY Directory.Packages.props ./
COPY Directory.Build.props ./

# 复制项目文件
COPY src/Domain/Domain.csproj src/Domain/
COPY src/Application/Application.csproj src/Application/
COPY src/Infrastructure/Infrastructure.csproj src/Infrastructure/
COPY src/Web/Web.csproj src/Web/

# 还原依赖
RUN dotnet restore src/Web/Web.csproj

# 复制源码并发布
COPY src/ src/
WORKDIR /app/src/Web
RUN dotnet publish -c Release -o /app/publish

# 2. 运行时环境：使用 .NET 8
FROM mcr.microsoft.com/dotnet/aspnet:8.0
WORKDIR /app
COPY --from=build /app/publish .

# 入口点 (修正文件名)
ENTRYPOINT ["dotnet", "myweb.Web.dll"]
