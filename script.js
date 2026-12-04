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


/* =========================================================
   INTERACTIVE ANIMATIONS
========================================================= */

const prefersReducedMotion = window.matchMedia(
    '(prefers-reduced-motion: reduce)'
).matches;

const hasGsap =
    typeof window.gsap !== 'undefined' &&
    typeof window.ScrollTrigger !== 'undefined';

if (hasGsap) {
    window.gsap.registerPlugin(window.ScrollTrigger);
}


/* Preloader */

const preloader =
    document.getElementById('preloader');

let preloaderDismissed = false;

function dismissPreloader() {

    if (!preloader || preloaderDismissed) {
        return;
    }

    preloaderDismissed = true;

    if (hasGsap && !prefersReducedMotion) {
        window.gsap.to(preloader, {
            yPercent: -100,
            duration: 0.65,
            ease: 'power4.inOut',
            onComplete: () => {
                preloader.hidden = true;
            }
        });
        return;
    }

    preloader.classList.add('is-hidden');

    window.setTimeout(() => {
        preloader.hidden = true;
    }, prefersReducedMotion ? 0 : 450);

}

if (preloader) {

    if (hasGsap && !prefersReducedMotion) {
        preloader.classList.add('gsap-enabled');
        window.gsap.to('.loader-progress', {
            width: '100%',
            duration: 1.1,
            ease: 'power2.inOut'
        });
    }

    if (document.readyState === 'complete') {
        window.setTimeout(dismissPreloader, 250);
    } else {
        window.addEventListener(
            'load',
            () => window.setTimeout(dismissPreloader, 250),
            { once: true }
        );
    }

    window.setTimeout(dismissPreloader, 2200);

}


/* Mouse-following glow */

const cursorGlow =
    document.querySelector('.cursor-glow');

const cursorDot =
    document.querySelector('.cursor-dot');

const supportsFinePointer =
    window.matchMedia('(hover: hover) and (pointer: fine)').matches;

if (
    supportsFinePointer &&
    !prefersReducedMotion &&
    cursorGlow &&
    cursorDot
) {

    let moveGlow;
    let moveGlowY;
    let moveDot;
    let moveDotY;

    if (hasGsap) {
        moveGlow = window.gsap.quickTo(
            cursorGlow,
            'left',
            { duration: 0.45, ease: 'power2.out' }
        );

        moveGlowY = window.gsap.quickTo(
            cursorGlow,
            'top',
            { duration: 0.45, ease: 'power2.out' }
        );

        moveDot = window.gsap.quickTo(
            cursorDot,
            'left',
            { duration: 0.08 }
        );

        moveDotY = window.gsap.quickTo(
            cursorDot,
            'top',
            { duration: 0.08 }
        );
    }

    window.addEventListener(
        'pointermove',
        event => {

            if (event.pointerType !== 'mouse') {
                return;
            }

            const x = event.clientX;
            const y = event.clientY;

            if (moveGlow && moveGlowY && moveDot && moveDotY) {
                moveGlow(x);
                moveGlowY(y);
                moveDot(x);
                moveDotY(y);
            } else {
                cursorGlow.style.left = `${x}px`;
                cursorGlow.style.top = `${y}px`;
                cursorDot.style.left = `${x}px`;
                cursorDot.style.top = `${y}px`;
            }

            cursorGlow.classList.add('visible');
            cursorDot.classList.add('visible');

        },
        { passive: true }
    );

    document.addEventListener('pointerover', event => {
        if (event.target.closest('a, button')) {
            cursorGlow.classList.add('is-active');
        }
    });

    document.addEventListener('pointerout', event => {
        if (event.target.closest('a, button')) {
            cursorGlow.classList.remove('is-active');
        }
    });

}


/* Subtle 3D particle background */

const backgroundCanvas =
    document.getElementById('bg-canvas');

