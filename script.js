// থিম টগল
const root = document.documentElement;
document.getElementById("themeBtn").addEventListener("click", () => {
  const next = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
  root.setAttribute("data-theme", next);
  localStorage.setItem("theme", next);
});

// মোবাইলে সূচিপত্র খোলা/বন্ধ
const toc = document.getElementById("toc");
document.getElementById("tocBtn").addEventListener("click", () => toc.classList.toggle("open"));
toc.addEventListener("click", (e) => { if (e.target.tagName === "A") toc.classList.remove("open"); });

// পড়ার অগ্রগতি বার
const bar = document.getElementById("progress");
window.addEventListener("scroll", () => {
  const h = document.documentElement;
  const pct = (h.scrollTop / (h.scrollHeight - h.clientHeight)) * 100;
  bar.style.width = pct + "%";
}, { passive: true });

// সক্রিয় অধ্যায় হাইলাইট
const links = [...toc.querySelectorAll("a")];
const observer = new IntersectionObserver((entries) => {
  entries.forEach((en) => {
    if (en.isIntersecting) {
      links.forEach((l) => l.classList.toggle("active", l.getAttribute("href") === "#" + en.target.id));
    }
  });
}, { rootMargin: "-30% 0px -60% 0px" });
document.querySelectorAll("section.chapter").forEach((s) => observer.observe(s));

// কোড কপি বাটন
document.querySelectorAll(".code .copy").forEach((btn) => {
  btn.addEventListener("click", async () => {
    const text = btn.closest(".code").querySelector("pre").innerText;
    try {
      await navigator.clipboard.writeText(text);
      btn.textContent = "কপি হয়েছে ✓";
    } catch {
      btn.textContent = "কপি হয়নি";
    }
    setTimeout(() => (btn.textContent = "কপি"), 1500);
  });
});
