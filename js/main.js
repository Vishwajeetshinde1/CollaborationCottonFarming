/* ==========================================================
   CCF - js/main.js   (loaded by EVERY page)
   TO FIND A PART: search (Acode: Ctrl+F) for a heading below.
   1. HELPERS            5. PAGE BANNER
   2. NAVBAR             6. SCROLL REVEAL
   3. FOOTER             7. NAVBAR BEHAVIOUR
   4. HOME PAGE EXTRAS   8. CARD GLOW   9. TIMELINE   10. FARMER LIST BANNER
   ========================================================== */

/* ===== 1. HELPERS ===== */
const $ = id => document.getElementById(id);              // $("hdr") = the element with id="hdr"
const ROOT = document.body.dataset.root || "";            // "" on the home page, "../" inside folders
const COMPANY = CCF_COMPANY;                              // numbers and text from data/company.js
const REDUCED_MOTION = matchMedia("(prefers-reduced-motion:reduce)").matches;
const isHome = !!$("stats");                              // only the home page has id="stats"

// F(1234.5, 1) gives "1,234.5". Also used by tools/tools.js
const F = (n, d = 0) => isFinite(n) ? (+n).toLocaleString("en-IN", { maximumFractionDigits: d }) : "-";

// Shows a logo image. If the file is missing it shows the name as text instead.
const logo = (file, alt) =>
  `<img src="${ROOT}assets/logos/${file}" alt="${alt}" onerror="this.outerHTML='<b>'+this.alt+'</b>'">`;

document.head.insertAdjacentHTML("beforeend",
  '<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Manrope:wght@400;600;800&family=Sora:wght@600;800&display=swap">');
document.head.insertAdjacentHTML("beforeend",
  `<link rel="icon" href="${ROOT}assets/logos/ccf.png">`);


/* ===== 2. NAVBAR (top menu) =====
   To add a menu item: add a line to MENU: [page id, link, text]. The page id is the data-page of that page. */
const MENU = [
  ["home",  "index.html",       "Home"],
  ["trace", "trace/index.html", "Traceability"],
  ["tools", "tools/index.html", "Tools"]
];
const currentPage = document.body.dataset.page;

$("hdr").innerHTML = `
  <header>
    <div class="wrap">
      <a class="brand" href="${ROOT}index.html">${logo("ccf.png", "CCF Collaborative Cotton Farming")}</a>
      <button class="burger" aria-label="Menu" aria-expanded="false"><i></i><i></i></button>
      <nav>
        <i class="pill"></i>
        ${MENU.map(([id, link, text]) =>
          `<a href="${ROOT}${link}"${id === currentPage ? ' class="on"' : ""}>${text}</a>`).join("")}
      </nav>
    </div>
  </header>`;


/* ===== 3. FOOTER (text comes from data/company.js) ===== */
$("ftr").innerHTML = `
  <footer>
    <div class="wrap">
      <div class="grid c3">
        <div><h4>Group Organizations</h4>${COMPANY.groups.map(g => `<div>${g}</div>`).join("")}</div>
        <div><h4>Traceability System</h4>${COMPANY.traceNote}</div>
        <div><h4>${COMPANY.copyright}</h4>${COMPANY.version}</div>
      </div>
      © ${COMPANY.year} ${COMPANY.copyright}
    </div>
  </footer>`;


