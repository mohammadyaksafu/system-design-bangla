"""
System Design গল্পে গল্পে — পেজ তৈরির স্ক্রিপ্ট

লেখা বদলাতে:  src/chapters/ ফোল্ডারের ফাইল এডিট করুন, তারপর চালান:
    python build.py

নতুন অধ্যায়:  src/chapters/-এ একটা ফাইল বানান (<section class="chapter" id="...">…</section>),
তারপর নিচের CHAPTERS তালিকায় এক লাইন যোগ করে build.py চালান।
সূচিপত্র, হোম পেজের কার্ড, আগের/পরের বোতাম, অধ্যায় নম্বর সব নিজে থেকেই তৈরি হবে।
"""
import html
import sys
import re
from pathlib import Path

ROOT = Path(__file__).parent
SRC = ROOT / "src"
REPO = "https://github.com/mohammadyaksafu/system-design-bangla"

PARTS = {
    1: ("পর্ব ১", "ভিত্তি", "একটা মুদি দোকান থেকে শুরু — প্রতিটা টুল আসে একটা নির্দিষ্ট ব্যথা থেকে।"),
    2: ("পর্ব ২", "Operating System — ভেতরের কলকব্জা", "System Design-এর অনেক রহস্যের উত্তর OS-এর ভেতরে: thread, lock, memory, I/O, container।"),
    3: ("পর্ব ৩", "স্কেল ও টিকে থাকা", "অনেক বড় হওয়ার পরের সমস্যা: হঠাৎ ভিড়, ডাটাবেসের সীমা, সার্ভার মরে যাওয়া, বাগ খুঁজে না পাওয়া।"),
    4: ("পর্ব ৪", "Machine Learning System Design", "মডেল বানানো ১০%, বাকি ৯০% তার চারপাশের সিস্টেম। Recommendation, fraud, LLM চ্যাটবট ডিজাইন।"),
    5: ("পর্ব ৫", "অনুশীলন", "সব জোড়া লাগানো, সিদ্ধান্তের গাইড, আর ইন্টারভিউ-ধাঁচের কেস।"),
}

