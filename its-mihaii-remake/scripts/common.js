/* ItsMihai — shared chrome: navbar, mobile menu, theme switch, music toggle, footer, reveal */
(() => {
    const NAV = [
        ["about-me", "About Me"], ["videos", "Videos"], ["socials", "Socials"],
        ["community", "Community"], ["fanart", "Fan Art"], ["contact", "Contact"],
    ];
    const onHome = !/send\.html$/.test(location.pathname);
    const link = id => (onHome ? `#${id}` : `./index.html#${id}`);

    /* Background music: a well-known NoCopyrightSounds release, played through YouTube's embed. */
    const MUSIC = {
        id: "K4DyBUG242c",
        title: "Cartoon, Jéja — On & On (feat. Daniel Levi)",
        credit: "NCS Release · NoCopyrightSounds",
    };

    const icons = {
        sun: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="12" r="4.2"/><path d="M12 2v2.2M12 19.8V22M4.9 4.9l1.6 1.6M17.5 17.5l1.6 1.6M2 12h2.2M19.8 12H22M4.9 19.1l1.6-1.6M17.5 6.5l1.6-1.6"/></svg>',
        moon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20.5 14.2A8.5 8.5 0 0 1 9.8 3.5 8.5 8.5 0 1 0 20.5 14.2Z"/></svg>',
        note: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 18V5l11-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="17" cy="16" r="3"/></svg>',
    };

    document.body.insertAdjacentHTML("afterbegin", `
    <nav class="nav" aria-label="Main">
        <a href="${onHome ? "#top" : "./"}" class="nav__brand logo-all"><img src="./images/ProfilePic.jpg" alt="">ItsMihai</a>
        <div class="nav__links">${NAV.map(([id, t]) => `<a href="${link(id)}" data-sec="${id}">${t}</a>`).join("")}</div>
        <div class="nav__tools">
            <button class="tool music-btn" aria-label="Turn music on" aria-pressed="false" title="Music: off">
                ${icons.note}<span class="eq" aria-hidden="true"><i></i><i></i><i></i></span>
            </button>
            <button class="switch theme-btn" role="switch" aria-checked="false" aria-label="Dark mode" title="Light / dark">
                <span class="switch__knob">${icons.sun}${icons.moon}</span>
            </button>
            <button class="tool menu-btn" aria-label="Menu" aria-expanded="false"><span></span><span></span></button>
        </div>
    </nav>
    <div class="menu menu-container">${NAV.map(([id, t], i) => `<a href="${link(id)}" style="--i:${i}">${t}</a>`).join("")}</div>
    <div class="np" aria-live="polite">
        <button class="np__screen" aria-label="Show player" tabindex="-1"><div id="np-player"></div></button>
        <div class="np__meta"><b>${MUSIC.title}</b><span>${MUSIC.credit}</span></div>
        <button class="np__btn np__min" aria-label="Minimize player" title="Minimize">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M6 12h12"/></svg>
        </button>
        <button class="np__btn np__close" aria-label="Stop music" title="Stop">✕</button>
    </div>`);

    document.body.insertAdjacentHTML("beforeend", `
    <footer class="footer">
        <div class="wrap">
            <div class="footer__top">
                <div class="footer__brand"><img src="./images/ProfilePic.jpg" alt="">ItsMihai</div>
                <div><b>Program</b><p>Monday - Friday: 8<sup>00</sup> - 18<sup>00</sup></p><p>Saturday - Sunday: 8<sup>00</sup> - 14<sup>00</sup></p></div>
                <div><b>Contact</b><p>Email: <a href="mailto:itsmihai.contact@gmail.com">itsmihai.contact@gmail.com</a></p></div>
            </div>
            <div class="footer__big" aria-hidden="true">ItsMihai</div>
            <div class="footer__bottom">
                <p>©${new Date().getFullYear()} Official ItsMihai Website. All copyrights reserved.</p>
                <p>Website made by: <a href="https://mihaii.com/" target="_blank" rel="noopener">devMihai</a></p>
            </div>
        </div>
    </footer>`);

    /* ---------- nav: scrolled state + active section ---------- */
    const nav = document.querySelector(".nav");
    const onScroll = () => nav.classList.toggle("nav--scrolled", scrollY > 20);
    addEventListener("scroll", onScroll, { passive: true }); onScroll();

    const secLinks = document.querySelectorAll(".nav__links a");
    if (onHome && "IntersectionObserver" in window) {
        const so = new IntersectionObserver(es => es.forEach(e => {
            if (e.isIntersecting) secLinks.forEach(a => a.classList.toggle("active", a.dataset.sec === e.target.id));
        }), { rootMargin: "-45% 0px -50% 0px" });
        NAV.forEach(([id]) => { const s = document.getElementById(id); if (s) so.observe(s); });
    }

    /* ---------- mobile menu ---------- */
    const menuBtn = document.querySelector(".menu-btn"), menu = document.querySelector(".menu");
    const setMenu = open => { document.body.classList.toggle("menu-open", open); menuBtn.setAttribute("aria-expanded", open); };
    menuBtn.addEventListener("click", e => { e.stopPropagation(); setMenu(!document.body.classList.contains("menu-open")); });
    menu.addEventListener("click", e => { if (e.target.closest("a")) setMenu(false); });
    document.addEventListener("click", e => { if (!e.target.closest(".menu") && !e.target.closest(".menu-btn")) setMenu(false); });

    /* ---------- theme switch (dark by default) ---------- */
    const root = document.documentElement, themeBtn = document.querySelector(".theme-btn");
    const applyTheme = t => {
        root.dataset.theme = t;
        themeBtn.setAttribute("aria-checked", t === "dark");
        try { localStorage.setItem("theme", t); } catch (e) {}
        dispatchEvent(new CustomEvent("themechange", { detail: t }));
    };
    applyTheme(root.dataset.theme === "light" ? "light" : "dark");
    themeBtn.addEventListener("click", () => {
        root.classList.add("theme-anim");
        applyTheme(root.dataset.theme === "dark" ? "light" : "dark");
        setTimeout(() => root.classList.remove("theme-anim"), 500);
    });

    /* ---------- music (off until the visitor turns it on) ---------- */
    const musicBtn = document.querySelector(".music-btn"), np = document.querySelector(".np");
    let player = null, apiLoading = null, playing = false;
    const loadApi = () => apiLoading || (apiLoading = new Promise(res => {
        if (window.YT && YT.Player) return res();
        const prev = window.onYouTubeIframeAPIReady;
        window.onYouTubeIframeAPIReady = () => { prev && prev(); res(); };
        const s = document.createElement("script");
        s.src = "https://www.youtube.com/iframe_api";
        document.head.appendChild(s);
    }));
    const setMusicUI = on => {
        playing = on;
        musicBtn.classList.toggle("on", on);
        musicBtn.setAttribute("aria-pressed", on);
        musicBtn.setAttribute("aria-label", on ? "Turn music off" : "Turn music on");
        musicBtn.title = on ? "Music: on" : "Music: off";
        np.classList.toggle("show", on);
    };
    const startMusic = async () => {
        setMusicUI(true);
        await loadApi();
        if (!player) {
            player = new YT.Player("np-player", {
                width: 200, height: 113, videoId: MUSIC.id,
                playerVars: { autoplay: 1, controls: 0, loop: 1, playlist: MUSIC.id, modestbranding: 1, rel: 0, playsinline: 1 },
                events: {
                    onReady: e => { np.player = e.target; e.target.setVolume(35); if (playing) e.target.playVideo(); },
                    onStateChange: e => { if (e.data === YT.PlayerState.ENDED) e.target.playVideo(); },
                },
            });
        } else player.playVideo();
    };
    const stopMusic = () => { setMusicUI(false); if (player && player.pauseVideo) player.pauseVideo(); };
    musicBtn.addEventListener("click", () => (playing ? stopMusic() : startMusic()));
    np.querySelector(".np__close").addEventListener("click", stopMusic);
    // minimize: the player shrinks to a small bubble but keeps playing
    const setMin = on => {
        np.classList.toggle("min", on);
        np.querySelector(".np__screen").tabIndex = on ? 0 : -1;
        try { sessionStorage.setItem("np-min", on ? "1" : ""); } catch (e) {}
    };
    np.querySelector(".np__min").addEventListener("click", () => setMin(true));
    np.querySelector(".np__screen").addEventListener("click", () => { if (np.classList.contains("min")) setMin(false); });
    try { if (sessionStorage.getItem("np-min")) setMin(true); } catch (e) {}

    /* ---------- reveal on scroll ---------- */
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const reveals = document.querySelectorAll(".reveal");
    if (reduce || !("IntersectionObserver" in window)) reveals.forEach(el => el.classList.add("in"));
    else {
        const ro = new IntersectionObserver(es => es.forEach(e => {
            if (e.isIntersecting) { e.target.classList.add("in"); ro.unobserve(e.target); }
        }), { threshold: 0.12, rootMargin: "0px 0px -40px 0px" });
        reveals.forEach(el => ro.observe(el));
    }
})();
