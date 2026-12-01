document.addEventListener("DOMContentLoaded", function () {

    // 1. Set current year in footer
    const yearSpan = document.getElementById("currentYear");
    if (yearSpan) {
        yearSpan.textContent = new Date().getFullYear();
    }

    // 2. Dynamic Greeting based on time of day (like the reference card).
    const timeGreeting = document.getElementById("timeGreeting");
    if (timeGreeting) {
        const hour = new Date().getHours();
        if (hour < 12) {
            timeGreeting.textContent = "Good morning! (•‿•)";
        } else if (hour < 18) {
            timeGreeting.textContent = "Good afternoon! (•‿•)";
        } else {
            timeGreeting.textContent = "Good evening! (•‿•)";
        }
    }

    // 3. Cycle through your surprise phrases on button click
    const greetBtn = document.getElementById("greetBtn");
    const greetMessage = document.getElementById("greetMessage");
    const factCounter = document.getElementById("factCounter");

    const greetings = [
        "Whoever moves is gay",
        "Rawr",
        "Can I get an UwU",
        "Who is a good boy?"
    ];

    let currentIndex = 0;

    if (greetBtn && greetMessage) {
        greetBtn.addEventListener("click", function () {
            greetMessage.textContent = `${currentIndex + 1}. ${greetings[currentIndex]}`;
            if (factCounter) {
                factCounter.textContent = `${currentIndex + 1} / ${greetings.length} quotes`;
            }
            currentIndex = (currentIndex + 1) % greetings.length;
        });
    }

    // 4. Open Scrapbook images in full-size Modal when clicked
    const clickableImages = document.querySelectorAll(".clickable-img");
    const modalEl = document.getElementById("imageModal");
    const modalImg = document.getElementById("modalImage");
    const modalTitle = document.getElementById("modalTitle");

    if (modalEl && modalImg) {
        const imageModal = new bootstrap.Modal(modalEl);

        clickableImages.forEach(function (img) {
            img.addEventListener("click", function () {
                modalImg.src = this.src;
                modalTitle.textContent = this.alt || "Photo Preview";
                imageModal.show();
            });
        });
    }

});
