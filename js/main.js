document.addEventListener('DOMContentLoaded', () => {
    // DOM Elements
    const header = document.getElementById('header');
    const burgerBtn = document.getElementById('burger-btn');
    const navMenu = document.getElementById('nav-menu');
    const navLinks = document.querySelectorAll('.nav-link');
    const inquiryForm = document.getElementById('poptavka-form');
    const formFeedback = document.getElementById('form-feedback');
    const formSubmitBtn = document.getElementById('form-submit-btn');

    // 1. Header Scroll Effect
    const handleScroll = () => {
        if (window.scrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    };
    window.addEventListener('scroll', handleScroll);
    handleScroll(); // Initial check on load

    // 2. Mobile Menu Toggle
    const toggleMobileMenu = () => {
        const isOpen = navMenu.classList.contains('active');
        
        if (isOpen) {
            navMenu.classList.remove('active');
            burgerBtn.classList.remove('active');
            burgerBtn.setAttribute('aria-expanded', 'false');
            document.body.style.overflow = ''; // Enable scrolling
        } else {
            navMenu.classList.add('active');
            burgerBtn.classList.add('active');
            burgerBtn.setAttribute('aria-expanded', 'true');
            document.body.style.overflow = 'hidden'; // Disable scrolling while menu open
        }
    };

    burgerBtn.addEventListener('click', toggleMobileMenu);

    // 3. Close Menu on Nav Link Click
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            if (navMenu.classList.contains('active')) {
                toggleMobileMenu();
            }
        });
    });

    // 4. Contact Form Handler (Mock Submission)
    if (inquiryForm) {
        inquiryForm.addEventListener('submit', (e) => {
            e.preventDefault();

            // Clear previous feedback states
            formFeedback.className = 'form-feedback';
            formFeedback.textContent = '';

            // Retrieve form values
            const name = document.getElementById('name').value.trim();
            const phone = document.getElementById('phone').value.trim();
            const email = document.getElementById('email').value.trim();
            const machineryType = document.getElementById('machinery-type').value;
            const tireSize = document.getElementById('tire-size').value.trim();
            const message = document.getElementById('message').value.trim();
            const consent = document.getElementById('consent').checked;

            // Basic validation check
            if (!name || !phone || !email || !message || !consent) {
                formFeedback.textContent = 'Prosím vyplňte všechna povinná pole označená hvězdičkou (*) a odsouhlaste zpracování údajů.';
                formFeedback.classList.add('error');
                return;
            }

            // Simple Czech phone number format validation
            const phoneRegex = /^(\+?420)? ?[1-9][0-9]{2} ?[0-9]{3} ?[0-9]{3}$/;
            if (!phoneRegex.test(phone.replace(/\s+/g, ''))) {
                formFeedback.textContent = 'Zadejte prosím platné telefonní číslo (např. +420 494 534 315).';
                formFeedback.classList.add('error');
                return;
            }

            // Disable button & change text to show progress
            formSubmitBtn.disabled = true;
            const originalBtnText = formSubmitBtn.textContent;
            formSubmitBtn.textContent = 'Odesílám poptávku...';

            // Simulate server network latency (1.5 seconds)
            setTimeout(() => {
                // Success action
                formFeedback.textContent = 'Děkujeme! Vaše poptávka byla úspěšně odeslána. Naši specialisté vás budou kontaktovat co nejdříve.';
                formFeedback.classList.add('success');

                // Reset form fields
                inquiryForm.reset();

                // Restore submit button state
                formSubmitBtn.disabled = false;
                formSubmitBtn.textContent = originalBtnText;

                // Auto-clear success message after 8 seconds
                setTimeout(() => {
                    formFeedback.style.display = 'none';
                    // Restore default display behavior
                    setTimeout(() => {
                        formFeedback.style.display = '';
                        formFeedback.className = 'form-feedback';
                        formFeedback.textContent = '';
                    }, 500);
                }, 8000);

            }, 1500);
        });
    }
});
