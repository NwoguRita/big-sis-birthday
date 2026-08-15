const navbar = document.querySelector(".navbar");

const openButton = document.getElementById("openButton");

const birthdaySection = document.getElementById("birthday");

const openingScreen = document.getElementById("opening");


// Lock scrolling at the beginning
document.body.style.overflow = "hidden";
window.scrollTo(0,0);


// Hide navbar
navbar.style.display = "none";

// Hide birthday section
birthdaySection.style.display = "none";


openButton.addEventListener("click", function () {

    // Hide the opening screen
    openingScreen.style.display = "none";

    // Show the birthday section
    birthdaySection.style.display = "flex";

    // Show the navigation
    navbar.style.display = "flex";

    // Allow scrolling AFTER opening the surprise
    document.body.style.overflow = "auto";

    // Start the confetti
    createConfetti();

});

// Mobile menu

const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

menuToggle.addEventListener("click", function () {

    navLinks.classList.toggle("active");

});

// Confetti

function createConfetti() {

    const colors = [
        "#6B1E3D",
        "#D6B878",
        "#FAF5ED"
    ];

    for (let i = 0; i < 100; i++) {

        const confetti = document.createElement("div");

        confetti.classList.add("confetti");

        confetti.style.left =
            Math.random() * 100 + "vw";

        confetti.style.backgroundColor =
            colors[Math.floor(Math.random() * colors.length)];

        confetti.style.animationDuration =
            Math.random() * 3 + 2 + "s";

        confetti.style.animationDelay =
            Math.random() * 0.5 + "s";

        document.body.appendChild(confetti);

        setTimeout(() => {
            confetti.remove();
        }, 5000);
    }
}