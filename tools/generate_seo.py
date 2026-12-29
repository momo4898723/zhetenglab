#!/usr/bin/env python3
"""Regenerate robots.txt, sitemap.xml, rss.xml from 05-website/site.config.json (single source of truth for domain)."""
import json, pathlib
root = pathlib.Path(__file__).resolve().parent.parent / "05-website"
cfg = json.loads((root/"site.config.json").read_text())
base = cfg["base_url"].rstrip("/")
pages = cfg.get("published_pages", ["/","/ai-tools/","/vps-cloud/","/free-resources/","/tutorials/","/real-tests/","/about/","/contact/"])
(root/"robots.txt").write_text(f"User-agent: *\nAllow: /\nSitemap: {base}/sitemap.xml\n")
urls = "".join(f"<url><loc>{base}{p}</loc></url>" for p in pages)
(root/"sitemap.xml").write_text('<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">'+urls+"</urlset>\n")
items = "".join(f"<item><title>{a['title']}</title><link>{base}{a['path']}</link></item>" for a in cfg.get("published_articles", []))
desc = "发现有价值的技术，亲自测试，分享真正有用的东西。" + ("" if items else "暂无正式发布文章，草稿审核中。")
(root/"rss.xml").write_text(f'<?xml version="1.0" encoding="UTF-8"?><rss version="2.0"><channel><title>{cfg["site_name"]}</title><link>{base}/</link><description>{desc}</description>{items}</channel></rss>\n')
print("generated from", base)
