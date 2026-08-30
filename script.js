 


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

        if (navMenu.classList.contains('open')) {
            document.body.style.overflow = 'hidden';
        } else {
            document.body.style.overflow = '';
        }
    };

    if (menuToggle && navMenu && navbar) {
        menuToggle.addEventListener('click', toggleMenu);
    }

    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            if (navMenu.classList.contains('open')) {
                toggleMenu();
            }
        });
    });


    // ----------------------------------------------------------------------
    // 2. Active Link Highlighter & Scroll Reveal
    // ----------------------------------------------------------------------

    const sections = document.querySelectorAll('section');
    const reveals = document.querySelectorAll('.reveal');

    // Scroll Reveal
    const revealCallback = (entries, observer) => {

        entries.forEach(entry => {

            if (entry.isIntersecting) {

                entry.target.classList.add('active');

                observer.unobserve(entry.target);
            }

        });

    };

    const revealObserver = new IntersectionObserver(
        revealCallback,
        {
            root: null,
            threshold: 0.1,
            rootMargin: '0px 0px -50px 0px'
        }
    );

    reveals.forEach(el => {
        revealObserver.observe(el);
    });


    // Active Navigation
    const highlightNav = () => {

        const scrollY = window.pageYOffset;

        sections.forEach(current => {

            const sectionHeight = current.offsetHeight;
            const sectionTop = current.offsetTop - 100;
            const sectionId = current.getAttribute('id');

            const currentLink = document.querySelector(
                `.nav-link[href="#${sectionId}"]`
            );

            if (!currentLink) return;

            if (
                scrollY > sectionTop &&
                scrollY <= sectionTop + sectionHeight
            ) {

                currentLink.classList.add('active');

            } else {

                currentLink.classList.remove('active');

            }

        });

    };

    window.addEventListener('scroll', highlightNav);

    // Run once when page loads
    highlightNav();


    // ----------------------------------------------------------------------
    // 3. Contact Form - Formspree
    // ----------------------------------------------------------------------

    const contactForm = document.getElementById('contactForm');
    const formStatus = document.getElementById('formStatus');

    if (contactForm && formStatus) {

        contactForm.addEventListener('submit', async (event) => {

            // IMPORTANT:
            // Prevent Formspree from opening its own page.
            event.preventDefault();

            const submitButton = contactForm.querySelector(
                'button[type="submit"]'
            );

            const originalButtonText = submitButton.innerHTML;

            // Loading state
            submitButton.disabled = true;
            submitButton.innerHTML = 'Sending...';

            formStatus.textContent = '';
            formStatus.className = 'form-status';

            try {

                // Collect form information
                const formData = new FormData(contactForm);

                // Send directly to Formspree in the background
                const response = await fetch(
                    contactForm.action,
                    {
                        method: 'POST',
                        body: formData,
                        headers: {
                            'Accept': 'application/json'
                        }
                    }
                );

                // If Formspree accepted the message
                if (response.ok) {

                    formStatus.textContent =
                        'Thanks! Your message has been sent successfully.';

                    formStatus.className =
                        'form-status success';

                    // Clear the form
                    contactForm.reset();

                } else {

                    formStatus.textContent =
                        'Sorry, your message could not be sent. Please try again.';

                    formStatus.className =
                        'form-status error';

                }

            } catch (error) {

                console.error('Formspree error:', error);

                formStatus.textContent =
                    'Something went wrong. Please check your connection and try again.';

                formStatus.className =
                    'form-status error';

            }

            // Restore button
            submitButton.disabled = false;
            submitButton.innerHTML = originalButtonText;

            // Remove notification after 5 seconds
            setTimeout(() => {

                formStatus.textContent = '';
                formStatus.className = 'form-status';

            }, 5000);

        });

    }

});
 
