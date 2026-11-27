# AI 福利雷达 · Altare 部署说明

## 这个后端做什么

- 每天北京时间 07:00 自动抓取 **saibodan.com / freeegg.top / cybereggs.net** 三个源站
- 把三个站的数据归一化、去重后写到 `data/snapshot.json`
- 通过 API 把最新数据喂给前端网站，前端打开即最新
- 三个源站任一挂掉不影响其他源，也不影响网站打开

## 目录结构

```
ai-benefit-radar/
├── index.html / styles.css / data.js / app.js   ← 前端站点
└── server/
    ├── package.json      依赖
    ├── server.js         Express 服务 + 定时任务
    ├── crawler.js        抓取编排（并发抓三站、合并去重）
    ├── parsers.js        三个源站的 DOM 解析器
    ├── fetch.js          带重试的 HTTP 抓取
    ├── store.js          快照读写
    └── data/snapshot.json ← 抓取结果（自动生成）
```

## 部署到 Altare（从 GitHub）

Altare 的 App Hosting 从 GitHub 仓库自动构建部署，按下面步骤：

### 1. 把项目推到 GitHub

在 `ai-benefit-radar/` 目录：

```bash
git init
git add .
git commit -m "AI 福利雷达"
git remote add origin https://github.com/你的用户名/ai-benefit-radar.git
git push -u origin main
```

> 注意：`server/node_modules/` 不用提交（建议加 `.gitignore`）。`server/data/snapshot.json` 可以提交也可以不提交——不提交的话首次启动会自动抓一次。

### 2. 在 Altare 创建应用

1. 打开 https://console.altare.gg → App Hosting → New app
2. 连接 GitHub，选择刚才的仓库和 `main` 分支
3. 关键：**Root directory 设为 `server`**（因为后端在子目录）
4. Runtime 选 **Node.js 22**
5. Build command：`npm install`
6. Start command：`npm start`
7. 点 Deploy，等构建完成，得到一个 `https://xxx.go.altare.global` 的 HTTPS 地址

### 3. 配置定时任务（可选）

后端代码里已经内置了 `node-cron`，默认每天北京时间 07:00 抓取，**不需要额外配置**。

想改时间，在 Altare 控制台给应用加环境变量 `CRON_CRON`（标准 5 段 cron，时区固定 Asia/Shanghai），例如：

- 每天 07:00 → `0 7 * * *`（默认）
- 每天 07:00 和 19:00 → `0 7,19 * * *`
- 每 6 小时 → `0 */6 * * *`

### 4. 验证

部署完成后访问：

- `https://你的应用.go.altare.global/` —— 前端站点，显示实时数据
- `https://你的应用.go.altare.global/api/status` —— 应返回 `sources` 三个站都是 `ok: true`
- `https://你的应用.go.altare.global/api/data` —— 返回完整 JSON 数据

刚部署时若快照为空，服务会自动抓一次（约 10-30 秒）。也可手动触发：

```bash
curl -X POST https://你的应用.go.altare.global/api/refresh
```

## 本地运行

```bash
cd server
npm install
PORT=3000 node server.js
```

然后打开 http://localhost:3000

## 环境变量

| 变量 | 默认值 | 说明 |
|---|---|---|
| `PORT` | `3000` | 服务端口，Altare 会自动注入 |
| `HOST` | `0.0.0.0` | 绑定地址 |
| `CRON_EXPR` | `0 7 * * *` | 定时抓取表达式（Asia/Shanghai） |

## API 一览

| 方法 | 路径 | 说明 |
|---|---|---|
| GET | `/api/data` | 完整数据快照（前端读这个） |
| GET | `/api/status` | 抓取状态、各源站统计 |
| GET | `/health` | 健康检查 |
| POST | `/api/refresh` | 手动触发抓取 |

## 数据说明与免责

- 本站为信息聚合，所有福利归属与最终解释权归各官方所有。
- 抓取的是三个公开站点的公开页面，未绕过任何登录或付费墙。
- 数据每日核验更新，但活动可能随时结束，领取前请以官方页面为准。
- 若源站改版导致解析失效，`/api/status` 会显示对应源站 `ok: false`，届时需更新 `parsers.js` 的选择器。
