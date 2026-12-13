// Mont Cavian — Navbar scroll effect

const navbar = document.querySelector(".navbar");

if (navbar) {
    window.addEventListener("scroll", () => {
        if (window.scrollY > 50) {
            navbar.style.background = "rgba(10, 12, 15, 0.72)";
        } else {
            navbar.style.background = "rgba(12, 14, 18, 0.35)";
        }
    });
}
