/* PROFINEX — interactions */
(() => {
  const EMAIL = "contact.profinex@gmail.com";
  /* Contact form delivery via FormSubmit. The first submission sends an activation
     email to EMAIL; after activating, you can replace EMAIL below with the random
     alias FormSubmit gives you so the address isn't visible in the source. */
  const FORM_ENDPOINT = `https://formsubmit.co/ajax/${EMAIL}`;
  const page = document.body.dataset.page || "index";
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;

  const NAV = [
    { t: "Contabilitate", h: "contabilitate.html", sub: [["Contabilitate completă", "completa"], ["Salarizare", "salarizare"], ["Analiză financiară", "analiza"]] },
    { t: "Audit", h: "audit.html", sub: [["Audit financiar", "audit-financiar"], ["Audit statutar", "audit-statutar"]] },
    { t: "Evaluări imobiliare", h: "evaluare.html", sub: [["Evaluare", "evaluare"], ["Acte necesare", "acte"]] },
  ];
  const chev = '<svg viewBox="0 0 10 6" fill="none" stroke="currentColor" stroke-width="1.4"><path d="M1 1l4 4 4-4"/></svg>';

  /* ---------- shared chrome ---------- */
  const header = `
  <header class="header" id="header">
    <a href="index.html" class="brand" data-link><span class="brand__mark"></span>Profinex</a>
    <nav class="nav" aria-label="Principal">
      <div class="nav__item"><a class="nav__link" href="index.html" data-link>Acasă</a></div>
      ${NAV.map(n => `
      <div class="nav__item">
        <a class="nav__link" href="${n.h}" data-link>${n.t} ${chev}</a>
        <div class="nav__drop">${n.sub.map(s => `<a href="${n.h}#${s[1]}" data-link>${s[0]}</a>`).join("")}</div>
      </div>`).join("")}
      <div class="nav__item"><a class="nav__link nav__cta" href="#contact">Contact</a></div>
    </nav>
    <button class="burger" aria-label="Meniu"><span></span><span></span></button>
  </header>
  <div class="mmenu-backdrop"></div>
  <aside class="mmenu" aria-label="Meniu mobil">
    <div class="mmenu__head">
      <a href="index.html" class="brand" data-link><span class="brand__mark"></span>Profinex</a>
      <button class="mmenu__close" aria-label="Închide meniul"></button>
    </div>
    <div class="mmenu__nav">
      <div class="mmenu__group"><a class="mmenu__title" href="index.html" data-link>Acasă</a></div>
      ${NAV.map(n => `
      <div class="mmenu__group">
        <a class="mmenu__title" href="${n.h}" data-link>${n.t}</a>
        <div class="mmenu__sub">${n.sub.map(s => `<a href="${n.h}#${s[1]}" data-link>${s[0]}</a>`).join("")}</div>
      </div>`).join("")}
      <div class="mmenu__group"><a class="mmenu__title" href="#contact">Contact</a></div>
    </div>
    <div class="mmenu__foot">${EMAIL}</div>
  </aside>`;

  const footer = `
  <section class="cta" id="contact">
    <div class="ring"></div><div class="ring ring--2"></div>
    <p class="eyebrow reveal">Hai să vorbim</p><br><br>
    <h2 class="cta__big reveal">Contactează-ne<span class="serif">.</span></h2>
    <div class="contact">
      <form class="cform reveal" novalidate>
        <input type="text" name="_honey" tabindex="-1" autocomplete="off" aria-hidden="true" style="position:absolute;left:-9999px">
        <div class="cform__row">
          <label class="field"><input name="nume" type="text" placeholder=" " required autocomplete="name"><span>Nume *</span></label>
          <label class="field"><input name="email" type="email" placeholder=" " required autocomplete="email"><span>Email *</span></label>
        </div>
        <label class="field"><input name="telefon" type="tel" placeholder=" " autocomplete="tel"><span>Telefon (opțional)</span></label>
        <fieldset class="cform__chips">
          <legend>Te interesează</legend>
          ${["Contabilitate", "Audit", "Evaluări imobiliare", "Altceva"].map((s, i) =>
            `<label class="chip"><input type="radio" name="serviciu" value="${s}"${i === 0 ? " checked" : ""}><span>${s}</span></label>`).join("")}
        </fieldset>
        <label class="field field--area"><textarea name="mesaj" rows="5" placeholder=" " required></textarea><span>Mesajul tău *</span></label>
        <div class="cform__foot">
          <button type="submit" class="btn btn--solid">Trimite mesajul
            <svg class="btn__arrow" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M5 12h14M13 6l6 6-6 6"/></svg></button>
          <p class="cform__status" role="status" aria-live="polite"></p>
        </div>
      </form>
      <aside class="contact__alt reveal" data-d="1">
        <span class="eyebrow">Preferi email?</span>
        <p>Dacă nu vrei să completezi formularul, ne poți scrie direct pe email. Răspundem de obicei în aceeași zi lucrătoare.</p>
        <a href="mailto:${EMAIL}" class="cta__mail">${EMAIL}</a>
      </aside>
    </div>
  </section>
  <footer class="footer">
    <div class="wrap">
      <div class="footer__grid">
        <div>
          <a href="index.html" class="brand" data-link><span class="brand__mark"></span>Profinex</a>
          <p class="muted" style="max-width:340px;margin-top:16px">Contabilitate, audit și evaluări imobiliare — peste 20 de ani de experiență, într-un singur loc.</p>
        </div>
        ${NAV.map(n => `
        <div><h4>${n.t}</h4><ul>${n.sub.map(s => `<li><a href="${n.h}#${s[1]}" data-link>${s[0]}</a></li>`).join("")}</ul></div>`).join("")}
      </div>
      <div class="footer__word" aria-hidden="true">PROFINEX</div>
      <div class="footer__bar">
        <span>&copy; ${new Date().getFullYear()} Profinex. Toate drepturile rezervate.</span>
        <a href="#top" class="to-top" data-hover>Înapoi sus ↑</a>
      </div>
    </div>
  </footer>`;

  document.body.insertAdjacentHTML("afterbegin", header);
  document.body.insertAdjacentHTML("beforeend", footer);
  document.body.insertAdjacentHTML("beforeend", '<div class="grain"></div><div class="cursor"></div><div class="cursor-dot"></div><div class="curtain"></div>');
  document.body.id = "top";

  /* ---------- loader ---------- */
  const loader = document.querySelector(".loader");
  const curtain = document.querySelector(".curtain");
  const start = () => document.documentElement.classList.add("ready");

  if (loader) {
    document.body.classList.add("is-loading");
    const word = loader.querySelector(".loader__word");
    word.innerHTML = [..."PROFINEX"].map((c, i) => `<span style="animation-delay:${i * 0.06}s">${c}</span>`).join("");
    const count = loader.querySelector(".loader__count");
    const bar = loader.querySelector(".loader__bar i");
    const dur = reduce ? 200 : 2200;
    const t0 = performance.now();
    const tick = now => {
      const p = Math.min(1, (now - t0) / dur);
      const e = 1 - Math.pow(1 - p, 3);
      count.textContent = String(Math.round(e * 100)).padStart(3, "0");
      bar.style.transform = `scaleX(${e})`;
      if (p < 1) requestAnimationFrame(tick);
      else setTimeout(() => {
        loader.classList.add("done");
        document.body.classList.remove("is-loading");
        setTimeout(start, 350);
        setTimeout(() => loader.remove(), 1300);
      }, 250);
    };
    requestAnimationFrame(tick);
  } else {
    curtain.classList.add("out");
    setTimeout(start, 300);
    setTimeout(() => curtain.classList.remove("out"), 1000);
  }

  /* page transitions */
  document.addEventListener("click", e => {
    const a = e.target.closest("a[data-link]");
    if (!a || e.metaKey || e.ctrlKey || e.shiftKey) return;
    const url = new URL(a.href, location.href);
    const samePage = url.pathname === location.pathname;
    document.body.classList.remove("menu-open");
    if (samePage) return; // let anchor scroll
    e.preventDefault();
    curtain.classList.remove("out");
    curtain.classList.add("in");
    setTimeout(() => (location.href = a.href), 550);
  });
  window.addEventListener("pageshow", e => { if (e.persisted) curtain.classList.remove("in"); });

  /* ---------- header ---------- */
  const hdr = document.getElementById("header");
  let lastY = 0;
  addEventListener("scroll", () => {
    const y = scrollY;
    hdr.classList.toggle("scrolled", y > 40);
    hdr.classList.toggle("hide", y > lastY && y > 400 && !document.body.classList.contains("menu-open"));
    lastY = y;
  }, { passive: true });

  const closeMenu = () => document.body.classList.remove("menu-open");
  document.querySelector(".burger").addEventListener("click", () => document.body.classList.toggle("menu-open"));
  document.querySelector(".mmenu__close").addEventListener("click", closeMenu);
  document.querySelector(".mmenu-backdrop").addEventListener("click", closeMenu);
  addEventListener("keydown", e => { if (e.key === "Escape") closeMenu(); });
  matchMedia("(min-width: 961px)").addEventListener("change", e => { if (e.matches) closeMenu(); });
  document.querySelectorAll('.mmenu a[href^="#"], .nav a[href^="#"]').forEach(a => a.addEventListener("click", () => document.body.classList.remove("menu-open")));

  /* ---------- cursor (no hover state) ---------- */
  const cur = document.querySelector(".cursor"), dot = document.querySelector(".cursor-dot");
  let mx = innerWidth / 2, my = innerHeight / 2, cx = mx, cy = my;
  addEventListener("mousemove", e => { mx = e.clientX; my = e.clientY; dot.style.transform = `translate(${mx}px,${my}px)`; });
  (function loop() {
    cx += (mx - cx) * 0.16; cy += (my - cy) * 0.16;
    cur.style.transform = `translate(${cx}px,${cy}px)`;
    requestAnimationFrame(loop);
  })();

  /* ---------- contact form ---------- */
  const form = document.querySelector(".cform");
  if (form) {
    const status = form.querySelector(".cform__status");
    form.addEventListener("submit", e => {
      e.preventDefault();
      const bad = [...form.querySelectorAll("[required]")].filter(f => !f.checkValidity());
      form.querySelectorAll(".field").forEach(f => f.classList.remove("err"));
      bad.forEach(f => f.closest(".field").classList.add("err"));
      if (bad.length) { status.textContent = "Completează câmpurile marcate cu *."; bad[0].focus(); return; }
      const d = Object.fromEntries(new FormData(form));
      if (d._honey) return; // bot
      const subject = `Mesaj de pe site — ${d.serviciu}`;
      const btn = form.querySelector("button[type=submit]");
      btn.disabled = true; form.classList.remove("sent"); form.classList.add("sending");
      status.textContent = "Se trimite…";
      fetch(FORM_ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          Nume: d.nume, Email: d.email, Telefon: d.telefon || "—", Serviciu: d.serviciu, Mesaj: d.mesaj,
          _subject: subject, _replyto: d.email, _template: "table",
        }),
      })
        .then(r => r.json().then(j => { if (!r.ok || String(j.success) !== "true") throw new Error(j.message || r.status); }))
        .then(() => {
          form.reset();
          form.classList.add("sent");
          status.textContent = "Mulțumim! Mesajul a fost trimis — revenim în cel mai scurt timp.";
        })
        .catch(() => {
          const body = `${d.mesaj}\n\n—\nNume: ${d.nume}\nEmail: ${d.email}${d.telefon ? `\nTelefon: ${d.telefon}` : ""}\nServiciu: ${d.serviciu}`;
          status.innerHTML = `Nu am putut trimite mesajul. <a href="mailto:${EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}">Trimite-l pe email</a>.`;
        })
        .finally(() => { btn.disabled = false; form.classList.remove("sending"); });
    });
  }

  /* magnetic */
  document.querySelectorAll(".magnetic, .btn").forEach(el => {
    el.addEventListener("mousemove", e => {
      const r = el.getBoundingClientRect();
      const x = e.clientX - r.left - r.width / 2, y = e.clientY - r.top - r.height / 2;
      el.style.transform = `translate(${x * 0.25}px, ${y * 0.35}px)`;
    });
    el.addEventListener("mouseleave", () => { el.style.transition = "transform .6s cubic-bezier(.16,1,.3,1)"; el.style.transform = ""; setTimeout(() => (el.style.transition = ""), 600); });
  });

  /* ---------- reveal on scroll ---------- */
  const io = new IntersectionObserver(entries => {
    entries.forEach(en => { if (en.isIntersecting) { en.target.classList.add("in"); io.unobserve(en.target); } });
  }, { threshold: 0.15, rootMargin: "0px 0px -40px 0px" });
  document.querySelectorAll(".reveal, .step").forEach(el => io.observe(el));

  /* counters */
  const cio = new IntersectionObserver(entries => {
    entries.forEach(en => {
      if (!en.isIntersecting) return;
      const el = en.target, end = +el.dataset.count, suf = el.dataset.suffix || "";
      const t0 = performance.now(), d = 1600;
      const step = now => {
        const p = Math.min(1, (now - t0) / d), e = 1 - Math.pow(1 - p, 4);
        el.textContent = Math.round(end * e) + suf;
        if (p < 1) requestAnimationFrame(step);
      };
      requestAnimationFrame(step);
      cio.unobserve(el);
    });
  }, { threshold: 0.6 });
  document.querySelectorAll("[data-count]").forEach(el => cio.observe(el));

  /* manifesto word-by-word scroll highlight */
  const man = document.querySelector(".manifesto");
  if (man) {
    man.innerHTML = man.textContent.trim().split(/\s+/).map(w => `<span class="w">${w}</span>`).join(" ");
    const words = man.querySelectorAll(".w");
    const upd = () => {
      const r = man.getBoundingClientRect();
      const p = Math.min(1, Math.max(0, (innerHeight * 0.85 - r.top) / (r.height + innerHeight * 0.35)));
      const n = Math.floor(p * words.length);
      words.forEach((w, i) => w.classList.toggle("on", i < n));
    };
    addEventListener("scroll", upd, { passive: true }); upd();
  }

  /* card spotlight + tilt */
  document.querySelectorAll(".card__ic svg *").forEach(el => el.setAttribute("pathLength", "1"));
  document.querySelectorAll(".card").forEach(c => {
    c.addEventListener("mousemove", e => {
      const r = c.getBoundingClientRect(), x = e.clientX - r.left, y = e.clientY - r.top;
      c.style.setProperty("--mx", x + "px"); c.style.setProperty("--my", y + "px");
      c.style.transform = `perspective(900px) rotateX(${(y / r.height - .5) * -6}deg) rotateY(${(x / r.width - .5) * 6}deg)`;
    });
    c.addEventListener("mouseleave", () => (c.style.transform = ""));
  });

  /* active toc on inner pages */
  const toc = document.querySelectorAll(".toc a");
  if (toc.length) {
    const tio = new IntersectionObserver(entries => {
      entries.forEach(en => {
        if (en.isIntersecting) toc.forEach(a => a.classList.toggle("active", a.getAttribute("href") === "#" + en.target.id));
      });
    }, { rootMargin: "-45% 0px -50% 0px" });
    document.querySelectorAll(".article").forEach(a => tio.observe(a));
  }

  /* ---------- hero dot field ---------- */
  const cv = document.getElementById("field");
  if (cv) {
    const ctx = cv.getContext("2d");
    let W, H, dpr, pts = [];
    const GAP = 34;
    const mouse = { x: -9999, y: -9999 };
    const resize = () => {
      dpr = Math.min(2, devicePixelRatio || 1);
      W = cv.clientWidth; H = cv.clientHeight;
      cv.width = W * dpr; cv.height = H * dpr; ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      pts = [];
      for (let y = GAP / 2; y < H; y += GAP) for (let x = GAP / 2; x < W; x += GAP) pts.push({ ox: x, oy: y, x, y });
    };
    resize(); addEventListener("resize", resize);
    cv.parentElement.addEventListener("mousemove", e => { const r = cv.getBoundingClientRect(); mouse.x = e.clientX - r.left; mouse.y = e.clientY - r.top; });
    cv.parentElement.addEventListener("mouseleave", () => { mouse.x = mouse.y = -9999; });
    let t = 0;
    const draw = () => {
      t += 0.012;
      ctx.clearRect(0, 0, W, H);
      for (const p of pts) {
        const wave = Math.sin(p.ox * 0.008 + t) * Math.cos(p.oy * 0.01 + t * 0.8);
        const dx = p.ox - mouse.x, dy = p.oy - mouse.y, d = Math.hypot(dx, dy), R = 180;
        let fx = 0, fy = 0, glow = 0;
        if (d < R) { const f = (1 - d / R); fx = (dx / d) * f * 38; fy = (dy / d) * f * 38; glow = f; }
        p.x += (p.ox + fx - p.x) * 0.12; p.y += (p.oy + fy + wave * 6 - p.y) * 0.12;
        const a = 0.12 + (wave + 1) * 0.08 + glow * 0.7;
        ctx.fillStyle = `rgba(244,244,241,${a})`;
        const s = 1.1 + glow * 2.2;
        ctx.fillRect(p.x - s / 2, p.y - s / 2, s, s);
      }
      if (!reduce) requestAnimationFrame(draw);
    };
    draw();
  }
})();
