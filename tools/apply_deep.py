# -*- coding: utf-8 -*-
"""把 /deep.js 注入到每个测试页（幂等，可重复跑）"""
import pathlib

ROOT = pathlib.Path(__file__).resolve().parent.parent
TAG = '<script src="/deep.js" defer></script>'
TARGETS = ["attachment", "patho", "lovei", "loveage", "dao", "breakup", "lovepersona"]

changed = []
for name in TARGETS:
    p = ROOT / name / "index.html"
    if not p.exists():
        print("[skip] %s" % p)
        continue
    html = p.read_text(encoding="utf-8")
    if "/deep.js" in html:
        continue
    if "</body>" in html:
        html = html.replace("</body>", TAG + "\n</body>", 1)
    else:
        html = html + "\n" + TAG + "\n"
    p.write_text(html, encoding="utf-8")
    changed.append(name)

print("patched:", ",".join(changed) if changed else "(none)")
