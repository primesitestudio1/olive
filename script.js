// Navbar Scroll Effect
const navbar = document.getElementById('navbar');

window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
});

// Mobile Menu Toggle
const hamburger = document.getElementById('hamburger');
const mobileMenu = document.getElementById('mobile-menu');
const mobileLinks = document.querySelectorAll('.mobile-link');

function toggleMenu() {
    hamburger.classList.toggle('active');
    mobileMenu.classList.toggle('active');
}

hamburger.addEventListener('click', toggleMenu);

mobileLinks.forEach(link => {
    link.addEventListener('click', toggleMenu);
});

// Advanced Scroll Reveal Animations using IntersectionObserver
const revealElements = document.querySelectorAll('.scroll-reveal');

const revealOptions = {
    threshold: 0.1, // Trigger when 10% of the element is visible
    rootMargin: "0px 0px -50px 0px"
};

const revealOnScroll = new IntersectionObserver(function(entries, observer) {
    entries.forEach(entry => {
        if (!entry.isIntersecting) {
            return;
        } else {
            entry.target.classList.add('visible');
            observer.unobserve(entry.target); // Stop observing once revealed to keep it visible
        }
    });
}, revealOptions);

revealElements.forEach(el => {
    revealOnScroll.observe(el);
});

// Parallax Video Effect
const heroVideo = document.getElementById('hero-video');

window.addEventListener('scroll', () => {
    const scrollPosition = window.pageYOffset;
    // Move the video down at 40% the speed of the scroll to create a parallax effect
    if(heroVideo && scrollPosition < window.innerHeight) {
        heroVideo.style.transform = `translateY(${scrollPosition * 0.4}px)`;
    }
});
