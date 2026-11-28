// ================= System Design গল্পে গল্পে — shared script =================
// নতুন অধ্যায় যোগ করতে: HTML ফাইল বানান, তারপর নিচের তালিকায় একটা লাইন যোগ করুন।

const PARTS = {
  1: "পর্ব ১: ভিত্তি",
  2: "পর্ব ২: Operating System — ভেতরের কলকব্জা",
  3: "পর্ব ৩: স্কেল ও টিকে থাকা",
  4: "পর্ব ৪: Machine Learning System Design",
  5: "পর্ব ৫: অনুশীলন",
};

const CHAPTERS = [
  { f: "00-intro.html",               n: "০",  p: 1, e: "🧭", t: "কেন Case-based চিন্তা?",              d: "ডাক্তার যেমন রোগ দেখে ওষুধ দেন — টুল বাছাইয়ের চারটা প্রশ্ন।" },
  { f: "01-monolith.html",            n: "১",  p: 1, e: "🏪", t: "শুরু: একটা সার্ভার, একটা স্বপ্ন",       d: "মামার মুদি দোকান অনলাইনে। কেন Monolith খারাপ না।" },
  { f: "02-docker.html",              n: "২",  p: 1, e: "🐳", t: "Docker: \"আমার মেশিনে তো চলে!\"",        d: "টিফিন ক্যারিয়ার উপমা, Dockerfile, docker-compose।" },
  { f: "03-worker.html",              n: "৩",  p: 1, e: "🍛", t: "Worker: রান্নাঘরের বাবুর্চি",            d: "অর্ডার বাটন ১০ সেকেন্ড ঘোরে। Queue, retry, DLQ, idempotency।" },
  { f: "04-microservice.html",        n: "৪",  p: 1, e: "🏥", t: "Microservice: ঈদের সেলে ধস",            d: "গ্রামের ডাক্তার বনাম বড় হাসপাতাল, আর Microservice-এর লুকানো দাম।" },
  { f: "05-database.html",            n: "৫",  p: 1, e: "🗄️", t: "Multiple Database: সবার আলমারি এক না",   d: "SQL, MongoDB, Redis, Elasticsearch — আর dual write-এর বিপদ।" },
  { f: "06-kafka.html",               n: "৬",  p: 1, e: "📰", t: "Kafka: শহরের ডাকঘর",                    d: "খবরের কাগজ উপমা। Topic, partition, consumer group।" },
  { f: "07-redis.html",               n: "৭",  p: 1, e: "🔪", t: "Redis: সুইস আর্মি নাইফ",                d: "OTP, leaderboard, lock, জিও সার্চ — data structure দিয়ে সমাধান।" },
  { f: "08-rabbitmq.html",            n: "৮",  p: 1, e: "✉️", t: "RabbitMQ: জিপিও-র চিঠি বাছাই ঘর",         d: "Exchange, routing, ack — আর Redis বনাম RabbitMQ বনাম Kafka।" },
  { f: "09-os-process-thread.html",   n: "৯",  p: 2, e: "🍳", t: "Process, Thread ও Event Loop",          d: "৮ কোরের সার্ভারে একটাই কোর ব্যস্ত কেন? CPU-bound বনাম I/O-bound।" },
  { f: "10-os-concurrency.html",      n: "১০", p: 2, e: "🛺", t: "Race Condition, Lock ও Deadlock",       d: "স্টক ৫, বিক্রি ৭! আর গুলিস্তানের মোড়ের জ্যাম।" },
  { f: "11-os-memory.html",           n: "১১", p: 2, e: "📚", t: "Memory, Memory Leak ও OOM Killer",      d: "Container হঠাৎ মরে, exit code 137। Virtual memory, swap।" },
  { f: "12-os-io-container.html",     n: "১২", p: 2, e: "🏢", t: "Scheduling, I/O ও Container-এর ভেতর",  d: "Kafka কেন দ্রুত, epoll, fsync, namespaces আর cgroups।" },
  { f: "13-load-balancer.html",       n: "১৩", p: 3, e: "⚖️", t: "Load Balancer: ব্যাংকের টোকেন মেশিন",    d: "Vertical বনাম horizontal scaling, stateless সার্ভার।" },
  { f: "14-caching.html",             n: "১৪", p: 3, e: "🧊", t: "Caching ও CDN: রান্নাঘরের ফ্রিজ",        d: "পুরনো দাম দেখানো, cache stampede, cache-aside।" },
  { f: "15-replication-sharding.html",n: "১৫", p: 3, e: "📒", t: "Replication ও Sharding",               d: "\"অর্ডার দিলাম, দেখাচ্ছে না!\" — replica lag আর shard key।" },
  { f: "16-resilience.html",          n: "১৬", p: 3, e: "🔌", t: "Rate Limit ও Circuit Breaker",          d: "Bot আক্রমণ আর cascading failure — বাসার ফিউজ উপমা।" },
  { f: "17-kubernetes.html",          n: "১৭", p: 3, e: "🧵", t: "Kubernetes: ফ্লোর ম্যানেজার",            d: "রাত ৩টায় হাতে হাতে docker run আর না। Pod, Deployment, HPA।" },
  { f: "18-observability.html",       n: "১৮", p: 3, e: "🩺", t: "Observability: ডাক্তারি পরীক্ষা",         d: "Logs, metrics, traces, golden signals, SLO।" },
  { f: "19-cap.html",                 n: "১৯", p: 3, e: "🧣", t: "CAP Theorem: শেষ জামদানিটা কার?",       d: "নেটওয়ার্ক কাটলে Consistency না Availability?" },
  { f: "20-ml-basics.html",           n: "২০", p: 4, e: "🧪", t: "ML System কেন আলাদা",                  d: "Notebook থেকে প্রোডাকশন, batch বনাম online, training-serving skew।" },
  { f: "21-ml-recommendation.html",   n: "২১", p: 4, e: "🛒", t: "ডিজাইন: Recommendation সিস্টেম",        d: "২০ লাখ প্রোডাক্ট থেকে ৫০ms-এ সেরা ১০টা। Embedding, feature store।" },
  { f: "22-ml-fraud-detection.html",  n: "২২", p: 4, e: "🕵️", t: "ডিজাইন: রিয়েল-টাইম Fraud Detection",    d: "১০০ms-এ সিদ্ধান্ত, ভারসাম্যহীন ডাটা, দেরিতে আসা লেবেল।" },
  { f: "23-mlops.html",               n: "২৩", p: 4, e: "🗺️", t: "MLOps: Drift ও A/B Test",               d: "পুরনো ম্যাপে গাড়ি চালানো। Shadow, canary, retraining।" },
  { f: "24-llm-rag-chatbot.html",     n: "২৪", p: 4, e: "🤖", t: "ডিজাইন: বাংলা সাপোর্ট চ্যাটবট (RAG)",    d: "Hallucination, prompt injection, vector DB, খরচ কমানো।" },
  { f: "25-together.html",            n: "২৫", p: 5, e: "🛍️", t: "সব মিলিয়ে: একটা অর্ডারের যাত্রা",         d: "ফারহানা আপার শাড়ির অর্ডার — পুরো আর্কিটেকচার এক নজরে।" },
  { f: "26-decision.html",            n: "২৬", p: 5, e: "🧭", t: "কখন কী: Decision Guide",                d: "লক্ষণ দেখে টুল বাছাই, আর স্কেল অনুযায়ী রোডম্যাপ।" },
  { f: "27-cases.html",               n: "২৭", p: 5, e: "🎯", t: "Case Study প্রশ্ন ও উত্তর",               d: "১৩টা ইন্টারভিউ-ধাঁচের কেস: ফ্ল্যাশ সেল, সিট বুকিং, ETA, ...।" },
  { f: "28-mistakes.html",            n: "২৮", p: 5, e: "⚠️", t: "সাধারণ ভুলগুলো",                         d: "Distributed monolith, dual write, KEYS *, auto-ack...।" },
  { f: "29-glossary.html",            n: "২৯", p: 5, e: "📚", t: "শব্দকোষ",                                d: "বাংলা-ইংরেজি পরিভাষা আর পরের ধাপে কী পড়বেন।" },
];

