# TASK-0002-R4 报告

日期：2026-12-29。本地补项，未部署、未改 DNS、未合并 main、未正式发布。
注：R3 修正包曾整包落在 `r3/` 子目录，momo 已修正推送（正式 `05-website/` 已更新，commit 7ea8fe2a 起）；本包 zip 根目录直接是 `05-website/` 等，不再套内层目录。

## 1. 搜索实际页面 DOM 测试

- 脚本：`tests/search-dom-test.js`，node 实跑 **8/8 通过**。
- 方法：加载真实首页 `05-website/index.html`，提取页面实际内联 `oninput` handler 原文执行；向 DOM 注入 3 张测试卡片，触发 input 事件断言 `style.display` 过滤：`VPS`→1 张可见、`免费`→2、`MASQUE`→1、无匹配→0、空→3。
- 正式首页断言：0 个 `.card` 元素、无测试卡片文字，测试卡只存在于 tests/。
- 限制（如实说明）：本环境无 npm/jsdom/真实浏览器，DOM 为最小 shim（querySelectorAll/textContent/style/value）；被测 handler 代码为页面原文。真实浏览器 JS 交互复核仍待浏览器环境补。

## 2. 正式目录预期修改清单（r2 -> r3，模拟 git diff）

- 修改：`05-website/assets/style.css`（手机品牌/导航 CSS）、`05-website/README.md`（SEO 更新流程）、`screenshots/README.md` 及既有截图重渲。
- 新增：`06-reports/TASK-0002-R3-report.md`、`tests/search-filter-test.js`、6 张手机栏目截图；R4 新增 `tests/search-dom-test.js` 与本报告。
- 未改：8 栏目页面 HTML、`site.config.json`、robots/sitemap/rss、`drafts/` 5 篇、`tools/generate_seo.py`、`BUILD-EXCLUDE.md`。

## 3. 草稿隔离确认

- 5 篇未批准文章只在 `drafts/`；公开 `05-website/` 内无草稿链接（仅 README 一处文字说明草稿已隔离）；sitemap 只含 8 正式页，RSS 空频道；`BUILD-EXCLUDE.md` 规定部署构建排除 `drafts/`、`06-reports/`、`screenshots/`、`tests/`。

## 4. SEO 确认

- 域名统一以 `05-website/site.config.json` 的 `base_url`（https://www.aimo.loc.cc）为准；robots.txt/sitemap.xml/rss.xml 由 `tools/generate_seo.py` 生成，流程已写 `05-website/README.md`：改 config 后重跑脚本，不手工改生成文件，草稿不入 `published_articles`。

## 5. README 保留确认

- 本包不含仓库根目录 README，不覆盖原「折腾实验室·资源索引」；网站说明只在 `05-website/README.md`。根 README 已由 momo 恢复。

## 卡点

- 真实浏览器截图与 JS 交互复核待浏览器环境补，未伪造。
- 推送 `task-0002-mvp` 分支由 momo 批量执行；部署由 mo 决定。
