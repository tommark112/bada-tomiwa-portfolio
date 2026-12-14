
/* =========================================================
   TOMMY — PERSONAL PORTFOLIO
   Main JavaScript
   ========================================================= */


/* 01. SELECT PAGE ELEMENTS
   --------------------------------------------------------- */

const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");
const siteHeader = document.getElementById("siteHeader");
const pageProgress = document.getElementById("pageProgress");


/* 02. MOBILE NAVIGATION
   --------------------------------------------------------- */

function openMenu() {
    navLinks.classList.add("open");
    menuToggle.classList.add("active");

    menuToggle.setAttribute("aria-expanded", "true");
    menuToggle.setAttribute("aria-label", "Close navigation");

    document.body.classList.add("menu-open");
}


function closeMenu() {
    navLinks.classList.remove("open");
    menuToggle.classList.remove("active");

    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.setAttribute("aria-label", "Open navigation");

    document.body.classList.remove("menu-open");
}


menuToggle.addEventListener("click", () => {
    const menuIsOpen = navLinks.classList.contains("open");

    if (menuIsOpen) {
        closeMenu();
    } else {
        openMenu();
    }
});


/* Close the menu after selecting a navigation link. */

navLinks.querySelectorAll("a").forEach((link) => {

    link.addEventListener("click", () => {
        closeMenu();
    });

});


/* Close the menu with the Escape key. */

document.addEventListener("keydown", (event) => {

    if (event.key === "Escape") {
        closeMenu();
    }

});


/* Close the menu when the screen becomes desktop-sized. */

window.addEventListener("resize", () => {

    if (window.innerWidth > 760) {
        closeMenu();
    }

});


/* 03. CURRENT YEAR
   --------------------------------------------------------- */

const currentYear = document.getElementById("currentYear");

currentYear.textContent = new Date().getFullYear();


/* 04. HEADER SCROLL EFFECT
   --------------------------------------------------------- */

function updateHeader() {

    if (window.scrollY > 30) {
        siteHeader.classList.add("scrolled");
    } else {
        siteHeader.classList.remove("scrolled");
    }

}


/* 05. SCROLL PROGRESS INDICATOR
   --------------------------------------------------------- */

function updatePageProgress() {

    const scrollTop = window.scrollY;

    const pageHeight =
        document.documentElement.scrollHeight - window.innerHeight;

    if (pageHeight <= 0) {
        pageProgress.style.width = "0%";
        return;
    }

    const progress = (scrollTop / pageHeight) * 100;

    pageProgress.style.width = `${progress}%`;

}


/* 06. SCROLL REVEAL
   --------------------------------------------------------- */

const revealElements = document.querySelectorAll("[data-reveal]");

if ("IntersectionObserver" in window) {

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
            threshold: 0.12,
            rootMargin: "0px 0px -30px 0px"
        }
    );


    revealElements.forEach((element) => {

        revealObserver.observe(element);

    });

} else {

    revealElements.forEach((element) => {

        element.classList.add("is-visible");

    });

}


/* 07. ACTIVE NAVIGATION LINK
   --------------------------------------------------------- */

const pageSections = document.querySelectorAll("main section[id]");

const navigationLinks = document.querySelectorAll(
    '.nav-links a[href^="#"]'
);


if ("IntersectionObserver" in window) {

    const sectionObserver = new IntersectionObserver(
        (entries) => {

            entries.forEach((entry) => {

                if (entry.isIntersecting) {

                    const activeId = entry.target.id;

                    navigationLinks.forEach((link) => {

                        const linkTarget = link.getAttribute("href");

                        link.classList.toggle(
                            "active",
                            linkTarget === `#${activeId}`
                        );

                    });

                }

            });

        },
        {
            rootMargin: "-35% 0px -55% 0px"
        }
    );


    pageSections.forEach((section) => {

        sectionObserver.observe(section);

    });

}


/* 08. SCROLL EVENTS
   --------------------------------------------------------- */

let scrollTicking = false;

window.addEventListener(
    "scroll",
    () => {

        if (!scrollTicking) {

            window.requestAnimationFrame(() => {

                updateHeader();
                updatePageProgress();

                scrollTicking = false;

            });

            scrollTicking = true;

        }

    },
    { passive: true }
);


/* 09. INITIAL PAGE STATE
   --------------------------------------------------------- */

updateHeader();
updatePageProgress();