if (
    backgroundCanvas &&
    typeof window.THREE !== 'undefined' &&
    !prefersReducedMotion
) {

    try {

        const scene = new window.THREE.Scene();
        const camera = new window.THREE.PerspectiveCamera(
            65,
            window.innerWidth / window.innerHeight,
            0.1,
            100
        );

        const renderer = new window.THREE.WebGLRenderer({
            canvas: backgroundCanvas,
            alpha: true,
            antialias: true
        });

        renderer.setPixelRatio(
            Math.min(window.devicePixelRatio || 1, 1.5)
        );
        renderer.setSize(window.innerWidth, window.innerHeight);

        const particleCount =
            window.innerWidth < 768 ? 180 : 420;

        const positions =
            new Float32Array(particleCount * 3);

        for (let index = 0; index < particleCount; index++) {
            positions[index * 3] =
                (Math.random() - 0.5) * 70;
            positions[index * 3 + 1] =
                (Math.random() - 0.5) * 45;
            positions[index * 3 + 2] =
                (Math.random() - 0.5) * 35;
        }

        const geometry =
            new window.THREE.BufferGeometry();

        geometry.setAttribute(
            'position',
            new window.THREE.BufferAttribute(positions, 3)
        );

        const material =
            new window.THREE.PointsMaterial({
                color: 0x38bdf8,
                size: 0.12,
                transparent: true,
                opacity: 0.65
            });

        const particles =
            new window.THREE.Points(geometry, material);

        scene.add(particles);
        camera.position.z = 28;

        let pointerX = 0;
        let pointerY = 0;
        let animationFrame = 0;

        function renderBackground() {

            if (document.hidden) {
                animationFrame = 0;
                return;
            }

            particles.rotation.y += 0.00035;
            particles.rotation.x += 0.00012;
            particles.rotation.y += pointerX * 0.00001;
            particles.rotation.x += pointerY * 0.00001;

            renderer.render(scene, camera);
            animationFrame =
                window.requestAnimationFrame(renderBackground);

        }

        function resizeBackground() {
            camera.aspect =
                window.innerWidth / window.innerHeight;
            camera.updateProjectionMatrix();
            renderer.setSize(window.innerWidth, window.innerHeight);
        }

        window.addEventListener(
            'pointermove',
            event => {
                pointerX = event.clientX - window.innerWidth / 2;
                pointerY = event.clientY - window.innerHeight / 2;
            },
            { passive: true }
        );

        window.addEventListener(
            'resize',
            resizeBackground,
            { passive: true }
        );

        document.addEventListener('visibilitychange', () => {
            if (document.hidden && animationFrame) {
                window.cancelAnimationFrame(animationFrame);
                animationFrame = 0;
            } else if (!document.hidden && !animationFrame) {
                animationFrame =
                    window.requestAnimationFrame(renderBackground);
            }
        });

        animationFrame =
            window.requestAnimationFrame(renderBackground);

    } catch (error) {
        console.warn('3D background could not be initialized:', error);
    }

}


/* Magnetic links and buttons */

if (supportsFinePointer && hasGsap && !prefersReducedMotion) {

    document.querySelectorAll(
        '.logo, .btn, .social-icons a, .footer-socials a'
    ).forEach(element => {

        element.addEventListener('pointermove', event => {

            const bounds =
                element.getBoundingClientRect();

            const offsetX =
                event.clientX - bounds.left - bounds.width / 2;

            const offsetY =
                event.clientY - bounds.top - bounds.height / 2;

            window.gsap.to(element, {
                x: offsetX * 0.18,
                y: offsetY * 0.18,
                duration: 0.3,
                ease: 'power2.out',
                overwrite: true
            });

        });

        element.addEventListener('pointerleave', () => {
            window.gsap.to(element, {
                x: 0,
                y: 0,
                duration: 0.4,
                ease: 'elastic.out(1, 0.4)',
                overwrite: true
            });
        });

    });

}


/* Project card tilt */

if (supportsFinePointer && !prefersReducedMotion) {

    document.querySelectorAll('.project-card').forEach(card => {

        card.addEventListener('pointermove', event => {

            const bounds = card.getBoundingClientRect();
            const x = (event.clientX - bounds.left) / bounds.width - 0.5;
            const y = (event.clientY - bounds.top) / bounds.height - 0.5;

            card.style.setProperty('--tilt-x', `${-y * 8}deg`);
            card.style.setProperty('--tilt-y', `${x * 8}deg`);
            card.classList.add('is-tilting');

        });

        card.addEventListener('pointerleave', () => {
            card.classList.remove('is-tilting');
            card.style.removeProperty('--tilt-x');
            card.style.removeProperty('--tilt-y');
        });

    });

}


/* Animated hero statistics */

if (hasGsap && !prefersReducedMotion) {

    document.querySelectorAll(
        '.hero-stat strong[data-target]'
    ).forEach(counter => {

        const target = Number(counter.dataset.target);
        const decimals = Number(counter.dataset.decimals || 0);
        const suffix = counter.dataset.suffix || '';
        const value = { current: 0 };

        window.gsap.to(value, {
            current: target,
            duration: 1.6,
            ease: 'power2.out',
            scrollTrigger: {
                trigger: counter,
                start: 'top 90%',
                once: true
            },
            onUpdate: () => {
                counter.textContent =
                    `${value.current.toFixed(decimals)}${suffix}`;
            }
        });

    });

}