const root = document.documentElement;
const here = location.pathname.split("/").pop() || "index.html";
const idx = CHAPTERS.findIndex((c) => c.f === here);
const store = {
  get(k, d) { try { return JSON.parse(localStorage.getItem(k)) ?? d; } catch { return d; } },
  set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch {} },
};
const visited = new Set(store.get("visited", []));
if (idx >= 0) {
  visited.add(CHAPTERS[idx].f);
  store.set("visited", [...visited]);
  store.set("last", CHAPTERS[idx].f);
}

// ---------- থিম ----------
document.getElementById("themeBtn")?.addEventListener("click", () => {
  const next = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
  root.setAttribute("data-theme", next);
  localStorage.setItem("theme", next);
});

// ---------- লেখার আকার ----------
const SIZES = ["sm", "md", "lg", "xl"];
document.getElementById("fontBtn")?.addEventListener("click", () => {
  const cur = root.getAttribute("data-fs") || "md";
  const next = SIZES[(SIZES.indexOf(cur) + 1) % SIZES.length];
  root.setAttribute("data-fs", next);
  localStorage.setItem("fs", next);
});

// ---------- সূচিপত্র (drawer) ----------
const drawer = document.getElementById("drawer");
const scrim = document.getElementById("scrim");
if (drawer) {
  let html = `<div class="drawer-head"><b>সূচিপত্র</b><button class="icon-btn" id="closeDrawer" aria-label="বন্ধ করুন">✕</button></div>
    <ol><li><a class="home-link${here === "index.html" ? " current" : ""}" href="index.html"><span class="n">🏠</span>হোম</a></li></ol>`;
  let part = 0;
  CHAPTERS.forEach((c, i) => {
    if (c.p !== part) {
      if (part) html += "</ol>";
      part = c.p;
      html += `<div class="part">${PARTS[part]}</div><ol>`;
    }
    html += `<li><a href="${c.f}"${i === idx ? ' class="current" aria-current="page"' : ""}>
      <span class="n">${c.n}</span><span>${c.t}</span>${visited.has(c.f) && i !== idx ? '<span class="seen">✓</span>' : ""}</a></li>`;
  });
  drawer.innerHTML = html + "</ol>";

  const open = () => { drawer.classList.add("open"); scrim.classList.add("show"); document.body.classList.add("drawer-open"); };
  const close = () => { drawer.classList.remove("open"); scrim.classList.remove("show"); document.body.classList.remove("drawer-open"); };
  // ল্যাপটপে ☰ = সাইডবার লুকাও/দেখাও; মোবাইলে = drawer খোলো
  const wide = window.matchMedia("(min-width: 1024px)");
  if (localStorage.getItem("sidebar") === "hidden") document.body.classList.add("sidebar-hidden");
  document.getElementById("menuBtn")?.addEventListener("click", () => {
    if (wide.matches) {
      const hidden = document.body.classList.toggle("sidebar-hidden");
      localStorage.setItem("sidebar", hidden ? "hidden" : "shown");
    } else open();
  });
  document.getElementById("closeDrawer")?.addEventListener("click", close);
  scrim?.addEventListener("click", close);
  document.addEventListener("keydown", (e) => { if (e.key === "Escape") close(); });
  window.__openDrawer = () => {
    if (wide.matches) { document.body.classList.remove("sidebar-hidden"); localStorage.setItem("sidebar", "shown"); }
    else open();
  };
  // বর্তমান অধ্যায়টা দেখা যায় এমন জায়গায় স্ক্রল
  const cur = drawer.querySelector("a.current");
  if (cur) drawer.scrollTop = Math.max(0, cur.offsetTop - drawer.clientHeight / 3);
}

