/* ItsMihai — home page */
document.addEventListener("DOMContentLoaded", () => {
    shorts();
    renderArts();
    captcha();
    heroParallax();
    ytFacade();
});

// Intro video: thumbnail + play button; loads the privacy-enhanced embed on click
// (Cookiebot otherwise blocks a plain YouTube iframe until cookies are accepted).
function ytFacade() {
    document.querySelectorAll(".yt-facade").forEach(btn => btn.addEventListener("click", () => {
        const f = document.createElement("iframe");
        f.src = `https://www.youtube-nocookie.com/embed/${btn.dataset.yt}?autoplay=1&rel=0`;
        f.title = btn.dataset.title || "YouTube video";
        f.allow = "accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share";
        f.allowFullscreen = true;
        f.referrerPolicy = "strict-origin-when-cross-origin";
        f.setAttribute("data-cookieconsent", "ignore");
        btn.replaceWith(f);
    }, { once: true }));
}

function shorts() {
    // newest Shorts from youtube.com/@ItsMihaii/shorts — thumbnails load straight from YouTube
    const list = [
        { id: "ViLmxuBMxHE", title: "GTA 5 Cops was Insane vs GTA6" },
        { id: "tUj4uouH3gU", title: "Most Expansive Cars in GTA 6" },
        { id: "DK6kEApvURY", title: "Where is Online in GTA 6" },
        { id: "bk3TF20Np6M", title: "The Real Hero of GTA 6" },
        { id: "5hjCo3Q9ic8", title: "GTA 6 When is Coming on PC?" },
        { id: "BOWfiJZSkho", title: "GTA 5 vs GTA 6 train physics comparison" },
        { id: "-wY9RLOzgys", title: "The real cost of playing GTA 6" },
        { id: "7b8Tl1fY2Ao", title: "Why I can't have nice things in GTA 6 🎮😤" },
        { id: "WCDjR8mgUlU", title: "Only ONE country actually banned GTA 6?! 🤯" },
        { id: "MEFw-98RcCI", title: "Console vs PC vs Mobile on GTA 6 release day" },
    ];
    const card = el => `
        <a href="https://www.youtube.com/shorts/${el.id}" target="_blank" rel="noopener" class="short" title="${el.title}">
            <img src="https://i.ytimg.com/vi/${el.id}/oar2.jpg" onerror="this.onerror=null;this.src='https://i.ytimg.com/vi/${el.id}/hqdefault.jpg'" alt="${el.title}" loading="lazy">
            <span class="short__play"><img src="./images/socialLogo/YoutubeShorts.webp" alt=""></span>
            <span class="short__title">${el.title}</span>
        </a>`;
    // rendered twice so the CSS loop is seamless
    document.querySelector(".carousel-track").innerHTML = [...list, ...list].map(card).join("");
}

function renderArts() {
    // files in images/fanArt/ — add a new drawing by dropping it in the folder and listing it here
    const files = ["1.png", "2.png", "3.png", "4.png", "5.webp", "6.webp", "7.webp", "8.webp", "9.png"];
    document.querySelector(".fanart-cont").innerHTML = files.map(f => `
        <a target="_blank" href="./images/fanArt/${f}" class="art reveal in">
            <img src="./images/fanArt/${f}" alt="ItsMihai fan art" loading="lazy">
        </a>`).join("");
}

function captcha() {
    const form = document.getElementById("1c0b0955-69d8-4be5-bf13-74ade9c80042");
    if (!form) return;

    form.addEventListener("submit", async function (e) {
        e.preventDefault();

        const captchaInput = form.querySelector("textarea[name=h-captcha-response]");
        if (!captchaInput || !captchaInput.value.trim()) {
            alert("Please fill out captcha field!");
            return;
        }

        try {
            const response = await fetch("https://api.web3forms.com/submit", { method: "POST", body: new FormData(form) });
            const data = await response.json();
            if (data.success) window.location.href = "./send.html";
            else alert("Error: " + data.message);
        } catch (error) {
            alert("Something went wrong. Please try again.");
        }
    });
}

function heroParallax() {
    const hero = document.querySelector(".hero");
    if (!hero || matchMedia("(prefers-reduced-motion: reduce)").matches || matchMedia("(pointer: coarse)").matches) return;
    hero.addEventListener("mousemove", e => {
        const r = hero.getBoundingClientRect();
        hero.style.setProperty("--px", ((e.clientX - r.left) / r.width - 0.5).toFixed(3));
        hero.style.setProperty("--py", ((e.clientY - r.top) / r.height - 0.5).toFixed(3));
    });
    hero.addEventListener("mouseleave", () => { hero.style.setProperty("--px", 0); hero.style.setProperty("--py", 0); });
}
