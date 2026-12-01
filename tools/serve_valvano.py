"""
Server mirror e-book Valvano — Reader Edition.

- File HTML asli di DEST tidak diubah di disk (lisensi CC BY-NC-ND 4.0).
- Saat halaman .htm/.html dikirim, server menyisipkan:
    * <link> ke /_reader/reader.css + Google Fonts
    * masthead + navigasi prev / daftar isi / next (atas & bawah)
- Header untuk memperbaiki YouTube Error 153 & mixed content.

Jalankan:  python3 serve_valvano.py [DEST] [PORT]
"""
import functools
import http.server
import os
import re
import sys

BASE = os.path.dirname(os.path.abspath(__file__))
DEST = sys.argv[1] if len(sys.argv) > 1 else "/root/valvano-ebook"
PORT = int(sys.argv[2]) if len(sys.argv) > 2 else 6123
READER_DIR = os.path.join(BASE, "_reader")
if not os.path.isdir(READER_DIR):  # saat berada di folder tools/ dalam situs
    READER_DIR = os.path.join(os.path.dirname(BASE), "_reader")

# Urutan baca (nomor bab, bukan urutan tampil di daftar isi asli)
ORDER = [
    ("index.html", "Contents"),
    ("C1_EmbeddedSystemsShapeTheWorld.htm", "1 · Introduction"),
    ("C2_FundamentalConcepts.htm", "2 · Fundamental Concepts"),
    ("C3_Electronics.htm", "3 · Electronics"),
    ("C4_DigitalLogic.htm", "4 · Digital Logic"),
    ("C5_IntroductionToC.htm", "5 · Introduction to C"),
    ("C6_MicrocontrollerPorts.htm", "6 · Microcontroller Ports"),
    ("C7_DesignDevelopment.htm", "7 · Design & Development"),
    ("C8_SwitchLED.htm", "8 · Switches and LEDs"),
    ("C9_ArrayFunctionalDebugging.htm", "9 · Arrays & Debugging"),
    ("C10_FiniteStateMachines.htm", "10 · Finite State Machines"),
    ("C11_SerialInterface.htm", "11 · UART Serial Interface"),
    ("C12_Interrupts.htm", "12 · Interrupts"),
    ("C13_DACSound.htm", "13 · DAC and Sound"),
    ("C14_ADCdataAcquisition.htm", "14 · ADC & Data Acquisition"),
    ("C15_CompleteEmbeddedSystem.htm", "15 · Game Design"),
    ("C16_InternetOfThings.htm", "16 · Internet of Things"),
    ("C17_Local.htm", "17 · Local Variables & LCD"),
    ("Appendix.htm", "Appendix"),
    ("VideoLinks.htm", "Video Links"),
    ("EbookIndex.htm", "Index"),
]
POS = {name.lower(): i for i, (name, _) in enumerate(ORDER)}

HEAD_INJECT = (
    b'<meta http-equiv="Content-Security-Policy" content="upgrade-insecure-requests">'
    b'<meta name="referrer" content="strict-origin-when-cross-origin">'
    b'<link rel="preconnect" href="https://fonts.googleapis.com">'
    b'<link rel="stylesheet" href="https://fonts.googleapis.com/css2?'
    b'family=Playfair+Display:wght@700&family=Source+Serif+4:ital,wght@0,400;0,700;1,400'
    b'&family=IBM+Plex+Mono&display=swap">'
    b'<meta name="viewport" content="width=device-width, initial-scale=1">'
    b'<link rel="stylesheet" href="_reader/reader.css">'
)


def esc(s):
    return s.replace("&", "&amp;").replace("<", "&lt;").replace(">", "&gt;")


def nav_html(name):
    i = POS.get(name.lower())
    if i is None:
        prev_ = nxt = None
        label = esc(name)
    else:
        prev_ = ORDER[i - 1] if i > 0 else None
        nxt = ORDER[i + 1] if i + 1 < len(ORDER) else None
        label = esc(ORDER[i][1])
    left = f'<a href="{prev_[0]}">&larr; {esc(prev_[1])}</a>' if prev_ else ""
    right = f'<a href="{nxt[0]}">{esc(nxt[1])} &rarr;</a>' if nxt else ""
    return (
        f'<div class="vr-nav"><span class="vr-side">{left}</span>'
        f'<span class="vr-mid"><a href="index.html">{label}</a></span>'
        f'<span class="vr-side">{right}</span></div>'
    )


def top_html(name):
    return (
        '<header class="vr-mast"><div class="vr-rule"></div>'
        '<div class="vr-meta"><span>Volume 1</span><span class="vr-brand">The Toaster &middot; Reader Edition</span>'
        '<span>ARM Cortex-M</span></div>'
        '<div class="vr-title"><a href="index.html">Embedded Systems</a></div>'
        '<div class="vr-meta"><span>Shape the World</span>'
        '<span>Valvano &amp; Yerraballi</span><span>UT Austin</span></div>'
        '<div class="vr-rule"></div>' + nav_html(name) + '</header>'
    ).encode("ascii", "xmlcharrefreplace")


