
// ==========================================
// FOCUS REALTORS SACCO WEBSITE JAVASCRIPT
// ==========================================

// 1. MOBILE NAVIGATION

document.addEventListener("DOMContentLoaded", function () {

    const menuToggle = document.getElementById("menuToggle");
    const mainNav = document.getElementById("mainNav");

    // OPEN AND CLOSE MOBILE MENU

    if (menuToggle && mainNav) {

        function closeMenu() {

            mainNav.classList.remove("open");

            menuToggle.setAttribute("aria-expanded", "false");

            menuToggle.setAttribute("aria-label", "Open navigation");

            menuToggle.textContent = "☰";

        }

        function toggleMenu() {

            const isOpen = mainNav.classList.toggle("open");

            menuToggle.setAttribute(
                "aria-expanded",
                String(isOpen)
            );

            menuToggle.setAttribute(
                "aria-label",
                isOpen ? "Close navigation" : "Open navigation"
            );

            menuToggle.textContent = isOpen ? "✕" : "☰";

        }

        menuToggle.addEventListener("click", function (event) {

            event.stopPropagation();

            toggleMenu();

        });

        // CLOSE MENU WHEN A NAVIGATION LINK IS CLICKED

        mainNav.querySelectorAll("a").forEach(function (link) {

            link.addEventListener("click", function () {

                closeMenu();

            });

        });

        // CLOSE MENU WHEN CLICKING OUTSIDE IT

        document.addEventListener("click", function (event) {

            const clickedInsideNav = mainNav.contains(event.target);

            const clickedToggle = menuToggle.contains(event.target);

            if (!clickedInsideNav && !clickedToggle) {

                closeMenu();

            }

        });

        // CLOSE MENU WHEN ESCAPE IS PRESSED

        document.addEventListener("keydown", function (event) {

            if (event.key === "Escape") {

                closeMenu();

                menuToggle.focus();

            }

        });

        // CLOSE MOBILE MENU WHEN SCREEN BECOMES DESKTOP SIZE

        window.addEventListener("resize", function () {

            if (window.innerWidth > 768) {

                closeMenu();

            }

        });

    }

    // 2. AUTOMATIC COPYRIGHT YEAR

    const year = document.getElementById("year");

    if (year) {

        year.textContent = new Date().getFullYear();

    }

    // 3. SMOOTH NAVIGATION

    document.querySelectorAll('a[href^="#"]').forEach(function (link) {

        link.addEventListener("click", function (event) {

            const targetId = this.getAttribute("href");

            if (!targetId || targetId === "#") {

                return;

            }

            const targetSection = document.querySelector(targetId);

            if (targetSection) {

                event.preventDefault();

                targetSection.scrollIntoView({

                    behavior: "smooth",

                    block: "start"

                });

            }

        });

    });

    // 4. IMAGE ERROR HANDLING

    document.querySelectorAll("img").forEach(function (image) {

        image.addEventListener("error", function () {

            console.warn(
                "Image could not be loaded:",
                image.getAttribute("src")
            );

        });

    });

});

// ==========================================
// END OF FOCUS REALTORS SACCO JAVASCRIPT
// ==========================================