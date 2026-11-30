
// JEZA DIGITAL STUDIO
// Official Website JavaScript

document.addEventListener("DOMContentLoaded", () => {

    const menuToggle = document.getElementById("menu-toggle");
    const navigation = document.getElementById("navigation");
    const navLinks = document.querySelectorAll("nav a");
    const sections = document.querySelectorAll("main section");

    // MOBILE MENU

    function closeMenu() {
        navigation.classList.remove("active");
        menuToggle.textContent = "☰";
        menuToggle.setAttribute("aria-expanded", "false");
        menuToggle.setAttribute("aria-label", "Open navigation");
    }

    menuToggle.addEventListener("click", () => {

        const isOpen = navigation.classList.toggle("active");

        menuToggle.textContent = isOpen ? "✕" : "☰";

        menuToggle.setAttribute("aria-expanded", isOpen);
        menuToggle.setAttribute(
            "aria-label",
            isOpen ? "Close navigation" : "Open navigation"
        );

    });

    navLinks.forEach(link => {
        link.addEventListener("click", closeMenu);
    });

    document.addEventListener("keydown", event => {
        if (event.key === "Escape") {
            closeMenu();
        }
    });

    // ACTIVE NAVIGATION

    function updateNavigation() {

        let current = "home";

        sections.forEach(section => {

            if (window.scrollY >= section.offsetTop - 150) {
                current = section.id;
            }

        });

        navLinks.forEach(link => {

            const active =
                link.getAttribute("href") === "#" + current;

            link.style.color = active ? "#00c8ff" : "";

        });

    }

    // SCROLL ANIMATIONS

    const reducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    ).matches;

    if (!reducedMotion && "IntersectionObserver" in window) {

        const cards = document.querySelectorAll(
            ".service-card, .project-card"
        );

        const observer = new IntersectionObserver(entries => {

            entries.forEach(entry => {

                if (entry.isIntersecting) {

                    entry.target.animate(
                        [
                            {
                                opacity: 0,
                                transform: "translateY(25px)"
                            },
                            {
                                opacity: 1,
                                transform: "translateY(0)"
                            }
                        ],
                        {
                            duration: 650,
                            easing: "ease-out"
                        }
                    );

                    observer.unobserve(entry.target);

                }

            });

        }, { threshold: 0.15 });

        cards.forEach(card => observer.observe(card));

    }

    // BACK TO TOP BUTTON

    const topButton = document.createElement("button");

    topButton.textContent = "↑";
    topButton.setAttribute("aria-label", "Back to top");

    Object.assign(topButton.style, {

        position: "fixed",
        bottom: "25px",
        right: "25px",
        width: "48px",
        height: "48px",
        background: "#00c8ff",
        color: "#080b12",
        border: "none",
        borderRadius: "12px",
        fontSize: "25px",
        cursor: "pointer",
        zIndex: "999",
        display: "none",
        boxShadow: "0 0 20px #00c8ff40"

    });

    document.body.appendChild(topButton);

    topButton.addEventListener("click", () => {

        window.scrollTo({
            top: 0,
            behavior: reducedMotion ? "instant" : "smooth"
        });

    });

    window.addEventListener("scroll", () => {

        topButton.style.display =
            window.scrollY > 400 ? "block" : "none";

        updateNavigation();

    }, { passive: true });

    updateNavigation();

    // AUTOMATIC COPYRIGHT YEAR

    const footer = document.querySelector("footer p:last-child");

    if (footer) {

        footer.textContent =
            "© " + new Date().getFullYear() +
            " Jeza Digital Studio. All Rights Reserved.";

    }

    console.log("JEZA DIGITAL STUDIO — Website Ready!");

});
/* ===== JEZA V2.0 PRICING SYSTEM ===== */

(() => {
    const pricingData = {
        "data-entry": {
            LKR: [750, 2000, 3500],
            USD: [5, 10, 20],
            features: [
                "Up to 100 rows",
                "Up to 300 rows",
                "Up to 500 rows"
            ]
        },

        "excel": {
            LKR: [1000, 2500, 5000],
            USD: [5, 15, 30],
            features: [
                "Basic Spreadsheet",
                "Formulas & Formatting",
                "Dashboard & Analysis"
            ]
        },

        "cleaning": {
            LKR: [750, 2000, 4000],
            USD: [5, 15, 25],
            features: [
                "Up to 100 rows",
                "Up to 300 rows",
                "Up to 500 rows"
            ]
        },

        "research": {
            LKR: [1000, 2500, 4500],
            USD: [5, 15, 25],
            features: [
                "10 Business Records",
                "30 Business Records",
                "50 Business Records"
            ]
        },

        "document": {
            LKR: [750, 2000, 4000],
            USD: [5, 10, 25],
            features: [
                "Up to 5 Pages",
                "Up to 15 Pages",
                "Up to 30 Pages"
            ]
        },

        "website": {
            LKR: [5000, 10000, 20000],
            USD: [25, 50, 100],
            features: [
                "Basic Landing Page",
                "Portfolio Website",
                "Static Business Website"
            ]
        }
    };

    let currency = "LKR";

    const lkrBtn = document.getElementById("lkr-btn");
    const usdBtn = document.getElementById("usd-btn");
    const serviceSelect = document.getElementById("service-select");

    if (!lkrBtn || !usdBtn || !serviceSelect) return;

    function updatePricing() {

        const service = pricingData[serviceSelect.value];

        if (!service) return;

        const packages = ["basic", "standard", "premium"];

        packages.forEach((name, index) => {

            const price = service[currency][index];

            document.getElementById(name + "-price").textContent =
                currency === "LKR"
                ? "Rs. " + price.toLocaleString("en-US")
                : "$" + price.toLocaleString("en-US");

            document.getElementById(name + "-feature").textContent =
                service.features[index];
        });
    }

    lkrBtn.addEventListener("click", () => {
        currency = "LKR";

        lkrBtn.classList.add("active");
        usdBtn.classList.remove("active");

        updatePricing();
    });

    usdBtn.addEventListener("click", () => {
        currency = "USD";

        usdBtn.classList.add("active");
        lkrBtn.classList.remove("active");

        updatePricing();
    });

    serviceSelect.addEventListener("change", updatePricing);

    updatePricing();

})();