// ---------- আগের / পরের অধ্যায় ----------
const prev = idx > 0 ? CHAPTERS[idx - 1] : (idx === 0 ? { f: "index.html", t: "হোম", n: "" } : null);
const next = idx >= 0 && idx < CHAPTERS.length - 1 ? CHAPTERS[idx + 1] : (here === "index.html" ? CHAPTERS[0] : null);

const pager = document.getElementById("pager");
if (pager && idx >= 0) {
  pager.innerHTML =
    (prev ? `<a class="prev" href="${prev.f}"><small>← আগের</small><b>${prev.t}</b></a>` : "") +
    (next ? `<a class="next" href="${next.f}"><small>পরের অধ্যায় →</small><b>${next.t}</b></a>`
          : `<a class="next" href="index.html"><small>শেষ! 🎉</small><b>হোমে ফিরে যান</b></a>`);
}

const bar = document.getElementById("bottombar");
if (bar) {
  const p = prev ? `<a class="prev" href="${prev.f}" aria-label="আগের: ${prev.t}">‹ <span>আগের</span></a>` : `<span class="prev disabled"></span>`;
  const n = next ? `<a class="next" href="${next.f}" aria-label="পরের: ${next.t}"><span>পরের</span> ›</a>` : `<a class="next" href="index.html"><span>হোম</span> ⌂</a>`;
  const label = idx >= 0 ? `☰ ${CHAPTERS[idx].n} / ${CHAPTERS[CHAPTERS.length - 1].n}` : "☰ সূচি";
  bar.innerHTML = p + `<button class="mid" type="button" aria-label="সূচিপত্র খুলুন">${label}</button>` + n;
  bar.querySelector(".mid").addEventListener("click", () => window.__openDrawer && window.__openDrawer());
}

