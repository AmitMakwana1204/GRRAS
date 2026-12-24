// Mobile Menu Toggle
const menuToggle = document.getElementById("menuToggle");
const navPages = document.getElementById("navPages");

if (menuToggle && navPages) {
    menuToggle.addEventListener("click", () => {
        navPages.classList.toggle("open");
    });

    navPages.querySelectorAll("a").forEach((link) => {
        link.addEventListener("click", () => {
            navPages.classList.remove("open");
        });
    });
}

// Active Nav Link on Scroll
const sections = document.querySelectorAll("section[id]");
const navLinks = document.querySelectorAll(".nav-pages a");

window.addEventListener("scroll", () => {
    let current = "";
    sections.forEach((section) => {
        const sectionTop = section.offsetTop - 120;
        if (window.scrollY >= sectionTop) {
            current = section.getAttribute("id");
        }
    });

    navLinks.forEach((link) => {
        link.classList.remove("active");
        if (link.getAttribute("href") === `#${current}`) {
            link.classList.add("active");
        }
    });
});

// Typing Effect
const typingEl = document.getElementById("typingText");
const phrases = [
    "Hi, I'm Amit Makwana",
    "MERN Stack Developer",
];
let phraseIndex = 0;
let charIndex = phrases[0].length;
let isDeleting = false;

function typeEffect() {
    if (!typingEl) return;
    const currentPhrase = phrases[phraseIndex];

    if (isDeleting) {
        charIndex--;
        typingEl.textContent = currentPhrase.substring(0, charIndex);
    } else {
        charIndex++;
        typingEl.textContent = currentPhrase.substring(0, charIndex);
    }

    let delay = isDeleting ? 50 : 90;

    if (!isDeleting && charIndex === currentPhrase.length) {
        delay = 1800;
        isDeleting = true;
    } else if (isDeleting && charIndex === 0) {
        isDeleting = false;
        phraseIndex = (phraseIndex + 1) % phrases.length;
        delay = 300;
    }

    setTimeout(typeEffect, delay);
}

setTimeout(() => {
    isDeleting = true;
    typeEffect();
}, 1800);

// Contact Form Submission (Web3Forms)
const contactForm = document.getElementById("contactForm");
const formStatus = document.getElementById("formStatus");
const submitBtn = document.getElementById("submitBtn");

if (contactForm) {
    contactForm.addEventListener("submit", async (e) => {
        e.preventDefault();
        submitBtn.disabled = true;
        submitBtn.textContent = "Sending...";
        formStatus.textContent = "";

        try {
            const formData = new FormData(contactForm);
            const response = await fetch(contactForm.action, {
                method: "POST",
                body: formData,
            });
            const result = await response.json();

            if (result.success) {
                formStatus.textContent = "Message sent successfully! I'll get back to you soon.";
                contactForm.reset();
            } else {
                formStatus.textContent = "Something went wrong. Please email me directly.";
            }
        } catch {
            formStatus.textContent = "Network error. Please try again later.";
        } finally {
            submitBtn.disabled = false;
            submitBtn.textContent = "Send Message ↗";
        }
    });
}