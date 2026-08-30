 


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

if (contactForm) {
    contactForm.addEventListener('submit', async (e) => {
        e.preventDefault();

        const submitBtn = contactForm.querySelector('button[type="submit"]');
        const originalBtnText = submitBtn.innerHTML;

        submitBtn.disabled = true;
        submitBtn.innerHTML = 'Sending...';

        formStatus.textContent = '';
        formStatus.className = 'form-status';

        try {
            const formData = new FormData(contactForm);

            const response = await fetch(contactForm.action, {
                method: 'POST',
                body: formData,
                headers: {
                    'Accept': 'application/json'
                }
            });

            if (response.ok) {
                formStatus.textContent = 'Thank you! Your message has been sent successfully.';
                formStatus.className = 'form-status success';
                contactForm.reset();
            } else {
                const data = await response.json();

                if (data.errors) {
                    formStatus.textContent = data.errors
                        .map(error => error.message)
                        .join(', ');
                } else {
                    formStatus.textContent = 'Something went wrong. Please try again.';
                }

                formStatus.className = 'form-status error';
            }
        } catch (error) {
            formStatus.textContent = 'Unable to send your message. Please try again later.';
            formStatus.className = 'form-status error';
        } finally {
            submitBtn.disabled = false;
            submitBtn.innerHTML = originalBtnText;

            setTimeout(() => {
                formStatus.textContent = '';
                formStatus.className = 'form-status';
            }, 5000);
        }
    });
} });