/* ===== 4. HOME PAGE EXTRAS (runs only on the home page) ===== */
if (isHome) {

  // 4a. Title: the words rise one after another
  const title = $("h1");
  title.innerHTML = title.textContent.split(" ")
    .map((word, i) => `<span style="--w:${i}">${word}</span>`).join(" ");

  // 4b. Key figures (numbers from data/company.js)
  $("stats").innerHTML = COMPANY.stats.map(s =>
    `<div><b data-n="${s.value}" data-s="${s.suffix || ""}">0</b><span>${s.label}</span></div>`).join("");

  // 4c. Partner logos
  $("logos").innerHTML =
    logo("nsl.png", "NSL Textiles Limited") + logo("nuziveedu.png", "Nuziveedu Seeds Ltd.") + logo("ccf.png", "CCF");

  // 4d. Announcements (from data/company.js, or 3 empty slots)
  $("news").innerHTML = COMPANY.news.length
    ? COMPANY.news.map(n => `<div class="card"><h3>${n.title}</h3><p>${n.text}</p><p class="mut">${n.date}</p></div>`).join("")
    : '<div class="slot">Announcements appear here. Add them in data/company.js.</div>'.repeat(3);

  // 4e. Numbers count up when they scroll into view
  const counters = document.querySelectorAll("[data-n]");
  if (REDUCED_MOTION) {
    counters.forEach(el => el.textContent = F(el.dataset.n));
  } else {
    const countUp = new IntersectionObserver(entries => entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      countUp.unobserve(entry.target);
      const el = entry.target, target = +el.dataset.n, start = performance.now();
      const step = now => {
        const p = Math.max(0, Math.min((now - start) / 1800, 1));   // goes 0 to 1 in 1.8 seconds
        el.textContent = F(target * (1 - (1 - p) ** 3));
        if (p < 1) requestAnimationFrame(step);
      };
      requestAnimationFrame(step);
    }));
    counters.forEach(el => countUp.observe(el));

    // 4f. Hero background: cotton dots joined by gold and green thread
    const canvas = $("fx"), ctx = canvas.getContext("2d"), COUNT = 46;
    let width, height;
    const fit = () => { width = canvas.width = canvas.offsetWidth; height = canvas.height = canvas.offsetHeight; };
    fit();
    addEventListener("resize", fit);
    const dots = Array.from({ length: COUNT }, () => ({
      x: Math.random() * width, y: Math.random() * height,
      vx: (Math.random() - .5) * .3, vy: -.1 - Math.random() * .3, r: 1 + Math.random() * 2.2
    }));
    const draw = () => {
      ctx.clearRect(0, 0, width, height);
      dots.forEach((a, i) => {
        a.x += a.vx; a.y += a.vy;
        if (a.y < -5) { a.y = height + 5; a.x = Math.random() * width; }
        if (a.x < 0 || a.x > width) a.vx *= -1;
        ctx.fillStyle = "#ffffffb0";
        ctx.beginPath(); ctx.arc(a.x, a.y, a.r, 0, 7); ctx.fill();
        for (let j = i + 1; j < COUNT; j++) {
          const b = dots[j], dist = Math.hypot(a.x - b.x, a.y - b.y);
          if (dist < 130) {
            const rgb = (i + j) % 2 ? "245,184,61" : "34,197,139";     // gold and green threads
            ctx.strokeStyle = `rgba(${rgb},${.4 * (1 - dist / 130)})`;
            ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y); ctx.stroke();
          }
        }
      });
      requestAnimationFrame(draw);
    };
    draw();
  }
}


/* ===== 5. PAGE BANNER (dark title strip under the menu) =====
   Inner pages: the first <h2> and <p class="lead"> of the first <section> move into the banner.
   Lot pages already have their own <div class="band lot-band"> in the HTML, so they skip this. */
if (!isHome && !document.querySelector(".band")) {
  const section = document.querySelector("main section");
  const heading = section && section.querySelector("h2");
  if (heading) {
    const lead = section.querySelector(".lead");
    const band = document.createElement("div");
    band.className = "band";
    band.innerHTML = '<div class="wrap"></div>';
    band.firstChild.append(heading);
    if (lead) band.firstChild.append(lead);
    $("hdr").after(band);
  }
}


/* ===== 6. SCROLL REVEAL (cards, headings and logos fade in when they appear) ===== */
addEventListener("DOMContentLoaded", () => {
  const reveal = new IntersectionObserver(entries => entries.forEach(entry => {
    if (entry.isIntersecting) { entry.target.classList.add("vis"); reveal.unobserve(entry.target); }
  }), { threshold: .12 });
  document.querySelectorAll(".card,.stats div,.slot,.logos>*,h2").forEach((el, i) => {
    if (el.matches(".farmer-banner h2")) return;     // this title has its own shine animation
    el.classList.add("rv");
    el.style.setProperty("--d", (i % 4) * .1 + "s");   // small delay so items appear one after another
    reveal.observe(el);
  });
});