# (ফাইল, পর্ব, ইমোজি, ছোট শিরোনাম, এক লাইনের বিবরণ)
CHAPTERS = [
    ("00-intro.html", 1, "🧭", "কেন Case-based চিন্তা?", "ডাক্তার যেমন রোগ দেখে ওষুধ দেন — টুল বাছাইয়ের চারটা প্রশ্ন।"),
    ("01-monolith.html", 1, "🏪", "শুরু: একটা সার্ভার, একটা স্বপ্ন", "মামার মুদি দোকান অনলাইনে। কেন Monolith খারাপ না।"),
    ("02-docker.html", 1, "🐳", 'Docker: "আমার মেশিনে তো চলে!"', "টিফিন ক্যারিয়ার উপমা, Dockerfile, docker-compose।"),
    ("03-worker.html", 1, "🍛", "Worker: রান্নাঘরের বাবুর্চি", "অর্ডার বাটন ১০ সেকেন্ড ঘোরে। Queue, retry, DLQ, idempotency।"),
    ("04-microservice.html", 1, "🏥", "Microservice: ঈদের সেলে ধস", "গ্রামের ডাক্তার বনাম বড় হাসপাতাল, আর Microservice-এর লুকানো দাম।"),
    ("05-database.html", 1, "🗄️", "Multiple Database: সবার আলমারি এক না", "SQL, MongoDB, Redis, Elasticsearch — আর dual write-এর বিপদ।"),
    ("06-kafka.html", 1, "📰", "Kafka: শহরের ডাকঘর", "খবরের কাগজ উপমা। Topic, partition, consumer group।"),
    ("07-redis.html", 1, "🔪", "Redis: সুইস আর্মি নাইফ", "OTP, leaderboard, lock, জিও সার্চ — data structure দিয়ে সমাধান।"),
    ("08-rabbitmq.html", 1, "✉️", "RabbitMQ: জিপিও-র চিঠি বাছাই ঘর", "Exchange, routing, ack — আর Redis বনাম RabbitMQ বনাম Kafka।"),
    ("09-os-process-thread.html", 2, "🍳", "Process, Thread ও Event Loop", "৮ কোরের সার্ভারে একটাই কোর ব্যস্ত কেন? CPU-bound বনাম I/O-bound।"),
    ("10-os-concurrency.html", 2, "🛺", "Race Condition, Lock ও Deadlock", "স্টক ৫, বিক্রি ৭! আর গুলিস্তানের মোড়ের জ্যাম।"),
    ("11-os-memory.html", 2, "📚", "Memory, Memory Leak ও OOM Killer", "Container হঠাৎ মরে, exit code 137। Virtual memory, swap।"),
    ("12-os-io-container.html", 2, "🏢", "Scheduling, I/O ও Container-এর ভেতর", "Kafka কেন দ্রুত, epoll, fsync, namespaces আর cgroups।"),
    ("13-load-balancer.html", 3, "⚖️", "Load Balancer: ব্যাংকের টোকেন মেশিন", "Vertical বনাম horizontal scaling, stateless সার্ভার।"),
    ("14-caching.html", 3, "🧊", "Caching ও CDN: রান্নাঘরের ফ্রিজ", "পুরনো দাম দেখানো, cache stampede, cache-aside।"),
    ("15-replication-sharding.html", 3, "📒", "Replication ও Sharding", '"অর্ডার দিলাম, দেখাচ্ছে না!" — replica lag আর shard key।'),
    ("16-resilience.html", 3, "🔌", "Rate Limit ও Circuit Breaker", "Bot আক্রমণ আর cascading failure — বাসার ফিউজ উপমা।"),
    ("17-kubernetes.html", 3, "🧵", "Kubernetes: ফ্লোর ম্যানেজার", "রাত ৩টায় হাতে হাতে docker run আর না। Pod, Deployment, HPA।"),
    ("18-observability.html", 3, "🩺", "Observability: ডাক্তারি পরীক্ষা", "Logs, metrics, traces, golden signals, SLO।"),
    ("19-cap.html", 3, "🧣", "CAP Theorem: শেষ জামদানিটা কার?", "নেটওয়ার্ক কাটলে Consistency না Availability?"),
    ("20-ml-basics.html", 4, "🧪", "ML System কেন আলাদা", "Notebook থেকে প্রোডাকশন, batch বনাম online, training-serving skew।"),
    ("21-ml-recommendation.html", 4, "🛒", "ডিজাইন: Recommendation সিস্টেম", "২০ লাখ প্রোডাক্ট থেকে ৫০ms-এ সেরা ১০টা। Embedding, feature store।"),
    ("22-ml-fraud-detection.html", 4, "🕵️", "ডিজাইন: রিয়েল-টাইম Fraud Detection", "১০০ms-এ সিদ্ধান্ত, ভারসাম্যহীন ডাটা, দেরিতে আসা লেবেল।"),
    ("23-mlops.html", 4, "🗺️", "MLOps: Drift ও A/B Test", "পুরনো ম্যাপে গাড়ি চালানো। Shadow, canary, retraining।"),
    ("24-llm-rag-chatbot.html", 4, "🤖", "ডিজাইন: বাংলা সাপোর্ট চ্যাটবট (RAG)", "Hallucination, prompt injection, vector DB, খরচ কমানো।"),
    ("25-together.html", 5, "🛍️", "সব মিলিয়ে: একটা অর্ডারের যাত্রা", "ফারহানা আপার শাড়ির অর্ডার — পুরো আর্কিটেকচার এক নজরে।"),
    ("26-decision.html", 5, "🧭", "কখন কী: Decision Guide", "লক্ষণ দেখে টুল বাছাই, আর স্কেল অনুযায়ী রোডম্যাপ।"),
    ("27-cases.html", 5, "🎯", "Case Study প্রশ্ন ও উত্তর", "১৩টা ইন্টারভিউ-ধাঁচের কেস: ফ্ল্যাশ সেল, সিট বুকিং, ETA, ...।"),
    ("28-mistakes.html", 5, "⚠️", "সাধারণ ভুলগুলো", "Distributed monolith, dual write, KEYS *, auto-ack...।"),
    ("29-glossary.html", 5, "📚", "শব্দকোষ", "বাংলা-ইংরেজি পরিভাষা আর পরের ধাপে কী পড়বেন।"),
]

BN = str.maketrans("0123456789", "০১২৩৪৫৬৭৮৯")
def bn(x): return str(x).translate(BN)
def esc(x): return html.escape(x, quote=True)
def plain(h): return re.sub(r"\s+", " ", re.sub(r"<[^>]+>", "", h)).strip()

