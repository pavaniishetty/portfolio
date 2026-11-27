document.addEventListener("DOMContentLoaded", () => {
    const welcomeMessage = document.getElementById("welcome-message");
    const changeMessageButton = document.getElementById("change-message");

    if (welcomeMessage && changeMessageButton) {
        const initialGreeting = welcomeMessage.textContent.trim();
        const greetings = [
            initialGreeting,
            "Welcome to my portfolio! 👋",
            "Thanks for visiting my portfolio! 😊"
        ];

        let currentGreetingIndex = 0;
        let updateTimerId = null;

        changeMessageButton.addEventListener("click", () => {
            currentGreetingIndex = (currentGreetingIndex + 1) % greetings.length;
            welcomeMessage.classList.add("is-updating");

            if (updateTimerId !== null) {
                window.clearTimeout(updateTimerId);
            }

            updateTimerId = window.setTimeout(() => {
                welcomeMessage.textContent = greetings[currentGreetingIndex];
                welcomeMessage.classList.remove("is-updating");
                updateTimerId = null;
            }, 120);
        });
    }

    // Highlight the active navigation link based on the visible section
    const navLinks = document.querySelectorAll("header nav a[href^='#']");
    const sections = document.querySelectorAll("main section[id]");

    if ("IntersectionObserver" in window && navLinks.length > 0 && sections.length > 0) {
        const setActiveLink = (activeId) => {
            navLinks.forEach((link) => {
                const isMatch = link.getAttribute("href") === `#${activeId}`;
                link.classList.toggle("active", isMatch);
                if (isMatch) {
                    link.setAttribute("aria-current", "page");
                } else {
                    link.removeAttribute("aria-current");
                }
            });
        };

        const sectionObserver = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        setActiveLink(entry.target.id);
                    }
                });
            },
            {
                rootMargin: "-35% 0px -55% 0px",
                threshold: 0
            }
        );

        sections.forEach((section) => sectionObserver.observe(section));
    }

    // Subtle progressive-enhancement reveal for cards and section content
    const revealTargets = document.querySelectorAll(
        ".section .about-grid, .section .card"
    );

    if ("IntersectionObserver" in window && revealTargets.length > 0) {
        const revealObserver = new IntersectionObserver(
            (entries, observer) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        entry.target.classList.add("is-visible");
                        observer.unobserve(entry.target);
                    }
                });
            },
            {
                threshold: 0.05
            }
        );

        revealTargets.forEach((target) => {
            target.classList.add("reveal-ready");
            revealObserver.observe(target);
        });
    }
});
