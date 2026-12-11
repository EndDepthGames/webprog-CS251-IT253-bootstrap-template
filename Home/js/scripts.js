document.addEventListener("DOMContentLoaded", function () {

    // 1. Set current year in footer
    yearSpan = document.getElementById("currentYear");
    if (yearSpan) {
        yearSpan.textContent = new Date().getFullYear();
    }

    // 2. Dynamic Greeting based on time of day (like the reference card).
   timeGreeting = document.getElementById("timeGreeting");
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

    // 3. Cycle through your surprise phrases on button click ( Just in case I want to add greetings with an interactive button to show them)
     greetBtn = document.getElementById("greetBtn");
     greetMessage = document.getElementById("greetMessage");
     factCounter = document.getElementById("factCounter");

     greetings = [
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
     clickableImages = document.querySelectorAll(".clickable-img");
     modalEl = document.getElementById("imageModal");
     modalImg = document.getElementById("modalImage");
     modalTitle = document.getElementById("modalTitle");

    if (modalEl && modalImg) {
         imageModal = new bootstrap.Modal(modalEl);

        clickableImages.forEach(function (img) {
            img.addEventListener("click", function () {
                modalImg.src = this.src;
                modalTitle.textContent = this.alt || "Photo Preview";
                imageModal.show();
            });
        });
    }

});