// ---------- ল্যাপটপ: উপরের বারে আগের / পরের ----------
const actions = document.querySelector(".topbar .top-actions");
if (actions && idx >= 0) {
  const tn = document.createElement("nav");
  tn.className = "top-nav";
  tn.setAttribute("aria-label", "অধ্যায় বদলান");
  tn.innerHTML =
    (prev ? `<a href="${prev.f}" title="${prev.t}">‹ আগের</a>` : `<a class="off">‹ আগের</a>`) +
    `<span>অধ্যায় ${CHAPTERS[idx].n} / ${CHAPTERS[CHAPTERS.length - 1].n}</span>` +
    (next ? `<a href="${next.f}" title="${next.t}">পরের ›</a>` : `<a href="index.html">হোম ⌂</a>`);
  actions.before(tn);
}

// ---------- এই অধ্যায়ে: শিরোনামের তালিকা + পড়ার সময় ----------
const sec = document.querySelector("section.chapter");
let headLinks = [];
if (sec) {
  const heads = [...sec.querySelectorAll(":scope > h3")];
  const words = sec.innerText.split(/\s+/).length;
  const mins = Math.max(2, Math.round(words / 170));
  const bn = (x) => String(x).replace(/\d/g, (d) => "০১২৩৪৫৬৭৮৯"[d]);
  const box = document.createElement("details");
  box.className = "onpage";
  if (window.matchMedia("(min-width: 900px)").matches) box.open = true;
  let list = "";
  heads.forEach((h, i) => {
    if (!h.id) h.id = "s" + (i + 1);
    list += `<li><a href="#${h.id}">${h.textContent}</a></li>`;
  });
  box.innerHTML = `<summary>⏱ <b>~${bn(mins)} মিনিট</b>${heads.length ? ` · এই অধ্যায়ে ${bn(heads.length)}টা অংশ` : ""}</summary>` +
    (heads.length ? `<ol>${list}</ol>` : "");
  sec.querySelector("h2")?.after(box);
  headLinks = [...box.querySelectorAll("a")];
  if (!heads.length) box.querySelector("summary").style.cursor = "default";
}

// ---------- উপরে ফেরার বাটন ----------
const toTop = document.createElement("button");
toTop.className = "to-top";
toTop.type = "button";
toTop.setAttribute("aria-label", "উপরে ফিরে যান");
toTop.textContent = "↑";
toTop.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));
document.body.appendChild(toTop);

// ---------- স্ক্রল: অগ্রগতি বার, উপরে-ফেরা বাটন, বর্তমান অংশ হাইলাইট ----------
const progress = document.getElementById("progress");
const onScroll = () => {
  const h = document.documentElement;
  const max = h.scrollHeight - h.clientHeight;
  if (progress) progress.style.width = (max > 0 ? (h.scrollTop / max) * 100 : 0) + "%";
  toTop.classList.toggle("show", h.scrollTop > 900);
  if (headLinks.length) {
    let active = -1;
    headLinks.forEach((a, i) => {
      const t = document.getElementById(a.getAttribute("href").slice(1));
      if (t && t.getBoundingClientRect().top < 140) active = i;
    });
    headLinks.forEach((a, i) => a.classList.toggle("active", i === active));
  }
};
window.addEventListener("scroll", onScroll, { passive: true });
onScroll();

