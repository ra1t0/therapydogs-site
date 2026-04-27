// ===============================
//  トレーニングページ専用 fade-in
// ===============================

document.addEventListener("DOMContentLoaded", () => {

    const fadeElements = document.querySelectorAll(".fade-up, .fade-in");

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add("show");
            }
        });
    }, {
        threshold: 0.2,
    });

    fadeElements.forEach(el => observer.observe(el));
});