LAST = bn(len(CHAPTERS) - 1)
SVG_DEFS = (SRC / "svg-defs.html").read_text(encoding="utf-8")


def head(title, desc):
    return f'''<!doctype html>
<html lang="bn">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<meta name="theme-color" content="#0b7a5c">
<title>{esc(title)}</title>
<meta name="description" content="{esc(desc)}">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Hind+Siliguri:wght@400;500;600;700&family=Inter:wght@400;600&family=JetBrains+Mono:wght@400;500&display=swap" rel="stylesheet">
<link rel="stylesheet" href="style.css?v=4">
<script>
  // থিম আর লেখার আকার আগেই সেট করি যেন পেজ লোডে ঝাঁকুনি না হয়
  (function () {{
    var d = document.documentElement, t = null, f = null;
    try {{ t = localStorage.getItem("theme"); f = localStorage.getItem("fs"); }} catch (e) {{}}
    if (!t) t = (window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches) ? "dark" : "light";
    d.setAttribute("data-theme", t);
    d.setAttribute("data-fs", f || "md");
  }})();
</script>
</head>
'''


def drawer(current):
    out = ['<nav class="drawer" id="drawer" aria-label="সূচিপত্র">',
           '  <div class="drawer-head"><b>📚 সূচিপত্র</b><label for="navToggle" class="icon-btn" aria-label="বন্ধ করুন">✕</label></div>',
           f'  <ol><li><a class="home-link{" current" if current == "index.html" else ""}" href="index.html"><span class="n">🏠</span><span>হোম</span></a></li></ol>']
    part = 0
    for i, (f, p, e, t, d) in enumerate(CHAPTERS):
        if p != part:
            if part:
                out.append("  </ol>")
            part = p
            out.append(f'  <div class="part">{PARTS[p][0]}: {PARTS[p][1]}</div>\n  <ol>')
        cur = ' class="current" aria-current="page"' if f == current else ""
        out.append(f'    <li><a href="{f}" data-f="{f}"{cur}><span class="n">{bn(i)}</span><span>{esc(t)}</span></a></li>')
    out.append("  </ol>\n</nav>")
    return "\n".join(out)


def topbar():
    return '''<input type="checkbox" id="navToggle" class="nav-toggle" aria-hidden="true" tabindex="-1">
<header class="topbar">
  <label for="navToggle" class="icon-btn menu-btn" id="menuBtn" role="button" tabindex="0" aria-label="সূচিপত্র খুলুন">☰</label>
  <a class="brand" href="index.html">System Design <span>গল্পে গল্পে</span></a>
  <div class="top-actions">
    <button class="icon-btn" id="fontBtn" type="button" aria-label="লেখার আকার বদলান">অ<small>±</small></button>
    <button class="icon-btn" id="themeBtn" type="button" aria-label="থিম বদলান">🌓</button>
  </div>
</header>'''


def bottombar(prev, nxt, pos):
    p = (f'<a class="prev" href="{prev[0]}" title="{esc(prev[1])}"><b>‹</b><span>আগের</span></a>'
         if prev else '<span class="prev disabled"></span>')
    n = (f'<a class="next" href="{nxt[0]}" title="{esc(nxt[1])}"><span>{"শুরু করুন" if pos is None else "পরের"}</span><b>›</b></a>'
         if nxt else '<a class="next" href="index.html"><span>হোম</span><b>⌂</b></a>')
    label = "☰ সূচি" if pos is None else f"☰ {pos} / {LAST}"
    plain_pos = "সূচিপত্র বাম পাশে" if pos is None else f"অধ্যায় {pos} / {LAST}"
    return f'''<nav class="bottombar" id="bottombar" aria-label="অধ্যায় নেভিগেশন">
  <div class="bb-inner">
    {p}
    <label for="navToggle" class="mid mid-toggle" role="button" tabindex="0">{label}</label>
    <span class="mid mid-pos">{plain_pos}</span>
    {n}
  </div>
</nav>'''


def foot():
    return f'''<footer class="page-footer">
  <p>বিনামূল্যে শেখার জন্য। ভুল পেলে বা নতুন কেস যোগ করতে চাইলে <a href="{REPO}" target="_blank" rel="noopener">GitHub</a>-এ Issue/PR দিন। 🇧🇩</p>
  <p>"সমস্যা আগে, টুল পরে।"</p>
</footer>'''


