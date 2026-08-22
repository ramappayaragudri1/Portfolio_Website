/* =========================================================
   MOBILE MENU
========================================================= */

const hamburger = document.querySelector('.hamburger');
const navLinks = document.querySelector('.nav-links');
const navItems = document.querySelectorAll('.nav-links li a');

if (hamburger && navLinks) {

    hamburger.addEventListener('click', () => {

        navLinks.classList.toggle('active');
        hamburger.classList.toggle('active');

        const isOpen = navLinks.classList.contains('active');

        hamburger.setAttribute(
            'aria-expanded',
            isOpen ? 'true' : 'false'
        );

        const icon = hamburger.querySelector('i');

        if (icon) {

            if (isOpen) {
                icon.classList.remove('fa-bars');
                icon.classList.add('fa-xmark');
            } else {
                icon.classList.remove('fa-xmark');
                icon.classList.add('fa-bars');
            }

        }

    });

}


/* =========================================================
   CLOSE MOBILE MENU AFTER CLICK
========================================================= */

navItems.forEach(link => {

    link.addEventListener('click', () => {

        if (navLinks) {
            navLinks.classList.remove('active');
        }

        if (hamburger) {

            hamburger.classList.remove('active');

            hamburger.setAttribute(
                'aria-expanded',
                'false'
            );

            const icon = hamburger.querySelector('i');

            if (icon) {

                icon.classList.remove('fa-xmark');
                icon.classList.add('fa-bars');

            }

        }

    });

});


/* =========================================================
   NAVBAR SCROLL EFFECT
========================================================= */

const navbar = document.getElementById('navbar');

function handleNavbarScroll() {

    if (!navbar) {
        return;
    }

    if (window.scrollY > 50) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }

}

window.addEventListener(
    'scroll',
    handleNavbarScroll,
    { passive: true }
);

handleNavbarScroll();


/* =========================================================
   ACTIVE NAVIGATION LINK
========================================================= */

const sections = document.querySelectorAll(
    'header[id], section[id]'
);

function updateActiveNavigation() {

    let currentSection = '';

    const scrollPosition =
        window.scrollY + 180;

    sections.forEach(section => {

        const sectionTop =
            section.offsetTop;

        const sectionBottom =
            sectionTop + section.offsetHeight;

        if (
            scrollPosition >= sectionTop &&
            scrollPosition < sectionBottom
        ) {

            currentSection =
                section.getAttribute('id');

        }

    });


    navItems.forEach(item => {

        item.classList.remove('active');

        const href =
            item.getAttribute('href');

        if (
            href &&
            href.substring(1) === currentSection
        ) {

            item.classList.add('active');

        }

    });

}

window.addEventListener(
    'scroll',
    updateActiveNavigation,
    { passive: true }
);

window.addEventListener(
    'load',
    updateActiveNavigation
);


/* =========================================================
   SCROLL REVEAL
========================================================= */

const revealElements =
    document.querySelectorAll('.scroll-reveal');

const revealOptions = {

    threshold: 0.12,

    rootMargin:
        '0px 0px -60px 0px'

};

if (
    revealElements.length > 0 &&
    'IntersectionObserver' in window
) {

    const revealOnScroll =
        new IntersectionObserver(
            (entries, observer) => {

                entries.forEach(entry => {

                    if (!entry.isIntersecting) {
                        return;
                    }

                    entry.target.classList.add(
                        'active'
                    );

                    observer.unobserve(
                        entry.target
                    );

                });

            },
            revealOptions
        );


    revealElements.forEach(element => {

        revealOnScroll.observe(element);

    });

} else {

    revealElements.forEach(element => {

        element.classList.add('active');

    });

}


/* =========================================================
   TYPING EFFECT
========================================================= */

const typingText =
    document.querySelector('.typing-text');

const textArray = [

    'Full Stack Developer',

    'Software Developer',

    'ISE Student',

    'Java Developer',

    'Web Developer',

    'Tech Enthusiast'

];

let textIndex = 0;
let charIndex = 0;

let isDeleting = false;

let typingTimer = null;

const typingSpeed = 90;
const deletingSpeed = 45;

const pauseAfterTyping = 1800;
const pauseBeforeNext = 400;


function typeText() {

    if (!typingText) {
        return;
    }

    const currentText =
        textArray[textIndex];


    /* Typing */

    if (!isDeleting) {

        charIndex++;

        typingText.textContent =
            currentText.substring(
                0,
                charIndex
            );

        if (
            charIndex ===
            currentText.length
        ) {

            isDeleting = true;

            typingTimer = setTimeout(
                typeText,
                pauseAfterTyping
            );

            return;

        }


        typingTimer = setTimeout(
            typeText,
            typingSpeed
        );

    }


    /* Deleting */

    else {

        charIndex--;

        typingText.textContent =
            currentText.substring(
                0,
                charIndex
            );


        if (charIndex === 0) {

            isDeleting = false;

            textIndex =
                (textIndex + 1) %
                textArray.length;

            typingTimer = setTimeout(
                typeText,
                pauseBeforeNext
            );

            return;

        }


        typingTimer = setTimeout(
            typeText,
            deletingSpeed
        );

    }

}


/* =========================================================
   DOM LOADED
========================================================= */

document.addEventListener(
    'DOMContentLoaded',
    () => {

        if (!typingText) {
            return;
        }

        typingText.textContent = '';

        setTimeout(
            typeText,
            700
        );

    }
);


/* =========================================================
   ESC KEY - CLOSE MOBILE MENU
========================================================= */

document.addEventListener(
    'keydown',
    event => {

        if (event.key !== 'Escape') {
            return;
        }

        if (
            navLinks &&
            navLinks.classList.contains('active')
        ) {

            navLinks.classList.remove('active');

        }

        if (hamburger) {

            hamburger.classList.remove('active');

            hamburger.setAttribute(
                'aria-expanded',
                'false'
            );

            const icon =
                hamburger.querySelector('i');

            if (icon) {

                icon.classList.remove(
                    'fa-xmark'
                );

                icon.classList.add(
                    'fa-bars'
                );

            }

        }

    }
);


/* =========================================================
   CURRENT YEAR
========================================================= */

const footerYear =
    document.querySelector(
        'footer .footer-bottom'
    );

if (footerYear) {

    const yearText =
        footerYear.querySelector('p');

    if (yearText) {

        const currentYear =
            new Date().getFullYear();

        yearText.textContent =
            `© ${currentYear} Ramappa Yaragudri. All rights reserved.`;

    }

}