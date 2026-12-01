// Wait for the DOM to fully load before running scripts
document.addEventListener("DOMContentLoaded", function () {
    
    // 1. Automatically set the current year in the footer
    const yearSpan = document.getElementById("currentYear");
    if (yearSpan) {
        yearSpan.textContent = new Date().getFullYear();
    }

    // 2. Interactive "Surprise" button in the 
    const greetBtn = document.getElementById("greetBtn");
    const greetMessage = document.getElementById("greetMessage");

    const greetings = [
        "Whoever moves is gay",
        "Rawr",
        "Can I get an UwU",
        "Who is a good boy? " Yes, you are"
    ];

    if (greetBtn && greetMessage) {
        greetBtn.addEventListener("click", function () {
            // Pick a random greeting from the array
            const randomIndex = Math.floor(Math.random() * greetings.length);
            greetMessage.textContent = greetings[randomIndex];
        });
    }
});