def bottom_html(name):
    return (
        '<footer class="vr-foot">' + nav_html(name) +
        '<p class="vr-note">Isi asli oleh Jonathan Valvano &amp; Ramesh Yerraballi, '
        'CC BY-NC-ND 4.0. Disajikan ulang oleh Toaster sebagai mirror nonkomersial; '
        'hanya tampilan yang diubah, isi tetap asli.</p></footer>'
        + (
        '<script>(function(){var ps=document.querySelectorAll("p.MsoBodyText,p.BodyText,p.MsoNormal");'
        'for(var i=0;i<ps.length;i++){var p=ps[i],t=(p.textContent||"").trim();'
        'if(t.length>180&&!p.closest("table")&&!p.querySelector("img,iframe")){p.classList.add("vr-lead");break;}}})();</script>'
        if re.match(r"C\d+_", name) else '')
        # dibuka langsung sebagai file (file://): YouTube pasti Error 153 karena tidak ada Referer,
        # jadi ganti embed dengan tautan "Tonton di YouTube"
        + '<script>(function(){if(location.protocol!=="file:")return;'
        'document.querySelectorAll("iframe[src*=\'youtube\']").forEach(function(f){'
        'var id=(f.getAttribute("src").match(/embed\\/([^?&\\/]+)/)||[])[1];if(!id)return;'
        'var a=document.createElement("a");a.href="https://www.youtube.com/watch?v="+id;a.target="_blank";'
        'a.className="vr-yt";a.textContent="\\u25B6 Tonton video di YouTube";f.replaceWith(a);});})();</script>'
        # beberapa simbol di file asli tersimpan UTF-8 di halaman windows-1252 (rusak juga di situs asli);
        # kembalikan ke karakter yang dimaksud, tanpa mengubah isi lain
        '<script>(function(){var m={"\\u00e2\\u201e\\u00a6":"\\u03a9","\\u00c2\\u00bd":"\\u00bd",'
        '"\\u00e2\\u20ac\\u2122":"\\u2019","\\u00e2\\u20ac\\u201c":"\\u2013"};'
        'var w=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT),n;'
        'while(n=w.nextNode()){var v=n.nodeValue,o=v;for(var k in m){if(v.indexOf(k)>-1)v=v.split(k).join(m[k]);}'
        'if(v!==o)n.nodeValue=v;}})();</script>'
    ).encode("ascii", "xmlcharrefreplace")


JQ_FALLBACK = (
    b'<script>window.jQuery||document.write('
    b'\'<script src="_reader/jquery.min.js"><\\/script>\')</script>'
)


def fix_iframe(m):
    tag = m.group(0)
    if not re.search(rb"youtube", tag, re.I):
        return tag
    tag = re.sub(rb"http://(www\.)?youtube\.com", rb"https://www.youtube.com", tag, flags=re.I)
    tag = re.sub(rb"\sreferrerpolicy=(\"[^\"]*\"|'[^']*'|\S+)", b"", tag, flags=re.I)
    return tag[:7] + b' referrerpolicy="strict-origin-when-cross-origin"' + tag[7:]


def inject(html, name):
    # embed YouTube: paksa https + referrerpolicy di tag-nya (Error 153 = Referer tidak terkirim)
    html = re.sub(rb"<iframe\b[^>]*>", fix_iframe, html, flags=re.I)
    # cadangan jQuery lokal kalau CDN lama (aspnetcdn/googleapis) tidak bisa diakses
    html = re.sub(rb"<script[^>]*jquery[^>]*>\s*</script>",
                  lambda m: m.group(0) + JQ_FALLBACK, html, flags=re.I)
    if re.search(rb"</head>", html, re.I):
        html = re.sub(rb"</head>", lambda m: HEAD_INJECT + m.group(0), html, count=1, flags=re.I)
    else:
        html = HEAD_INJECT + html
    if re.search(rb"<body[^>]*>", html, re.I):
        html = re.sub(rb"<body[^>]*>", lambda m: m.group(0) + top_html(name), html, count=1, flags=re.I)
    else:
        html = top_html(name) + html
    if re.search(rb"</body>", html, re.I):
        html = re.sub(rb"</body>", lambda m: bottom_html(name) + m.group(0), html, count=1, flags=re.I)
    else:
        html += bottom_html(name)
    return html


class Handler(http.server.SimpleHTTPRequestHandler):
    # file .js asli berisi UTF-8 (simbol Ω dll); tanpa charset, browser membacanya
    # sebagai windows-1252 mengikuti halaman, sehingga muncul "â„¦"
    extensions_map = {
        **http.server.SimpleHTTPRequestHandler.extensions_map,
        ".js": "application/javascript; charset=utf-8",
        ".css": "text/css; charset=utf-8",
        ".svg": "image/svg+xml",
    }

    def end_headers(self):
        self.send_header("Content-Security-Policy", "upgrade-insecure-requests")
        self.send_header("Referrer-Policy", "strict-origin-when-cross-origin")
        super().end_headers()

    def translate_path(self, path):
        clean = path.split("?", 1)[0].split("#", 1)[0]
        if clean.startswith("/_reader/"):
            return os.path.join(READER_DIR, os.path.basename(clean))
        return super().translate_path(path)

    def do_GET(self):
        fs = self.translate_path(self.path)
        if os.path.isdir(fs):
            idx = os.path.join(fs, "index.html")
            if os.path.isfile(idx):
                fs = idx
        if os.path.isfile(fs) and fs.lower().endswith((".htm", ".html")) \
                and not fs.startswith(READER_DIR):
            with open(fs, "rb") as f:
                body = inject(f.read(), os.path.basename(fs))
            # charset asli dibiarkan: browser membaca <meta charset> di file
            self.send_response(200)
            self.send_header("Content-Type", "text/html")
            self.send_header("Content-Length", str(len(body)))
            self.send_header("Cache-Control", "no-cache")
            self.end_headers()
            self.wfile.write(body)
            return
        super().do_GET()


if __name__ == "__main__":
    print(f"Serving {DEST} on :{PORT}  (reader css: {READER_DIR})")
    http.server.ThreadingHTTPServer(
        ("", PORT), functools.partial(Handler, directory=DEST)
    ).serve_forever()
