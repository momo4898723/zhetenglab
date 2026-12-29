# TASK-0002 报告：Global Tech Radar 中文版 MVP

状态：本地建设完成，未部署、未改 DNS、未正式发布，等 GPT 审核与 mo 批准。

## 交付
- 源码：05-website/（静态站，简体中文，8 栏目，响应式，分类/标签/搜索/封面/目录，SEO 基础，/en/ 预留英文版，四平台入口）
- 首批 5 篇中文草稿：GCP 90 天试用、2026 免费 AI 工具、免费域名坑、Oracle Cloud 免费 VPS、Cloudflare WARP 与 MASQUE。均标注实测/官方资料/理论分析，不虚构实测。
- 网站测试地址：本地打开 05-website/index.html；正式测试地址待部署批准后提供。
- 页面截图：待部署到测试环境后补（本地静态包可直接预览）。

## SEO 检查结果
- 每页 title/meta description/OG 标签齐全，lang=zh-CN
- sitemap.xml、rss.xml、robots.txt 已生成
- 栏目与文章 URL 结构清晰，内链完整

## 部署文档（台湾机 lemuel-tw-1，asia-east1，e2-medium）
- Nginx 反向代理 + Docker Compose 托管静态站或轻量 CMS
- HTTPS：Cloudflare CDN + 源站证书，www 官网、根域名 301，mx/blog 不动，改 DNS 先批准
- 备份：每日站点文件+数据库备份、每周快照，恢复演练
- 监控：CPU/内存/磁盘/网络/账单告警，预算 50%/80%/95% 提醒（告警不自动停费）
- 安全：SSH 密钥登录、防火墙最小端口、管理端口不公开、密钥不入仓库

## 卡点/待批准
1. 正式域名切换与 DNS 改动等 mo 批准
2. CMS 选型（静态先行 vs WordPress）等 GPT 审核
3. 截图与测试地址需部署环境批准后补齐
