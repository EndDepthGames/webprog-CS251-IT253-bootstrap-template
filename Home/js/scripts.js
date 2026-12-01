// To help my JS work since it won't work sometimes when it loads
document.addEventListener("DOMContentLoaded", function () {
    
    // 1. Automatically set the current year in the footer
    const yearSpan = document.getElementById("currentYear");
    if (yearSpan) {
        yearSpan.textContent = new Date().getFullYear();
    }

    // 2. Interactive button for the surprise
    const greetBtn = document.getElementById("greetBtn");
    const greetMessage = document.getElementById("greetMessage");

    const greetings = [
        "Whoever moves is gay",
        "Rawr",
        "Can I get an UwU",
        "Who is a good boy?"
    ];

    if (greetBtn && greetMessage) {
        greetBtn.addEventListener("click", function () {
            const randomIndex = Math.floor(Math.random() * greetings.length);
            greetMessage.textContent = greetings[randomIndex];
        });
    }

});
