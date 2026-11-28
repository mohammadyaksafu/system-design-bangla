// ================= System Design গল্পে গল্পে — shared script =================
// সূচিপত্র, আগের/পরের বোতাম সব HTML-এই আছে (build.py বানায়), তাই JavaScript বন্ধ থাকলেও কাজ করে।
// এই ফাইল শুধু বাড়তি সুবিধা যোগ করে। পুরনো ব্রাউজারেও চলে এমনভাবে লেখা।
(function () {
  "use strict";

  var root = document.documentElement;
  var body = document.body;
  var here = body.getAttribute("data-page") || "index.html";
  var main = document.querySelector("main.page");
  var toggle = document.getElementById("navToggle");
  var drawer = document.getElementById("drawer");

  function $all(sel, ctx) { return Array.prototype.slice.call((ctx || document).querySelectorAll(sel)); }
  function bn(x) { return String(x).replace(/\d/g, function (d) { return "০১২৩৪৫৬৭৮৯".charAt(+d); }); }
  function load(k, d) { try { var v = localStorage.getItem(k); return v ? JSON.parse(v) : d; } catch (e) { return d; } }
  function save(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) { /* private mode */ } }
  function saveRaw(k, v) { try { localStorage.setItem(k, v); } catch (e) { /* private mode */ } }

  // ---------- পুরনো এক-পেজ লিংক (index.html#kafka) → নতুন পেজ ----------
  var OLD = { intro: "00-intro", monolith: "01-monolith", docker: "02-docker", worker: "03-worker",
    microservice: "04-microservice", database: "05-database", kafka: "06-kafka",
    loadbalancer: "13-load-balancer", caching: "14-caching", "scaling-db": "15-replication-sharding",
    resilience: "16-resilience", kubernetes: "17-kubernetes", observability: "18-observability", cap: "19-cap",
    together: "25-together", decision: "26-decision", cases: "27-cases", mistakes: "28-mistakes", glossary: "29-glossary" };
  var hash = location.hash.slice(1);
  if (here === "index.html" && OLD.hasOwnProperty(hash)) { location.replace(OLD[hash] + ".html"); return; }

  // ---------- পড়ার ইতিহাস ----------
  var visited = load("visited", []);
  if (!Array.isArray(visited)) visited = [];
  if (main && main.hasAttribute("data-chapter")) {
    if (visited.indexOf(here) < 0) visited.push(here);
    save("visited", visited);
    save("last", { f: here, n: main.getAttribute("data-chapter"), t: main.getAttribute("data-title") });
  }
  $all("[data-f]").forEach(function (a) {
    var f = a.getAttribute("data-f");
    if (visited.indexOf(f) < 0 || f === here) return;
    a.classList.add("visited");
    if (a.closest && a.closest(".drawer")) {
      var s = document.createElement("span");
      s.className = "seen";
      s.textContent = "✓";
      a.appendChild(s);
    }
  });

  // ---------- থিম ও লেখার আকার ----------
  var themeBtn = document.getElementById("themeBtn");
  if (themeBtn) themeBtn.addEventListener("click", function () {
    var next = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
    root.setAttribute("data-theme", next);
    saveRaw("theme", next);
  });
  var SIZES = ["sm", "md", "lg", "xl"];
  var fontBtn = document.getElementById("fontBtn");
  if (fontBtn) fontBtn.addEventListener("click", function () {
    var cur = root.getAttribute("data-fs") || "md";
    var next = SIZES[(SIZES.indexOf(cur) + 1) % SIZES.length];
    root.setAttribute("data-fs", next);
    saveRaw("fs", next);
  });

  // ---------- সূচিপত্র (☰) ----------
  if (toggle) {
    var sync = function () { body.classList.toggle("drawer-open", toggle.checked); };
    toggle.addEventListener("change", sync);
    $all('label[for="navToggle"][tabindex]').forEach(function (l) {
      l.addEventListener("keydown", function (e) {
        if (e.key === "Enter" || e.key === " ") { e.preventDefault(); toggle.checked = !toggle.checked; sync(); }
      });
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && toggle.checked) { toggle.checked = false; sync(); }
    });
    if (drawer) drawer.addEventListener("click", function (e) {
      if (e.target.closest && e.target.closest("a")) { toggle.checked = false; sync(); }
    });
    window.addEventListener("pageshow", function () { toggle.checked = false; sync(); });
  }
  if (drawer) {
    var cur = drawer.querySelector("a.current");
    if (cur) drawer.scrollTop = Math.max(0, cur.offsetTop - drawer.clientHeight / 3);
  }

  // ---------- হোম: পড়া চালিয়ে যান ----------
  var last = load("last", null);
  var resume = document.getElementById("resumeBtn");
  if (resume && last && last.f) {
    resume.href = last.f;
    var rs = resume.querySelector("span");
    if (rs) rs.textContent = "চালিয়ে যান: অধ্যায় " + last.n;
    resume.classList.add("show");
  }
  var count = document.getElementById("doneCount");
  if (count) {
    var total = $all("#chapterCards a.card").length;
    var done = $all("#chapterCards a.card.visited").length;
    count.textContent = bn(done) + " / " + bn(total);
  }

  // ---------- এই অধ্যায়ে: শিরোনামের তালিকা + পড়ার সময় ----------
  var sec = document.querySelector("section.chapter");
  var headLinks = [];
  if (sec) {
    var heads = $all("h3", sec).filter(function (h) { return h.parentNode === sec; });
    var words = (sec.textContent || "").split(/\s+/).length;
    var mins = Math.max(2, Math.round(words / 170));
    var box = document.createElement("details");
    box.className = "onpage";
    if (window.matchMedia && window.matchMedia("(min-width: 900px)").matches) box.open = true;
    var list = "";
    heads.forEach(function (h, i) {
      if (!h.id) h.id = "s" + (i + 1);
      list += '<li><a href="#' + h.id + '">' + h.textContent + "</a></li>";
    });
    box.innerHTML = "<summary>⏱ <b>~" + bn(mins) + " মিনিট</b>" +
      (heads.length ? " · এই অধ্যায়ে " + bn(heads.length) + "টা অংশ" : "") + "</summary>" +
      (heads.length ? "<ol>" + list + "</ol>" : "");
    var h2 = sec.querySelector("h2");
    if (h2) h2.parentNode.insertBefore(box, h2.nextSibling);
    headLinks = $all("a", box);
  }

  // ---------- উপরে ফেরার বাটন ----------
  var toTop = document.createElement("button");
  toTop.className = "to-top";
  toTop.type = "button";
  toTop.setAttribute("aria-label", "উপরে ফিরে যান");
  toTop.textContent = "↑";
  toTop.addEventListener("click", function () { window.scrollTo(0, 0); });
  body.appendChild(toTop);

  // ---------- স্ক্রল: অগ্রগতি, উপরে-ফেরা, বর্তমান অংশ ----------
  var progress = document.getElementById("progress");
  var ticking = false;
  function onScroll() {
    ticking = false;
    var h = document.documentElement;
    var top = window.pageYOffset || h.scrollTop;
    var max = h.scrollHeight - h.clientHeight;
    if (progress) progress.style.width = (max > 0 ? (top / max) * 100 : 0) + "%";
    toTop.classList.toggle("show", top > 900);
    if (headLinks.length) {
      var active = -1;
      headLinks.forEach(function (a, i) {
        var t = document.getElementById(a.getAttribute("href").slice(1));
        if (t && t.getBoundingClientRect().top < 140) active = i;
      });
      headLinks.forEach(function (a, i) { a.classList.toggle("active", i === active); });
    }
  }
  window.addEventListener("scroll", function () {
    if (!ticking) { ticking = true; (window.requestAnimationFrame || setTimeout)(onScroll); }
  });
  onScroll();

  // ---------- মোবাইলে টেবিল → কার্ড ----------
  $all(".table-wrap").forEach(function (wrap) {
    var rows = $all("tr", wrap);
    if (!rows.length) return;
    var labels = $all("th", rows[0]).map(function (th) { return th.textContent.trim(); });
    if (!labels.length) return;
    rows[0].classList.add("th-row");
    rows.slice(1).forEach(function (tr) {
      $all("td", tr).forEach(function (td, j) { td.setAttribute("data-label", labels[j] || ""); });
    });
    wrap.classList.add("stack");
  });

  // ---------- ডায়াগ্রাম: মোবাইলে পাশে সরানো ----------
  $all("figure.diagram").forEach(function (fig) {
    var svg = null;
    for (var i = 0; i < fig.children.length; i++) {
      if (fig.children[i].tagName.toLowerCase() === "svg") { svg = fig.children[i]; break; }
    }
    if (!svg) return;
    var wrap = document.createElement("div");
    wrap.className = "diagram-scroll";
    fig.insertBefore(wrap, svg);
    wrap.appendChild(svg);
    var hint = document.createElement("div");
    hint.className = "swipe-hint";
    hint.textContent = "← ডায়াগ্রাম আঙুল দিয়ে পাশে সরান →";
    fig.insertBefore(hint, wrap.nextSibling);
  });

  // ---------- কোড কপি ----------
  $all(".code .copy").forEach(function (btn) {
    btn.addEventListener("click", function () {
      var text = btn.closest(".code").querySelector("pre").innerText;
      var done = function (ok) {
        btn.textContent = ok ? "কপি হয়েছে ✓" : "কপি হয়নি";
        setTimeout(function () { btn.textContent = "কপি"; }, 1500);
      };
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).then(function () { done(true); }, function () { done(false); });
      } else {
        var ta = document.createElement("textarea");
        ta.value = text; body.appendChild(ta); ta.select();
        try { done(document.execCommand("copy")); } catch (e) { done(false); }
        body.removeChild(ta);
      }
    });
  });

  // ---------- কিবোর্ড: ← → দিয়ে অধ্যায় বদল ----------
  document.addEventListener("keydown", function (e) {
    if (e.altKey || e.ctrlKey || e.metaKey || e.shiftKey) return;
    var t = e.target;
    if (t && t.closest && t.closest("input, textarea, pre, .diagram-scroll, .table-wrap")) return;
    var link = null;
    if (e.key === "ArrowRight") link = document.querySelector(".bottombar a.next");
    if (e.key === "ArrowLeft") link = document.querySelector(".bottombar a.prev");
    if (link && link.href) location.href = link.href;
  });
})();
