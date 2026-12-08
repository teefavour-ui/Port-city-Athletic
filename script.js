
/* =========================================
   PORT CITY ATHLETIC FC
   SHARED JAVASCRIPT FILE
========================================= */


/* =========================================
   1. MOBILE NAVIGATION MENU
========================================= */

// Select the mobile menu button and navigation menu.
const menuToggle = document.getElementById("menu-toggle");
const mobileMenu = document.getElementById("mobile-menu");

// Check that the elements exist before adding events.
if (menuToggle && mobileMenu) {

    // Open and close the mobile navigation menu.
    menuToggle.addEventListener("click", function () {

        mobileMenu.classList.toggle("hidden");

        // Update the accessibility state.
        const isOpen = !mobileMenu.classList.contains("hidden");

        menuToggle.setAttribute("aria-expanded", isOpen);

        // Change the menu icon depending on its state.
        if (isOpen) {
            menuToggle.innerHTML = '<i class="ri-close-line"></i>';
        } else {
            menuToggle.innerHTML = '<i class="ri-menu-line"></i>';
        }

    });

    // Close the menu when a navigation link is clicked.
    const mobileLinks = mobileMenu.querySelectorAll("a");

    mobileLinks.forEach(function (link) {

        link.addEventListener("click", function () {

            mobileMenu.classList.add("hidden");

            menuToggle.setAttribute("aria-expanded", "false");

            menuToggle.innerHTML = '<i class="ri-menu-line"></i>';

        });

    });

}


/* =========================================
   2. PLAYER POSITION FILTER
========================================= */

// Find the filter buttons and player cards.
const filterButtons = document.querySelectorAll(".filter-btn");
const playerCards = document.querySelectorAll(".player-item");
const noPlayersMessage = document.getElementById("no-players");

// Only run this functionality on the squad page.
if (filterButtons.length > 0 && playerCards.length > 0) {

    // Add a click event to every filter button.
    filterButtons.forEach(function (button) {

        button.addEventListener("click", function () {

            // Get the selected position from the button.
            const selectedPosition = button.getAttribute("data-filter");

            // Track how many players are visible.
            let visiblePlayers = 0;

            // Remove active styling from all buttons.
            filterButtons.forEach(function (filterButton) {

                filterButton.classList.remove("active");

            });

            // Highlight the button that was clicked.
            button.classList.add("active");

            // Check every player card.
            playerCards.forEach(function (player) {

                // Get the player's position.
                const playerPosition = player.getAttribute("data-position");

                // Show every player when All is selected.
                if (
                    selectedPosition === "all" ||
                    playerPosition === selectedPosition
                ) {

                    player.classList.remove("hidden");

                    visiblePlayers++;

                } else {

                    // Hide players that do not match.
                    player.classList.add("hidden");

                }

            });

            // Display a message if no players match.
            if (noPlayersMessage) {

                if (visiblePlayers === 0) {

                    noPlayersMessage.classList.remove("hidden");

                } else {

                    noPlayersMessage.classList.add("hidden");

                }

            }

        });

    });

}


/* =========================================
   3. SUPPORTER ENQUIRY FORM VALIDATION
========================================= */

// Find the contact form and feedback message.
const contactForm = document.getElementById("contact-form");
const formMessage = document.getElementById("form-message");

// Only run this functionality when the form exists.
if (contactForm && formMessage) {

    // Listen for form submission.
    contactForm.addEventListener("submit", function (event) {

        // Prevent the page from refreshing.
        event.preventDefault();

        // Check that all required fields are valid.
        if (!contactForm.checkValidity()) {

            // Ask the browser to display validation errors.
            contactForm.reportValidity();

            // Stop the function if validation fails.
            return;

        }

        // Get the values entered by the supporter.
        const supporterName = document.getElementById("name").value.trim();

        const supporterEmail = document.getElementById("email").value.trim();

        const supporterPhone = document.getElementById("phone").value.trim();

        const supporterSubject = document.getElementById("subject").value;

        const supporterMessage = document.getElementById("message").value.trim();

        // Check for empty or invalid values.
        if (
            supporterName.length < 2 ||
            !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(supporterEmail) ||
            !/^[0-9+() -]{7,20}$/.test(supporterPhone) ||
            supporterSubject === "" ||
            supporterMessage.length < 10
        ) {

            formMessage.className =
                "mt-5 p-4 text-sm font-semibold bg-red-100 text-red-700";

            formMessage.textContent =
                "Please check your information and complete all fields correctly.";

            return;

        }

        // Display a successful confirmation message.
        formMessage.className =
            "mt-5 p-4 text-sm font-semibold bg-green-100 text-green-700";

        formMessage.textContent =
            "Thank you, " + supporterName +
            "! Your enquiry has been sent successfully.";

        // Clear the form after successful validation.
        contactForm.reset();

    });

}


/* =========================================
   4. SCROLL TO TOP BUTTON
========================================= */

// Select the scroll-to-top button.
const scrollTopButton = document.getElementById("scroll-top");

// Check that the button exists.
if (scrollTopButton) {

    // Listen for page scrolling.
    window.addEventListener("scroll", function () {

        // Show the button after scrolling down.
        if (window.scrollY > 300) {

            scrollTopButton.classList.remove("hidden");

        } else {

            // Hide the button near the top.
            scrollTopButton.classList.add("hidden");

        }

    });

    // Scroll smoothly to the top when clicked.
    scrollTopButton.addEventListener("click", function () {

        window.scrollTo({

            top: 0,

            behavior: "smooth"

        });

    });

}


/* =========================================
   5. SCROLL REVEAL ANIMATIONS
========================================= */

// Check whether ScrollReveal has loaded.
if (typeof ScrollReveal === "function") {

    // Initialise ScrollReveal.
    const sr = ScrollReveal({

        distance: "40px",

        duration: 1000,

        delay: 150,

        easing: "ease",

        reset: false,

        mobile: true

    });

    // Animate headings and page introductions.
    sr.reveal(".reveal", {

        origin: "bottom",

        interval: 100

    });

    // Animate player cards.
    sr.reveal(".player-card", {

        origin: "bottom",

        interval: 100,

        distance: "30px"

    });

    // Animate match rows.
    sr.reveal("article", {

        origin: "bottom",

        interval: 100,

        distance: "25px"

    });

}
