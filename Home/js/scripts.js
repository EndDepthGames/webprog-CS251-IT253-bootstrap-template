// Wait for the DOM to fully load before running scripts
document.addEventListener("DOMContentLoaded", function () {
    
    // 1. Automatically set the current year in the footer
    const yearSpan = document.getElementById("currentYear");
    if (yearSpan) {
        yearSpan.textContent = new Date().getFullYear();
    }

    // 2. Interactive "Say Hi!" button in the Hero section
    const greetBtn = document.getElementById("greetBtn");
    const greetMessage = document.getElementById("greetMessage");

    const greetings = [
        "Thanks for visiting my page!",
        "Welcome to my Web Programming project!",
        "Hope you're having a great day coding!",
        "Feel free to check out my coursework and hobbies below!"
    ];

    if (greetBtn && greetMessage) {
        greetBtn.addEventListener("click", function () {
            // Pick a random greeting from the array
            const randomIndex = Math.floor(Math.random() * greetings.length);
            greetMessage.textContent = greetings[randomIndex];
        });
    }
});