def page(title, desc, current, main_html, prev, nxt, pos):
    return (head(title, desc)
            + f'<body data-page="{current}">\n<div id="progress"></div>\n' + SVG_DEFS
            + topbar() + "\n" + drawer(current)
            + '\n<label for="navToggle" class="scrim" aria-hidden="true"></label>\n'
            + main_html + "\n" + foot() + "\n" + bottombar(prev, nxt, pos)
            + '\n<script src="script.js?v=4"></script>\n</body>\n</html>\n')


def build():
    try:
        sys.stdout.reconfigure(encoding="utf-8")
    except Exception:
        pass
    n = len(CHAPTERS)
    for i, (f, p, e, t, d) in enumerate(CHAPTERS):
        sec = (SRC / "chapters" / f).read_text(encoding="utf-8").strip()
        sec = re.sub(r'<div class="ch-num">[^<]*</div>', f'<div class="ch-num">{PARTS[p][0]} · অধ্যায় {bn(i)}</div>', sec, count=1)
        h2 = plain(re.search(r"<h2>(.*?)</h2>", sec, re.S).group(1))
        m = re.search(r"<p>(.*?)</p>", sec, re.S)
        desc = plain(m.group(1))[:155] if m else h2
        prev = (CHAPTERS[i - 1][0], CHAPTERS[i - 1][3]) if i > 0 else ("index.html", "হোম")
        nxt = (CHAPTERS[i + 1][0], CHAPTERS[i + 1][3]) if i < n - 1 else None
        pager = '<nav class="pager" aria-label="আগের ও পরের অধ্যায়">'
        pager += f'<a class="prev" href="{prev[0]}"><small>← আগের</small><b>{esc(prev[1])}</b></a>'
        pager += (f'<a class="next" href="{nxt[0]}"><small>পরের অধ্যায় →</small><b>{esc(nxt[1])}</b></a>' if nxt
                  else '<a class="next" href="index.html"><small>শেষ! 🎉</small><b>হোমে ফিরে যান</b></a>')
        pager += "</nav>"
        main = f'<main class="page" data-chapter="{bn(i)}" data-title="{esc(t)}">\n{sec}\n{pager}\n</main>'
        (ROOT / f).write_text(page(f"{h2} | System Design গল্পে গল্পে", desc, f, main, prev, nxt, bn(i)), encoding="utf-8")

    # হোম পেজ
    cards = []
    for p, (label, name, blurb) in PARTS.items():
        cards.append(f'<div class="part-head"><div class="ch-num">{label}</div><h2>{name}</h2><p>{blurb}</p></div>\n<div class="cards">')
        for i, (f, pp, e, t, d) in enumerate(CHAPTERS):
            if pp != p:
                continue
            cards.append(f'''  <a class="card" href="{f}" data-f="{f}">
    <span class="emoji">{e}</span>
    <span class="body"><span class="num">অধ্যায় {bn(i)}</span><span class="card-title">{esc(t)}</span><span class="card-desc">{esc(d)}</span></span>
    <span class="seen">✓</span>
  </a>''')
        cards.append("</div>")
    home = (SRC / "home.html").read_text(encoding="utf-8")
    home = home.replace('<div id="chapterCards"></div>', '<div id="chapterCards">\n' + "\n".join(cards) + "\n</div>")
    home = re.sub(r"৩০টা অধ্যায়", f"{bn(n)}টা অধ্যায়", home)
    main = f'<main class="page home">\n{home}\n</main>'
    (ROOT / "index.html").write_text(
        page("System Design গল্পে গল্পে: Docker, Kafka, Redis, RabbitMQ, OS, ML — বাংলায়",
             "বাংলায় গল্পের মাধ্যমে case-based system design: Docker, Kafka, Redis, RabbitMQ, Microservice, Operating System, Load Balancer, Caching, Kubernetes, CAP, ML system design ও LLM/RAG।",
             "index.html", main, None, (CHAPTERS[0][0], CHAPTERS[0][3]), None),
        encoding="utf-8")
    print(f"✓ {n} অধ্যায় + হোম পেজ তৈরি হলো")


if __name__ == "__main__":
    build()
