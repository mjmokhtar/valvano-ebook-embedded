"""Bangun versi statis untuk Vercel: salin mirror, sisipkan tampilan + navigasi ke tiap HTML."""
import json, os, shutil, sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
_argv = sys.argv; sys.argv = [_argv[0]]
import serve_valvano as sv
sys.argv = _argv

SRC, OUT = sys.argv[1], sys.argv[2]

shutil.rmtree(OUT, ignore_errors=True)
shutil.copytree(SRC, OUT)
shutil.copytree(sv.READER_DIR, os.path.join(OUT, "_reader"))
n = 0
for root, _, files in os.walk(OUT):
    for f in files:
        if f.lower().endswith((".htm", ".html")) and "_reader" not in root:
            p = os.path.join(root, f)
            with open(p, "rb") as fh: html = fh.read()
            with open(p, "wb") as fh: fh.write(sv.inject(html, f))
            n += 1
vercel = {
    "cleanUrls": False,
    "headers": [
        {"source": "/(.*)", "headers": [
            {"key": "Content-Security-Policy", "value": "upgrade-insecure-requests"},
            {"key": "Referrer-Policy", "value": "strict-origin-when-cross-origin"}]},
        {"source": "/(.*)\\.js", "headers": [
            {"key": "Content-Type", "value": "application/javascript; charset=utf-8"}]},
    ],
}
json.dump(vercel, open(os.path.join(OUT, "vercel.json"), "w"), indent=2)
print("HTML diproses:", n)
