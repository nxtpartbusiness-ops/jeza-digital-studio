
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