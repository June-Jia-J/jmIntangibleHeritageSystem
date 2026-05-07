# 江门非遗文化网

江门市非物质文化遗产展示网站，提供非遗名录浏览、项目详情与最新动态。

## 🛠️ 技术栈

- **Frontend**: HTML5 + Tailwind CSS（CDN）+ 原生 JavaScript
- **数据**: 静态 JSON（heritage.json、site.json）
- **部署**: Docker + Nginx

## 🚀 快速启动 (Docker)

1. 确保 Docker Desktop 已运行
2. 在根目录执行: `docker compose up --build`
3. 访问前端: http://localhost:32601

## 🧪 测试说明

纯静态站点，无需登录。使用种子数据（`frontend/data/heritage.json`）即可浏览首页、名录、详情与关于我们等全部功能。

## 🗃️ 功能介绍

### 核心功能

1. **首页**
   - 站点概览文案
   - 推荐非遗卡片（封面、标题、摘要，跳转详情）
   - 最新动态列表（标题、日期、摘要）

2. **非遗名录**
   - 非遗项目卡片列表（封面、分类、标题、摘要、批次与日期）
   - 按分类筛选（下拉）
   - 关键词搜索（名称/摘要）
   - 分页（每页 12 条）

3. **非遗详情**
   - 项目标题、分类、申报批次、传承人、保护单位
   - 主图与正文介绍
   - 更多图片图库（懒加载、错误态）
   - 视频/音频展示（有数据时显示，可选）

4. **关于我们**
   - 站点简介与联系方式（可来自 site.json）

5. **全站布局与体验**
   - 统一页头导航与页脚（含移动端折叠菜单）
   - 响应式布局（PC 与移动端）
   - 加载骨架屏、错误 Toast、键盘焦点与「跳过主内容」可访问性支持

### 技术特点

- **零依赖部署**: 仅需 Docker 即可运行，无需安装 Node 等环境
- **纯静态**: 无后端与数据库，数据由 JSON 提供，便于托管与扩展
- **现代 UI**: Tailwind CSS，浅色系与圆角阴影，交互有 hover/active 反馈
- **性能与体验**: 图片懒加载、静态资源缓存、预连接与 meta 描述

## 📁 项目结构

```
17.jm-intangible-heritage-system-2601/
├── README.md                    # 项目说明文档
├── docker-compose.yml           # Docker 编排文件
├── .dockerignore
├── .gitignore
├── frontend/                    # 前端静态站点
│   ├── Dockerfile
│   ├── nginx.conf               # Nginx 配置
│   ├── index.html               # 首页
│   ├── list.html                # 非遗名录
│   ├── detail.html              # 非遗详情
│   ├── about.html               # 关于我们
│   ├── css/
│   │   └── main.css             # 设计系统与自定义样式
│   ├── js/
│   │   ├── config.js            # 站点/数据路径配置
│   │   ├── api.js               # 数据请求（getHeritageData 等）
│   │   ├── components/          # 公共组件（header、footer、toast、skeleton、media）
│   │   └── pages/               # 页面逻辑（home、list、detail）
│   ├── data/
│   │   ├── heritage.json       # 非遗名录与详情、新闻数据
│   │   └── site.json            # 站点名称与联系方式
│   ├── images/                  # 图片资源
│   └── media/                   # 视频/音频资源
└── doc/                         # 项目文档
    ├── 需求说明文档.md
    ├── 开发设计文档.md
    ├── 开发任务清单.md
    ├── 系统测试与优化报告.md
    ├── 图文与多媒体模块实现说明.md
    └── 图片生成提示词.md
```

## 🔧 开发环境

### 前端本地调试

```bash
cd frontend
npx serve -l 3000
```

访问 http://localhost:3000（注意相对路径与 CORS，正式验收推荐使用 Docker 访问 http://localhost:32601）。

## 🐳 Docker 配置

- **前端端口**: 32601（映射容器 80）
- **数据**: 静态文件，无数据库与 Volume

### 清理 Docker 缓存并重新构建

需要重新构建镜像时，可先停止再构建：

```bash
# 停止并删除容器
docker compose down

# 清理构建缓存并重新构建
docker compose build --no-cache

# 启动服务
docker compose up -d
```

完全清理项目镜像后重建：

```bash
docker compose down
docker rmi 17jm-intangible-heritage-system-2601-frontend
docker compose up --build
```

## 📄 文档

- [需求说明文档](doc/需求说明文档.md)
- [开发设计文档](doc/开发设计文档.md)
- [开发任务清单](doc/开发任务清单.md)
- [系统测试与优化报告](doc/系统测试与优化报告.md)

## 📄 许可证

MIT

---

**项目作者**: jiajing(jiajing@163.com)  
**最后更新**: 2026-02-12
