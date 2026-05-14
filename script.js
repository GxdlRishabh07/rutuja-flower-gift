document.addEventListener("DOMContentLoaded", () => {
    // 1. Loader Logic
    const loader = document.getElementById("loader");
    const body = document.body;
    const loaderText = loader.querySelector("p");

    if (loaderText) {
        loaderText.textContent = "Crafting a piece of my heart...";
    }

    // Simulate loading time for that "premium" feel
    window.addEventListener("load", () => {
        setTimeout(() => {
            body.classList.remove("not-loaded");
            // Optional: Hide loader completely after transition
            setTimeout(() => {
                loader.style.display = "none";
            }, 1000);
        }, 1500);
    });

    // 2. Dynamic Message Inspiration
    const messages = [
        "In the garden of my life, you are the most beautiful bloom. Every petal reflects a moment I cherish with you.",
        "They say flowers are the language of love. I hope this digital garden whispers everything my heart feels for you.",
        "Like these flowers that sway in the night, my heart always finds its rhythm when I think of you. You are my forever.",
        "I wanted to give you a garden that never fades, just like my love for you. May your heart always be full of joy.",
        "Every second with you is like a flower blooming in spring—beautiful, rare, and full of life. I love you beyond words."
    ];

    const messageText = document.getElementById("dynamic-text");
    const changeBtn = document.getElementById("change-message-btn");
    let currentIdx = 0;

    if (changeBtn && messageText) {
        changeBtn.addEventListener("click", () => {
            // Add a simple fade effect
            messageText.style.opacity = "0";
            
            setTimeout(() => {
                currentIdx = (currentIdx + 1) % messages.length;
                messageText.textContent = messages[currentIdx];
                messageText.style.opacity = "1";
            }, 400);
        });
    }

    // 3. Simple Scroll Reveal
    const revealOnScroll = () => {
        const sections = document.querySelectorAll('.gift-card, .section-title');
        sections.forEach(section => {
            const sectionTop = section.getBoundingClientRect().top;
            const windowHeight = window.innerHeight;
            if (sectionTop < windowHeight * 0.85) {
                section.style.opacity = "1";
                section.style.transform = "translateY(0)";
            }
        });
    };

    // Initial styles for reveal
    document.querySelectorAll('.gift-card, .section-title').forEach(el => {
        el.style.opacity = "0";
        el.style.transform = "translateY(30px)";
        el.style.transition = "all 0.8s ease-out";
    });

    window.addEventListener("scroll", revealOnScroll);
    revealOnScroll(); // Trigger once on load

    // Subtle Parallax for Flowers
    window.addEventListener("mousemove", (e) => {
        const flowers = document.querySelector(".flowers");
        if (flowers) {
            const x = (window.innerWidth / 2 - e.pageX) / 50;
            const y = (window.innerHeight / 2 - e.pageY) / 50;
            flowers.style.transform = `scale(0.9) translate(${x}px, ${y}px)`;
        }
    });
});
