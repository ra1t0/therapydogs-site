const menuBtn = document.getElementById("menuBtn");
const navLinks = document.getElementById("navLinks");

if (menuBtn && navLinks) {
    menuBtn.addEventListener("click", () => {
        const isOpen = navLinks.classList.toggle("open");
        menuBtn.setAttribute("aria-expanded", isOpen ? "true" : "false");
    });

    navLinks.querySelectorAll("a").forEach((link) => {
        link.addEventListener("click", () => {
            navLinks.classList.remove("open");
            menuBtn.setAttribute("aria-expanded", "false");
        });
    });
}

if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                entry.target.classList.add("show");
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.18 });

    document.querySelectorAll(".fade-up").forEach((el) => observer.observe(el));
} else {
    document.querySelectorAll(".fade-up").forEach((el) => el.classList.add("show"));
}

const createFloatingCta = () => {
    if (document.querySelector(".floating-cta")) return;

    const cta = document.createElement("aside");
    cta.className = "floating-cta";
    cta.setAttribute("aria-label", "お問い合わせショートカット");
    cta.innerHTML = `
        <a class="line" href="https://lin.ee/xGqqJiY" target="_blank" rel="noopener noreferrer">LINE相談</a>
        <a class="insta" href="https://www.instagram.com/therapydogs_wanwan/" target="_blank" rel="noopener noreferrer">Instagram</a>
    `;
    document.body.appendChild(cta);
};

createFloatingCta();

const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
if (!prefersReducedMotion) {
    const createPaw = (x, y) => {
        const paw = document.createElement("span");
        paw.className = "paw-pop";
        paw.textContent = "🐾";
        paw.style.left = `${x}px`;
        paw.style.top = `${y}px`;
        paw.style.setProperty("--paw-rotate", `${Math.random() * 50 - 25}deg`);
        paw.style.setProperty("--paw-scale", `${(Math.random() * 0.4 + 0.9).toFixed(2)}`);
        document.body.appendChild(paw);
        paw.addEventListener("animationend", () => paw.remove(), { once: true });
    };

    document.addEventListener("pointerdown", (event) => {
        if (event.pointerType === "mouse" && event.button !== 0) return;
        createPaw(event.clientX, event.clientY);
    }, { passive: true });
}