// ---------- হোম পেজ: অধ্যায় কার্ড + পড়া চালিয়ে যান ----------
const cardsRoot = document.getElementById("chapterCards");
if (cardsRoot) {
  const blurbs = {
    1: "একটা মুদি দোকান থেকে শুরু — প্রতিটা টুল আসে একটা নির্দিষ্ট ব্যথা থেকে।",
    2: "System Design-এর অনেক রহস্যের উত্তর OS-এর ভেতরে: thread, lock, memory, I/O, container।",
    3: "অনেক বড় হওয়ার পরের সমস্যা: হঠাৎ ভিড়, ডাটাবেসের সীমা, সার্ভার মরে যাওয়া, বাগ খুঁজে না পাওয়া।",
    4: "মডেল বানানো ১০%, বাকি ৯০% তার চারপাশের সিস্টেম। Recommendation, fraud, LLM চ্যাটবট ডিজাইন।",
    5: "সব জোড়া লাগানো, সিদ্ধান্তের গাইড, আর ইন্টারভিউ-ধাঁচের কেস।",
  };
  let html = "";
  Object.keys(PARTS).forEach((p) => {
    const [label, ...rest] = PARTS[p].split(": ");
    html += `<div class="part-head"><div class="ch-num">${label}</div><h2>${rest.join(": ")}</h2><p>${blurbs[p]}</p></div><div class="cards">`;
    CHAPTERS.filter((c) => c.p == p).forEach((c) => {
      html += `<a class="card${visited.has(c.f) ? " visited" : ""}" href="${c.f}">
        <span class="emoji">${c.e}</span>
        <span class="body"><span class="num">অধ্যায় ${c.n}</span><h3>${c.t}</h3><p>${c.d}</p></span>
        <span class="seen">✓</span></a>`;
    });
    html += "</div>";
  });
  cardsRoot.innerHTML = html;

  const last = store.get("last", null);
  const resume = document.getElementById("resumeBtn");
  const lastCh = CHAPTERS.find((c) => c.f === last);
  if (resume && lastCh) {
    resume.href = lastCh.f;
    resume.querySelector("span").textContent = `চালিয়ে যান: অধ্যায় ${lastCh.n}`;
    resume.classList.add("show");
  }
  const count = document.getElementById("doneCount");
  const bn = (x) => String(x).replace(/\d/g, (d) => "০১২৩৪৫৬৭৮৯"[d]);
  if (count) count.textContent = `${bn([...visited].filter((f) => CHAPTERS.some((c) => c.f === f)).length)} / ${bn(CHAPTERS.length)}`;
}

// ---------- মোবাইলে টেবিল → কার্ড ----------
document.querySelectorAll(".table-wrap").forEach((wrap) => {
  const rows = wrap.querySelectorAll("tr");
  if (!rows.length) return;
  const head = rows[0];
  const labels = [...head.querySelectorAll("th")].map((th) => th.textContent.trim());
  if (!labels.length) return;
  head.classList.add("th-row");
  rows.forEach((tr, i) => {
    if (i === 0) return;
    tr.querySelectorAll("td").forEach((td, j) => td.setAttribute("data-label", labels[j] || ""));
  });
  wrap.classList.add("stack");
});

// ---------- ডায়াগ্রাম: মোবাইলে পাশে সরানোর ইঙ্গিত ----------
document.querySelectorAll("figure.diagram").forEach((fig) => {
  const svg = fig.querySelector(":scope > svg");
  if (!svg) return;
  const wrap = document.createElement("div");
  wrap.className = "diagram-scroll";
  svg.replaceWith(wrap);
  wrap.appendChild(svg);
  const hint = document.createElement("div");
  hint.className = "swipe-hint";
  hint.textContent = "← ডায়াগ্রাম আঙুল দিয়ে পাশে সরান →";
  wrap.after(hint);
});

// ---------- কোড কপি ----------
document.querySelectorAll(".code .copy").forEach((btn) => {
  btn.addEventListener("click", async () => {
    const text = btn.closest(".code").querySelector("pre").innerText;
    try { await navigator.clipboard.writeText(text); btn.textContent = "কপি হয়েছে ✓"; }
    catch { btn.textContent = "কপি হয়নি"; }
    setTimeout(() => (btn.textContent = "কপি"), 1500);
  });
});

// ---------- কিবোর্ড: ← → দিয়ে অধ্যায় বদল ----------
document.addEventListener("keydown", (e) => {
  if (e.target.closest("input, textarea") || e.altKey || e.ctrlKey || e.metaKey) return;
  if (e.key === "ArrowRight" && next && idx >= 0) location.href = next.f;
  if (e.key === "ArrowLeft" && prev && idx >= 0) location.href = prev.f;
});

// ---------- পুরনো এক-পেজ লিংক (index.html#kafka) → নতুন পেজ ----------
(function () {
  const OLD = { intro: 0, monolith: 1, docker: 2, worker: 3, microservice: 4, database: 5, kafka: 6,
    loadbalancer: 13, caching: 14, "scaling-db": 15, resilience: 16, kubernetes: 17, observability: 18,
    cap: 19, together: 25, decision: 26, cases: 27, mistakes: 28, glossary: 29 };
  const h = location.hash.slice(1);
  if (here === "index.html" && h in OLD) location.replace(CHAPTERS[OLD[h]].f);
})();
