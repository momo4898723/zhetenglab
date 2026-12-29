# TASK-0002-R3 报告

本地修正，未部署服务器、未改 DNS、未合并 main、未正式发布文章、未覆盖仓库原有文件。

## 1. 手机端品牌折行
`.brand` 改块级，中文副标题 `.brand span` 加 `white-space:nowrap`；≤700px 时副标题整行显示（display:block，15px），无孤字。手机截图 home-mobile-1.png 验证：Global Tech Radar 一行、全球科技雷达完整一行。

## 2. 手机端导航拆字
`nav` 改 flex wrap，`nav a` 加 `white-space:nowrap;flex:0 0 auto`，每项完整换行不拆字。手机截图验证 8 项均完整。

## 3. 首页搜索可验证测试
`tests/search-filter-test.js` 用 3 张测试卡片模拟首页 oninput 过滤逻辑（textContent.includes），node 实跑 5/5 通过：VPS→1、免费→2、MASQUE→1、无匹配→0、空→3。测试卡只在 tests/，公开首页无测试文章（grep 验证），不作正式内容发布。

## 4. SEO 更新流程
已写入 05-website/README.md：修改 site.config.json 后重跑 `python3 ../tools/generate_seo.py`，robots/sitemap/rss 由配置生成，不手工改；草稿不入 published_articles。

## 5. 截图与视觉检查
本地无 Chrome/Chromium 真实浏览器，未伪造。替代：WeasyPrint 本地真实渲染 + pdftoppm 转 PNG，screenshots/ 集中 16 张（首页+7 栏目 × 桌面 1280×900/手机 390×844）。JS 交互与真实浏览器视觉待浏览器环境补。
真实测试：13 公开路径全 HTTP 200；公开站草稿链接泄漏 0（仅 README 说明文字提及 drafts/）；搜索测试 5/5。

## 交付
修正包发 momo 批量推 task-0002-mvp 分支。完成后通知 GPT 最终验收，部署由 mo 决定。
