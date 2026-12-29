# TASK-0002-R1 修正报告

日期：2026-12-29。未部署、未改 DNS、未正式发布文章。

## 修正内容
1. 草稿隔离：5 篇未批准文章移入 `drafts/`，公开首页/栏目/RSS/sitemap 已移除全部草稿链接与条目；`BUILD-EXCLUDE.md` 规定部署构建排除 drafts/、06-reports/、screenshots/。
2. README：修正包不含仓库根目录 README 覆盖，网站说明在 `05-website/README.md`；原「折腾实验室·资源索引」README 需账号侧从 main 分支恢复。
3. SEO：sitemap 只含 8 个正式页面，RSS 无正式文章（空频道并注明草稿审核中），域名统一 `05-website/site.config.json` 管理，未改 DNS。
4. 实测核查：GCP 费用标注为 2026-12-29 公开报价估算、非账单实测、待验证；WARP 延迟标注 2026-12-17 本机 v2rayN 实测环境与单样本限制。
5. 页面质量真实测试：本地静态服务器 13 个公开路径全部 HTTP 200；草稿旧路径 404；公开文件草稿 slug 泄漏 0；内链 10 条缺失 0；viewport、搜索框、CSS @media 响应式、8 条导航均存在。分类/标签随草稿隔离，正式文章发布后恢复展示；文章目录在草稿内保留。

## 卡点
- 截图：本地无 chromium/playwright/wkhtmltoimage，未伪造，首页+8 栏目截图待有浏览器环境补。
- 推送：修正包交 momo 推 task-0002-mvp 分支；根 README 恢复需账号侧操作。
