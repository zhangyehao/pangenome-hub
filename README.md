# 泛基因组知识枢纽 (Pangenome Knowledge Hub)

一个自动化的泛基因组研究论文、知识和工具聚合平台。

## 🌱 功能特点

- **自动更新**: 每三天自动搜索并更新最新研究内容
- **论文集合**: 包含 DOI、标题、摘要的完整论文数据库
- **知识库**: 泛基因组相关概念、方法、进展的整理
- **工具集合**: 主流泛基因组分析工具的汇总
- **快速加载**: 优化的静态网站，支持缓存
- **响应式设计**: 适配桌面和移动设备

## 📁 项目结构

```
pangenome-hub/
├── src/
│   ├── crawler/        # 搜索爬虫模块
│   ├── processor/      # 数据处理模块
│   └── server/         # Web 服务器
├── public/             # 静态网页
│   ├── css/
│   ├── index.html      # 主页
│   ├── papers.html     # 论文页面
│   └── tools.html      # 工具页面
├── data/               # 数据文件
│   ├── papers.json
│   ├── knowledge.json
│   ├── tools.json
│   └── metadata.json
├── scripts/
│   └── update.js       # 更新脚本
└── config.json         # 配置文件
```

## 🚀 快速开始

### 启动服务器

```bash
cd ~/pangenome-hub
npm start
```

访问：http://localhost:3000

### 手动更新数据

```bash
npm run update
```

## 🔄 自动更新

设置 cron 任务每三天执行一次：

```bash
# 编辑 crontab
crontab -e

# 添加任务（每 3 天凌晨 2 点执行）
0 2 */3 * * cd ~/pangenome-hub && node scripts/update.js
```

## 📊 API 接口

- `GET /api/papers` - 获取论文列表
- `GET /api/knowledge` - 获取知识条目
- `GET /api/tools` - 获取工具列表
- `GET /api/metadata` - 获取元数据

## 🛠️ 开发

```bash
# 开发模式
npm run dev

# 修改配置
vim config.json
```

## 📝 数据格式

### 论文 (papers.json)

```json
{
  "id": "paper_001",
  "title": "论文标题",
  "abstract": "摘要（中文）",
  "doi": "10.xxxx/xxxxx",
  "url": "原文链接",
  "source": "期刊/来源",
  "publishedDate": "2024-01-01",
  "createdAt": 1704067200000
}
```

## 🌐 部署

### 使用 Nginx 反向代理

```nginx
server {
    listen 80;
    server_name pangenome.example.com;
    
    location / {
        proxy_pass http://localhost:3000;
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
    }
}
```

### 使用 PM2 管理进程

```bash
npm install -g pm2
pm2 start src/server/index.js --name pangenome-hub
pm2 save
```

## 📄 许可证

MIT License

---

**最后更新**: 2025-01-10
**版本**: 1.0.0
