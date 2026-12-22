
/* =========================================
   BUILD PUBLIC
   Powered by Mokete Ntukwane
   Main JavaScript
========================================= */


/* 1. AUTOMATIC COPYRIGHT YEAR */

const yearElement = document.getElementById("current-year");

if (yearElement) {
    yearElement.textContent = new Date().getFullYear();
}


/* 2. SMOOTH NAVIGATION */

const navigationLinks = document.querySelectorAll(
    '.main-nav a, .logo, .nav-cta, .hero-actions a'
);

navigationLinks.forEach((link) => {

    link.addEventListener("click", (event) => {

        const targetId = link.getAttribute("href");

        if (targetId && targetId.startsWith("#")) {

            const targetSection = document.querySelector(targetId);

            if (targetSection) {
                event.preventDefault();

                targetSection.scrollIntoView({
                    behavior: "smooth",
                    block: "start"
                });

                history.replaceState(null, "", targetId);
            }

        }

    });

});


/* 3. SCROLL REVEAL ANIMATIONS */

const revealElements = document.querySelectorAll(
    ".content-section, .intro-container, .project-card, .journey-placeholder, .journal-intro, .profile-highlight"
);

revealElements.forEach((element) => {
    element.classList.add("reveal");
});

const revealObserver = new IntersectionObserver(
    (entries, observer) => {

        entries.forEach((entry) => {

            if (entry.isIntersecting) {

                entry.target.classList.add("revealed");

                observer.unobserve(entry.target);

            }

        });

    },
    {
        threshold: 0.12
    }
);

revealElements.forEach((element) => {
    revealObserver.observe(element);
});


/* 4. NAVIGATION SCROLL INDICATOR */

const header = document.querySelector(".site-header");

window.addEventListener("scroll", () => {

    if (window.scrollY > 50) {
        header.classList.add("header-scrolled");
    } else {
        header.classList.remove("header-scrolled");
    }

});


/* 5. CONSOLE MESSAGE */

console.log(
    "%c BUILD PUBLIC ",
    "background: #1746A2; color: white; font-size: 18px; font-weight: bold; padding: 10px;"
);

console.log(
    "Powered by Mokete Ntukwane. Growing in public."
);
