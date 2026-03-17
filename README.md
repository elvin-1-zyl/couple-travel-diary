# 💕 我们的旅行日记

一款专为情侣设计的旅行记录应用，可以一起记录去过的城市，上传照片，分享美好回忆。

## ✨ 功能特性

- 🗺️ **城市标记** - 记录你们去过的每一个城市
- 📸 **照片上传** - 为每个城市上传多张照片，记录美好瞬间
- 👫 **双人协作** - 支持"伴侣A"和"伴侣B"两个身份上传照片
- 📱 **响应式设计** - 完美支持手机和电脑访问
- 💖 **浪漫主题** - 粉色系温馨设计
- 🗄️ **本地存储** - 使用 SQLite 数据库，数据保存在本地

## 🚀 开始使用

### 环境要求

- Node.js 18+
- npm 或 yarn

### 安装步骤

1. **安装依赖**
```bash
npm install
```

2. **初始化数据库**
```bash
npx prisma generate
npx prisma db push
```

3. **启动开发服务器**
```bash
npm run dev
```

4. **访问应用**
打开浏览器访问 http://localhost:3000

## 📖 使用指南

### 添加城市
1. 点击首页的"添加城市"按钮
2. 填写城市名称、省份、访问日期等信息
3. 点击确认添加

### 上传照片
1. 点击城市卡片进入详情页
2. 点击"上传照片"按钮
3. 选择照片文件
4. 选择上传者（伴侣A 或 伴侣B）
5. 添加照片描述（可选）
6. 点击确认上传

### 查看照片
- 在城市详情页可以查看所有照片
- 点击照片可以全屏查看
- 支持删除单张照片

### 删除城市
- 在城市详情页点击"删除城市"按钮
- 删除城市会同时删除该城市下的所有照片

## 📁 项目结构

```
couple-travel-diary/
├── prisma/
│   └── schema.prisma      # 数据库模型
├── public/
│   └── uploads/           # 上传的照片存储目录
├── src/
│   ├── app/
│   │   ├── api/           # API 路由
│   │   ├── city/[id]/     # 城市详情页
│   │   ├── layout.tsx     # 根布局
│   │   └── page.tsx       # 首页
│   ├── components/        #  React 组件
│   └── lib/
│       └── db.ts          # 数据库客户端
├── package.json
└── README.md
```

## 🔧 技术栈

- **框架**: Next.js 14 + React 18
- **语言**: TypeScript
- **样式**: Tailwind CSS
- **数据库**: SQLite + Prisma ORM
- **图标**: Lucide React

## 💡 小贴士

- 应用使用 SQLite 数据库存储数据，数据库文件位于 `prisma/dev.db`
- 上传的照片保存在 `public/uploads/` 目录
- 建议定期备份数据库文件和上传的照片
- 可以通过修改 `src/app/layout.tsx` 中的标题来个性化应用名称

## 🔒 隐私说明

- 所有数据都存储在本地，不会上传到任何服务器
- 适合情侣两人在同一设备上使用，或通过局域网访问

## 📝 License

MIT License - 自由使用和修改

---

Made with 💕 for couples who love to travel together
