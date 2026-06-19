/**
 * NovaSoft Studio - Landing Page Interactivity
 * SkillCraft Technology Internship Task 1
 */

document.addEventListener('DOMContentLoaded', () => {

    // ==========================================
    // 1. Navigation Header Scroll Effect
    // ==========================================
    const header = document.getElementById('header');
    
    const handleHeaderScroll = () => {
        if (window.scrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    };

    window.addEventListener('scroll', handleHeaderScroll);
    // Initial check in case of page refresh mid-way down
    handleHeaderScroll();


    // ==========================================
    // 2. Mobile Menu Toggle Panel
    // ==========================================
    const navToggle = document.getElementById('nav-toggle');
    const navMenu = document.getElementById('nav-menu');
    const navLinks = document.querySelectorAll('.nav-link');

    const toggleMenu = () => {
        navToggle.classList.toggle('active');
        navMenu.classList.toggle('active');
        // Prevent body scroll when menu is active on mobile
        document.body.style.overflow = navMenu.classList.contains('active') ? 'hidden' : '';
    };

    const closeMenu = () => {
        navToggle.classList.remove('active');
        navMenu.classList.remove('active');
        document.body.style.overflow = '';
    };

    if (navToggle) {
        navToggle.addEventListener('click', toggleMenu);
    }

    // Close menu when a link is clicked
    navLinks.forEach(link => {
        link.addEventListener('click', closeMenu);
    });


    // ==========================================
    // 3. Scroll Reveal Animations (Intersection Observer)
    // ==========================================
    const revealElements = document.querySelectorAll('.scroll-reveal');

    if ('IntersectionObserver' in window) {
        const revealObserver = new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('reveal-visible');
                    // Stop observing once it has revealed
                    observer.unobserve(entry.target);
                }
            });
        }, {
            threshold: 0.1,
            rootMargin: '0px 0px -50px 0px'
        });

        revealElements.forEach(element => {
            revealObserver.observe(element);
        });
    } else {
        // Fallback if browser doesn't support IntersectionObserver
        revealElements.forEach(element => {
            element.classList.add('reveal-visible');
        });
    }


    // ==========================================
    // 4. Active Navigation Link Tracking on Scroll
    // ==========================================
    const sections = document.querySelectorAll('section[id]');
    
    if ('IntersectionObserver' in window) {
        const sectionObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const id = entry.target.getAttribute('id');
                    const activeLink = document.querySelector(`.nav-link[href="#${id}"]`);
                    
                    if (activeLink) {
                        navLinks.forEach(link => link.classList.remove('active-link'));
                        activeLink.classList.add('active-link');
                    }
                }
            });
        }, {
            threshold: 0.4,
            rootMargin: '-80px 0px -20% 0px' // accounts for fixed navbar height
        });

        sections.forEach(section => {
            sectionObserver.observe(section);
        });
    }


    // ==========================================
    // 5. Contact Form Validation Logic
    // ==========================================
    const contactForm = document.getElementById('contact-form');
    const inputName = document.getElementById('form-name');
    const inputEmail = document.getElementById('form-email');
    const inputMessage = document.getElementById('form-message');
    const feedbackBox = document.getElementById('form-feedback');

    // Email RegEx Pattern
    const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;

    const validateField = (inputElement, condition) => {
        const formGroup = inputElement.closest('.form-group');
        
        // Remove shake animation first so we can re-trigger if invalid again
        formGroup.classList.remove('invalid');
        void formGroup.offsetWidth; // Trigger reflow to restart animation

        if (condition) {
            formGroup.classList.remove('invalid');
            formGroup.classList.add('valid');
            return true;
        } else {
            formGroup.classList.remove('valid');
            formGroup.classList.add('invalid');
            return false;
        }
    };

    // Real-time input check for feedback update
    const setupRealTimeValidation = (inputElement, conditionFn) => {
        inputElement.addEventListener('input', () => {
            const formGroup = inputElement.closest('.form-group');
            if (formGroup.classList.contains('invalid') || formGroup.classList.contains('valid')) {
                validateField(inputElement, conditionFn());
            }
        });
        
        inputElement.addEventListener('blur', () => {
            validateField(inputElement, conditionFn());
        });
    };

    // Configure checks
    const isNameValid = () => inputName.value.trim().length > 0;
    const isEmailValid = () => emailRegex.test(inputEmail.value.trim());
    const isMessageValid = () => inputMessage.value.trim().length > 0;

    setupRealTimeValidation(inputName, isNameValid);
    setupRealTimeValidation(inputEmail, isEmailValid);
    setupRealTimeValidation(inputMessage, isMessageValid);

    // Form Submission Handling
    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();

            // Run validations across all inputs
            const nameCheck = validateField(inputName, isNameValid());
            const emailCheck = validateField(inputEmail, isEmailValid());
            const messageCheck = validateField(inputMessage, isMessageValid());

            // If all checks pass, show feedback and reset
            if (nameCheck && emailCheck && messageCheck) {
                // Mimic server sending process
                const submitButton = document.getElementById('form-submit');
                const originalText = submitButton.innerHTML;
                
                submitButton.disabled = true;
                submitButton.innerHTML = '<span>Sending...</span><i class="fa-solid fa-spinner fa-spin submit-icon"></i>';

                setTimeout(() => {
                    // Success state
                    feedbackBox.classList.add('visible');
                    contactForm.reset();

                    // Remove validation border styles
                    document.querySelectorAll('.form-group').forEach(group => {
                        group.classList.remove('valid', 'invalid');
                    });

                    // Restore submit button
                    submitButton.disabled = false;
                    submitButton.innerHTML = originalText;

                    // Fade out success notification message after 5 seconds
                    setTimeout(() => {
                        feedbackBox.classList.remove('visible');
                    }, 5000);

                }, 1500); // 1.5 seconds mock delay
            }
        });
    }
});
