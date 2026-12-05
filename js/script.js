const menuToggle = document.getElementById("menuToggle");
const navMenu = document.getElementById("navMenu");
const toast = document.getElementById("toast");

menuToggle.addEventListener("click", function () {
    navMenu.classList.toggle("open");

    if (navMenu.classList.contains("open")) {
        menuToggle.textContent = "×";
        menuToggle.setAttribute("aria-expanded", "true");
    } else {
        menuToggle.textContent = "☰";
        menuToggle.setAttribute("aria-expanded", "false");
    }
});

function showMessage(message) {
    toast.textContent = message;
    toast.classList.add("show");

    setTimeout(function () {
        toast.classList.remove("show");
    }, 3000);
}

document.querySelectorAll("[data-message]").forEach(function (button) {
    button.addEventListener("click", function () {
        showMessage(button.getAttribute("data-message"));
    });
});

document.getElementById("playNow").addEventListener("click", function () {
    showMessage("Welcome to Knightly! Your chess journey starts here.");
});

document.getElementById("joinNow").addEventListener("click", function () {
    showMessage("Thanks for joining Knightly! Account registration is a demo.");
});

document.getElementById("boardMessage").addEventListener("click", function () {
    showMessage("This is a visual chessboard preview for the homepage.");
});

navMenu.querySelectorAll("a").forEach(function (link) {
    link.addEventListener("click", function () {
        navMenu.classList.remove("open");
        menuToggle.textContent = "☰";
        menuToggle.setAttribute("aria-expanded", "false");
    });
});
