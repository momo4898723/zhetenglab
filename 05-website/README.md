# Global Tech Radar（全球科技雷达）中文版 MVP — TASK-0002

发现有价值的技术，亲自测试，分享真正有用的东西。

简体中文静态站，8 栏目：首页 / AI 工具 / VPS 与云服务 / 免费资源 / 技术教程 / 实测实验室 / 关于我们 / 联系我们。响应式，分类/标签/搜索，SEO 基础（meta/OG/sitemap/RSS/robots），`/en/` 预留英文版，页脚预留 YouTube / X / Telegram / GitHub 入口。

状态：MVP 草稿，未部署、未正式发布。首批 5 篇为未发布草稿（页面顶部有「草稿 · 未发布」标记），等 GPT 审核与 mo 批准。

## 目录
- `05-website/` 站点源码（纯静态 HTML/CSS，无构建步骤）
- `06-reports/` 任务报告
- `screenshots/` 页面截图（待补，见报告说明）

## 依赖说明
无第三方依赖。仅需任意静态文件服务器（Python http.server / Nginx / Cloudflare Pages 均可）。

## 本地运行指南
```bash
cd 05-website
python3 -m http.server 8000
# 打开 http://localhost:8000/
```
或直接用浏览器打开 `05-website/index.html`。

## 部署文档（方案，未执行）
目标：台湾机 lemuel-tw-1（asia-east1，e2-medium）。Nginx 托管静态站（或 Docker Compose），Cloudflare CDN + HTTPS，www 官网、根域名 301，mx 邮件与 blog 不动。每日备份站点文件、每周快照；监控 CPU/内存/磁盘/网络/账单。改 DNS 与正式部署须 mo 批准后执行。

## TASK-0002-R1 修正
- 5 篇未批准草稿已移入仓库 `drafts/`，不在公开首页/栏目/RSS/sitemap 出现，部署构建排除（见 `BUILD-EXCLUDE.md`）。
- 本包不含仓库根目录 README 覆盖；原「折腾实验室·资源索引」README 需账号侧从 main 分支恢复。
- 域名统一由 `site.config.json` 管理。

## SEO 文件更新流程

域名与已发布页面/文章只在 `site.config.json` 维护（`base_url`、`published_pages`、`published_articles`）。
修改 `site.config.json` 后，必须重新运行：

```bash
python3 ../tools/generate_seo.py
```

该脚本从配置重新生成 `robots.txt`、`sitemap.xml`、`rss.xml`，三处域名以配置为准，不要手工改这三个文件。
正式域名未批准前不改 DNS、不切换域名。草稿文章不得加入 `published_articles`，审核批准正式发布后才加入并重跑脚本。
