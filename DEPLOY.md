# 🚀 部署指南

## 方案一：Railway 部署（推荐 ⭐⭐⭐）

Railway 提供免费额度，支持 PostgreSQL 数据库，数据持久化保存。

### 步骤：

1. **准备代码**
```bash
# 确保你在项目目录
cd f:\jilu\jilu

# 初始化 git
git init
git add .
git commit -m "Initial commit"

# 创建 GitHub 仓库并推送
git remote add origin https://github.com/你的用户名/couple-travel-diary.git
git push -u origin main
```

2. **注册 Railway**
- 访问 https://railway.app
- 用 GitHub 账号登录

3. **创建项目**
- 点击 "New Project"
- 选择 "Deploy from GitHub repo"
- 选择你的仓库

4. **添加 PostgreSQL 数据库**
- 点击 "New" → "Database" → "Add PostgreSQL"
- Railway 会自动生成数据库连接字符串

5. **设置环境变量**
在项目 Settings → Variables 中添加：
```
DATABASE_URL=${{Postgres.DATABASE_URL}}
```
（Railway 会自动替换为实际的数据库连接字符串）

6. **部署**
- 点击 "Deploy" 按钮
- 等待部署完成（约 2-3 分钟）
- Railway 会提供一个 `.railway.app` 域名

7. **访问应用**
点击部署后的链接即可访问！

---

## 方案二：Render 部署（推荐 ⭐⭐）

Render 也提供免费套餐，适合小型应用。

### 步骤：

1. **注册 Render**
- 访问 https://render.com
- 用 GitHub 账号登录

2. **创建 PostgreSQL 数据库**
- Dashboard → "New" → "PostgreSQL"
- 选择免费套餐
- 记录数据库连接信息

3. **创建 Web Service**
- Dashboard → "New" → "Web Service"
- 连接你的 GitHub 仓库
- 配置：
  - **Name**: couple-travel-diary
  - **Runtime**: Node
  - **Build Command**: `npm install && npx prisma generate && npm run build`
  - **Start Command**: `npx prisma migrate deploy && npm start`

4. **设置环境变量**
在 Environment 中添加：
```
DATABASE_URL=postgresql://用户名:密码@主机:端口/数据库名
```

5. **部署**
点击 "Create Web Service"

---

## 方案三：阿里云/腾讯云服务器（推荐 ⭐⭐⭐⭐）

适合想要完全控制数据的用户。

### 步骤：

1. **购买服务器**
- 阿里云/腾讯云/华为云
- 选择最便宜的云服务器（约 50-100 元/月）
- 系统选择 Ubuntu 22.04

2. **连接服务器**
```bash
ssh root@你的服务器IP
```

3. **安装环境**
```bash
# 更新系统
apt update && apt upgrade -y

# 安装 Node.js
curl -fsSL https://deb.nodesource.com/setup_20.x | sudo -E bash -
apt-get install -y nodejs

# 安装 PM2（进程管理器）
npm install -g pm2

# 安装 PostgreSQL
apt install postgresql postgresql-contrib -y
```

4. **配置数据库**
```bash
# 切换到 postgres 用户
sudo -u postgres psql

# 创建数据库
CREATE DATABASE travel_diary;

# 创建用户
CREATE USER diary_user WITH PASSWORD '你的密码';

# 授权
GRANT ALL PRIVILEGES ON DATABASE travel_diary TO diary_user;

# 退出
\q
```

5. **部署应用**
```bash
# 克隆代码
git clone https://github.com/你的用户名/couple-travel-diary.git
cd couple-travel-diary

# 安装依赖
npm install

# 设置环境变量
echo "DATABASE_URL=postgresql://diary_user:你的密码@localhost:5432/travel_diary" > .env

# 生成 Prisma Client
npx prisma generate

# 运行数据库迁移
npx prisma migrate deploy

# 构建应用
npm run build

# 使用 PM2 启动
pm2 start npm --name "travel-diary" -- start

# 设置开机自启
pm2 startup
pm2 save
```

6. **配置 Nginx 反向代理**（可选，用于域名访问）
```bash
apt install nginx -y

# 编辑配置文件
nano /etc/nginx/sites-available/travel-diary
```

添加：
```nginx
server {
    listen 80;
    server_name 你的域名或IP;

    location / {
        proxy_pass http://localhost:3000;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_cache_bypass $http_upgrade;
    }
}
```

启用配置：
```bash
ln -s /etc/nginx/sites-available/travel-diary /etc/nginx/sites-enabled/
nginx -t
systemctl restart nginx
```

---

## 方案四：Vercel（适合前端展示）

Vercel 适合纯展示，但需要注意：
- ✅ 免费、快速、全球 CDN
- ❌ SQLite 数据不会持久化
- ❌ 需要改用云数据库（如 Supabase、PlanetScale）

### 使用 Supabase PostgreSQL：

1. 注册 Supabase：https://supabase.com
2. 创建项目，获取数据库连接字符串
3. 在 Vercel 环境变量中设置 `DATABASE_URL`
4. 部署代码

---

## 💡 各方案对比

| 方案 | 难度 | 成本 | 数据持久化 | 适合人群 |
|------|------|------|------------|----------|
| Railway | ⭐ | 免费 | ✅ | 技术小白 |
| Render | ⭐⭐ | 免费 | ✅ | 技术小白 |
| 云服务器 | ⭐⭐⭐ | ~50元/月 | ✅ | 有一定基础 |
| Vercel+Supabase | ⭐⭐ | 免费额度 | ✅ | 需要全球访问 |

---

## 🔧 部署后配置

### 1. 设置自定义域名（可选）
所有平台都支持绑定自己的域名，在控制台设置即可。

### 2. 配置图片存储
如果上传到服务器的图片无法访问，建议使用 Cloudinary：

1. 注册 https://cloudinary.com
2. 获取 API 密钥
3. 设置环境变量：
```
CLOUDINARY_CLOUD_NAME=xxx
CLOUDINARY_API_KEY=xxx
CLOUDINARY_API_SECRET=xxx
```

### 3. 备份数据
定期备份数据库：
```bash
# PostgreSQL 备份
pg_dump $DATABASE_URL > backup_$(date +%Y%m%d).sql
```

---

## ❓ 常见问题

**Q: 部署后数据库连接失败？**
A: 检查 DATABASE_URL 格式是否正确，确保数据库已创建。

**Q: 照片上传后无法显示？**
A: 服务器上的照片存储在内存中，重启后会丢失。建议使用 Cloudinary 或 AWS S3。

**Q: 如何更新部署？**
A: 推送代码到 GitHub，平台会自动重新部署。

---

有任何问题，随时问我！