/* ===== 7. NAVBAR BEHAVIOUR (sliding red highlight, phone menu button, shrink on scroll) ===== */
const header = document.querySelector("header");
const nav = header.querySelector("nav");
const pill = nav.querySelector(".pill");
const links = [...nav.querySelectorAll("a")];
const activeLink = nav.querySelector(".on");
const burger = header.querySelector(".burger");

links.forEach((a, i) => a.style.setProperty("--k", i));          // order for the phone menu animation
const movePill = a => {                                           // slide the red highlight under link a
  links.forEach(x => x.classList.toggle("hot", x === a));
  if (a) pill.style.cssText = `left:${a.offsetLeft}px;width:${a.offsetWidth}px;opacity:1`;
  else pill.style.opacity = 0;
};
links.forEach(a => a.onmouseenter = a.onfocus = () => movePill(a));
nav.onmouseleave = () => movePill(activeLink);
addEventListener("load", () => movePill(activeLink));
addEventListener("resize", () => movePill(activeLink));
movePill(activeLink);

burger.onclick = () => burger.setAttribute("aria-expanded", header.classList.toggle("open"));
addEventListener("scroll", () => header.classList.toggle("sm", scrollY > 40), { passive: true });


/* ===== 8. CARD GLOW (a soft light follows your finger or mouse on cards) ===== */
document.addEventListener("pointermove", e => {
  const card = e.target.closest && e.target.closest(".card");
  if (card) {
    const r = card.getBoundingClientRect();
    card.style.setProperty("--mx", e.clientX - r.left + "px");
    card.style.setProperty("--my", e.clientY - r.top + "px");
  }
});


/* ===== 9. TIMELINE (home page "Follow a bale": the line fills while you scroll) ===== */
const timeline = document.querySelector(".path");
if (timeline) {
  const update = () => {
    const y = innerHeight * .62, r = timeline.getBoundingClientRect();
    timeline.style.setProperty("--p", Math.min(1, Math.max(0, (y - r.top) / r.height)));
    timeline.querySelectorAll("li").forEach(li => li.classList.toggle("lit", li.getBoundingClientRect().top < y));
  };
  addEventListener("scroll", update, { passive: true });
  update();
}


/* ===== 10. FARMER LIST BANNER (lot pages): count badge + light that follows your finger ===== */
const farmerBanner = document.querySelector(".farmer-banner");
if (farmerBanner) {
  const total = document.querySelectorAll(".farmer-card").length;     // counts the farmer cards on the page
  const badge = document.createElement("div");
  badge.className = "count-badge";
  badge.innerHTML = total ? "<b>0</b><span>farmers</span>" : "<b>Soon</b><span>upcoming</span>";
  farmerBanner.append(badge);
  farmerBanner.classList.add("has-count");

  // the number counts up when the badge scrolls into view
  if (total) {
    const number = badge.querySelector("b");
    const countUp = () => {
      const start = performance.now();
      const step = now => {
        const p = Math.max(0, Math.min((now - start) / 1400, 1));
        number.textContent = Math.round(total * (1 - (1 - p) ** 3));
        if (p < 1) requestAnimationFrame(step);
      };
      requestAnimationFrame(step);
    };
    if (REDUCED_MOTION) number.textContent = total;
    else new IntersectionObserver(([entry], observer) => {
      if (entry.isIntersecting) { observer.disconnect(); countUp(); }
    }, { threshold: .6 }).observe(badge);
  }

  // a soft red light follows your finger or mouse over the banner
  farmerBanner.addEventListener("pointermove", e => {
    const r = farmerBanner.getBoundingClientRect();
    farmerBanner.style.setProperty("--bx", e.clientX - r.left + "px");
    farmerBanner.style.setProperty("--by", e.clientY - r.top + "px");
  });
}
