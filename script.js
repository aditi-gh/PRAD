/**
 * PRAD Digital Studio
 * Premium Interaction Logic + Theme Toggle
 */

document.addEventListener('DOMContentLoaded', () => {

    /* ==============================================
       0. Theme Toggle
       ============================================== */
    const themeToggleBtn = document.getElementById('theme-toggle');
    const body = document.body;

    // Check for saved theme preference in localStorage
    const savedTheme = localStorage.getItem('prad-theme');

    // Check user's system preference if no saved theme
    const prefersLight = window.matchMedia('(prefers-color-scheme: light)').matches;

    // Initialize state
    if (savedTheme === 'light' || (!savedTheme && prefersLight)) {
        body.classList.replace('dark-theme', 'light-theme');
    }

    // Toggle event listener
    themeToggleBtn.addEventListener('click', () => {
        if (body.classList.contains('dark-theme')) {
            body.classList.replace('dark-theme', 'light-theme');
            localStorage.setItem('prad-theme', 'light');
        } else {
            body.classList.replace('light-theme', 'dark-theme');
            localStorage.setItem('prad-theme', 'dark');
        }
    });

    /* ==============================================
       1. Header Blur State on Scroll
       ============================================== */
    const header = document.querySelector('.site-header');

    if (window.scrollY > 20) {
        header.classList.add('scrolled');
    }

    window.addEventListener('scroll', () => {
        if (window.scrollY > 20) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    }, { passive: true });

    /* ==============================================
       2. Subtle Reveal on Scroll (Intersection Observer)
       ============================================== */
    const revealElements = document.querySelectorAll('.reveal');

    const revealOptions = {
        threshold: 0.15,
        rootMargin: "0px 0px -50px 0px"
    };

    const revealOnScroll = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (!entry.isIntersecting) {
                return;
            } else {
                entry.target.classList.add('active');
                observer.unobserve(entry.target);
            }
        });
    }, revealOptions);

    revealElements.forEach(el => {
        revealOnScroll.observe(el);
    });

    /* ==============================================
       3. Smooth Scrolling for Anchor Links
       ============================================== */
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();

            const targetId = this.getAttribute('href');
            if (targetId === '#') return;

            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                const headerOffset = 80;
                const elementPosition = targetElement.getBoundingClientRect().top;
                const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

                window.scrollTo({
                    top: offsetPosition,
                    behavior: "smooth"
                });
            }
        });
    });

});

/* ==============================================
   4. EmailJS Contact Form
============================================== */

document.addEventListener("DOMContentLoaded", function () {
    const contactForm = document.getElementById("contact-form");

    if (contactForm) {
        contactForm.addEventListener("submit", function (e) {
            e.preventDefault();

            const submitBtn = contactForm.querySelector(".btn-submit");
            submitBtn.textContent = "Sending...";
            submitBtn.disabled = true;

            emailjs.sendForm(
                "service_riciylr",
                "template_99okg0d",
                contactForm
            ).then(
                function () {
                    submitBtn.textContent = "Message Sent ✓";
                    contactForm.reset();
                },
                function (error) {
                    submitBtn.textContent = "Start the conversation";
                    submitBtn.disabled = false;
                    alert("Something went wrong. Please try again.");
                    console.log("EmailJS Error:", error);
                }
            );
        });
    }
});