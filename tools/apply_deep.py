# -*- coding: utf-8 -*-
"""把 deep.js / report.js 注入到每个测试页（幂等）"""
import pathlib

ROOT = pathlib.Path(__file__).resolve().parent
TAGS = [
    '<script src="/deep.js" defer></script>',
    '<script src="/report.js" defer></script>',
]
TARGETS = ["attachment", "patho", "lovei", "loveage", "dao", "breakup", "lovepersona"]

changed = []
for name in TARGETS:
    p = ROOT / name / "index.html"
    if not p.exists():
        print("[skip] %s 不存在" % p)
        continue
    html = p.read_text(encoding="utf-8")
    add = [t for t in TAGS if ('src="' + t.split('src="')[1].split('"')[0] + '"') not in html]
    if not add:
        continue
    block = "\n".join(add)
    if "</body>" in html:
        html = html.replace("</body>", block + "\n</body>", 1)
    else:
        html = html + "\n" + block + "\n"
    p.write_text(html, encoding="utf-8")
    changed.append(name)

print("patched:", ",".join(changed) if changed else "(none)")
