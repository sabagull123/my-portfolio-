
// ========================================
// 1. MOBILE NAVIGATION
// ========================================

const menuBtn = document.getElementById("menu-btn");
const mobileMenu = document.getElementById("mobile-menu");

if (menuBtn && mobileMenu) {

    menuBtn.addEventListener("click", () => {

        const isExpanded =
            menuBtn.getAttribute("aria-expanded") === "true";

        mobileMenu.classList.toggle("hidden");

        menuBtn.setAttribute(
            "aria-expanded",
            String(!isExpanded)
        );

        menuBtn.setAttribute(
            "aria-label",
            isExpanded
                ? "Open navigation menu"
                : "Close navigation menu"
        );

        menuBtn.textContent = isExpanded ? "☰" : "✕";
    });

    // Close menu when a navigation link is clicked

    const mobileLinks = mobileMenu.querySelectorAll("a");

    mobileLinks.forEach(link => {

        link.addEventListener("click", () => {

            mobileMenu.classList.add("hidden");

            menuBtn.textContent = "☰";

            menuBtn.setAttribute(
                "aria-expanded",
                "false"
            );

            menuBtn.setAttribute(
                "aria-label",
                "Open navigation menu"
            );

        });

    });

    // Close mobile menu with Escape key

    document.addEventListener("keydown", (event) => {

        if (event.key === "Escape") {

            mobileMenu.classList.add("hidden");

            menuBtn.textContent = "☰";

            menuBtn.setAttribute("aria-expanded", "false");

            menuBtn.setAttribute(
                "aria-label",
                "Open navigation menu"
            );

            menuBtn.focus();
        }

    });
}


// ========================================
// 2. SCROLL REVEAL ANIMATION
// ========================================

const revealElements = document.querySelectorAll(".reveal");

const prefersReducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
).matches;

if ("IntersectionObserver" in window && !prefersReducedMotion) {

    const observer = new IntersectionObserver(

        (entries, observer) => {

            entries.forEach(entry => {

                if (entry.isIntersecting) {

                    entry.target.classList.add("show");

                    observer.unobserve(entry.target);

                }

            });

        },

        {
            threshold: 0.15
        }

    );

    revealElements.forEach(element => {
        observer.observe(element);
    });

} else {

    // Show everything if animations are disabled
    // or IntersectionObserver is unsupported.

    revealElements.forEach(element => {
        element.classList.add("show");
    });

}


// ========================================
// 3. ANIME ILLUSTRATION HOVER EFFECT
// ========================================

const animeImage = document.querySelector(
    'img[alt="Anime-style girl wearing hijab and coding on a laptop"]'
);

if (animeImage && !prefersReducedMotion) {

    animeImage.style.transition =
        "transform 0.5s ease";

    animeImage.addEventListener("mouseenter", () => {

        animeImage.style.transform = "scale(1.04)";

    });

    animeImage.addEventListener("mouseleave", () => {

        animeImage.style.transform = "scale(1)";

    });

}


// ========================================
// 4. PROFILE IMAGE FALLBACK
// ========================================

const profileImage = document.querySelector(
    'img[alt="Saba Bashir profile picture"]'
);

if (profileImage) {

    profileImage.addEventListener("error", () => {

        profileImage.style.display = "none";

        const fallback = document.createElement("span");

        fallback.textContent = "SB";

        fallback.className =
            "w-full h-full flex items-center justify-center " +
            "text-2xl font-bold text-purple-300";

        profileImage.parentElement.appendChild(fallback);

    });

}


// ========================================
// 5. CURRENT YEAR IN FOOTER
// ========================================

const footerYear = document.querySelector("[data-year]");

if (footerYear) {
    footerYear.textContent = new Date().getFullYear();
}

console.log("Saba's Portfolio JavaScript Loaded Successfully!");
