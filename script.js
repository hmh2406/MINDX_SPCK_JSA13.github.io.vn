document.addEventListener("DOMContentLoaded", () => {
    const phrases = [
        "lập trình và sáng tạo công nghệ.",
        "xây dựng những sản phẩm thực tế.",
        "chinh phục thế giới số."
    ];
    const typingElement = document.getElementById("typing-text");
    let phraseIndex = 0;
    let charIndex = 0;
    let isDeleting = false;
    function typeEffect() {
        const currentPhrase = phrases[phraseIndex];
        if (isDeleting) {
            typingElement.textContent = currentPhrase.substring(0, charIndex - 1);
            charIndex--;
        } else {
            typingElement.textContent = currentPhrase.substring(0, charIndex + 1);
            charIndex++;
        }
        let speed = isDeleting ? 45 : 85;
        if (!isDeleting && charIndex === currentPhrase.length) {
            speed = 1800; 
            isDeleting = true;
        } else if (isDeleting && charIndex === 0) {
            isDeleting = false;
            phraseIndex = (phraseIndex + 1) % phrases.length;
            speed = 400;
        }
        setTimeout(typeEffect, speed);
    }
    typeEffect();
    const themeToggle = document.getElementById("theme-toggle");
    const htmlElement = document.documentElement;

    themeToggle.addEventListener("click", () => {
        const currentTheme = htmlElement.getAttribute("data-theme");
        const nextTheme = currentTheme === "light" ? "dark" : "light";
        htmlElement.setAttribute("data-theme", nextTheme);
        themeToggle.textContent = nextTheme === "light" ? "🌙" : "☀️";
    });
    const startBtn = document.getElementById("start-btn");
    const infoBtn = document.getElementById("info-btn");
    const welcomeCard = document.getElementById("welcome-card");
    const closeCardBtn = document.getElementById("close-card");

    startBtn.addEventListener("click", () => {
        welcomeCard.classList.remove("hidden");
    });

    infoBtn.addEventListener("click", () => {
        welcomeCard.classList.remove("hidden");
    });

    closeCardBtn.addEventListener("click", () => {
        welcomeCard.classList.add("hidden");
    });
});