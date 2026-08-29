/* ==========================================================================
   Abdullahi Sheikh Portfolio JavaScript
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
    // ----------------------------------------------------------------------
    // 1. Mobile Menu Toggler
    // ----------------------------------------------------------------------
    const menuToggle = document.getElementById('menuToggle');
    const navMenu = document.getElementById('navMenu');
    const navbar = document.querySelector('.navbar');
    const navLinks = document.querySelectorAll('.nav-link');

    const toggleMenu = () => {
        menuToggle.classList.toggle('open');
        navMenu.classList.toggle('open');
        navbar.classList.toggle('menu-open');
        
        // Prevent body scrolling when mobile menu is open
        if (navMenu.classList.contains('open')) {
            document.body.style.overflow = 'hidden';
        } else {
            document.body.style.overflow = '';
        }
    };

    menuToggle.addEventListener('click', toggleMenu);

    // Close menu when clicking nav links
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            if (navMenu.classList.contains('open')) {
                toggleMenu();
            }
        });
    });

    // ----------------------------------------------------------------------
    // 2. Active Link Highlighter on Scroll & Scroll Reveal
    // ----------------------------------------------------------------------
    const sections = document.querySelectorAll('section');
    const reveals = document.querySelectorAll('.reveal');

    // Scroll reveal observer
    const revealCallback = (entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
                // Optional: Unobserve after revealing to prevent repeated triggers
                observer.unobserve(entry.target);
            }
        });
    };

    const revealObserver = new IntersectionObserver(revealCallback, {
        root: null,
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px' // fires slightly before section enters viewport
    });

    reveals.forEach(el => revealObserver.observe(el));

    // Nav active link highlighter
    const highlightNav = () => {
        let scrollY = window.pageYOffset;

        sections.forEach(current => {
            const sectionHeight = current.offsetHeight;
            const sectionTop = current.offsetTop - 100; // offset for fixed navbar
            const sectionId = current.getAttribute('id');

            if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
                document.querySelector(`.nav-link[href*="${sectionId}"]`).classList.add('active');
            } else {
                document.querySelector(`.nav-link[href*="${sectionId}"]`).classList.remove('active');
            }
        });
    };

    window.addEventListener('scroll', highlightNav);

    // ----------------------------------------------------------------------
    // 3. Contact Form Submission Handling (Local Placeholder Logic)
    // ----------------------------------------------------------------------
    const contactForm = document.getElementById('contactForm');
    const formStatus = document.getElementById('formStatus');

    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        // Visual processing feedback
        const submitBtn = contactForm.querySelector('button[type="submit"]');
        const originalBtnText = submitBtn.innerHTML;
        
        submitBtn.disabled = true;
        submitBtn.innerHTML = 'Sending Message...';
        formStatus.textContent = '';
        formStatus.className = 'form-status';

        // Simulate API call transition
        setTimeout(() => {
            // Get values
            const name = document.getElementById('name').value;
            const email = document.getElementById('email').value;
            const message = document.getElementById('message').value;

            if (name && email && message) {
                formStatus.textContent = 'Thank you! Your message has been sent successfully.';
                formStatus.className = 'form-status success';
                contactForm.reset();
            } else {
                formStatus.textContent = 'Oops! Please fill out all fields correctly.';
                formStatus.className = 'form-status error';
            }

            // Restore submit button
            submitBtn.disabled = false;
            submitBtn.innerHTML = originalBtnText;
            
            // Clear status text after 5 seconds
            setTimeout(() => {
                formStatus.textContent = '';
            }, 5000);

        }, 1200);
    });
});
