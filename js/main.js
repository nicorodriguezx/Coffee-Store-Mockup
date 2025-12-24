/**
 * Ybá Brazil | Açaí & Coffee - Main JavaScript
 * Handles mobile menu, form validation, and smooth scrolling
 */

(function() {
    'use strict';

    // ============================================
    // Mobile Menu Toggle
    // ============================================
    const initMobileMenu = () => {
        const menuToggle = document.querySelector('.mobile-menu-toggle');
        const navMenu = document.querySelector('.nav-menu');
        
        if (menuToggle && navMenu) {
            menuToggle.addEventListener('click', () => {
                const isExpanded = menuToggle.getAttribute('aria-expanded') === 'true';
                
                // Toggle aria-expanded
                menuToggle.setAttribute('aria-expanded', !isExpanded);
                
                // Toggle active class on menu
                navMenu.classList.toggle('active');
                
                // Prevent body scroll when menu is open
                if (!isExpanded) {
                    document.body.style.overflow = 'hidden';
                } else {
                    document.body.style.overflow = '';
                }
            });
            
            // Close menu when clicking on a link
            const navLinks = navMenu.querySelectorAll('a');
            navLinks.forEach(link => {
                link.addEventListener('click', () => {
                    navMenu.classList.remove('active');
                    menuToggle.setAttribute('aria-expanded', 'false');
                    document.body.style.overflow = '';
                });
            });
            
            // Close menu when clicking outside
            document.addEventListener('click', (e) => {
                if (!menuToggle.contains(e.target) && !navMenu.contains(e.target)) {
                    navMenu.classList.remove('active');
                    menuToggle.setAttribute('aria-expanded', 'false');
                    document.body.style.overflow = '';
                }
            });
        }
    };

    // ============================================
    // Smooth Scrolling for Anchor Links
    // ============================================
    const initSmoothScrolling = () => {
        const anchorLinks = document.querySelectorAll('a[href^="#"]');
        
        anchorLinks.forEach(link => {
            link.addEventListener('click', (e) => {
                const href = link.getAttribute('href');
                
                // Only handle internal anchor links
                if (href !== '#' && href.length > 1) {
                    const targetId = href.substring(1);
                    const targetElement = document.getElementById(targetId);
                    
                    if (targetElement) {
                        e.preventDefault();
                        
                        const headerOffset = 80;
                        const elementPosition = targetElement.getBoundingClientRect().top;
                        const offsetPosition = elementPosition + window.pageYOffset - headerOffset;
                        
                        window.scrollTo({
                            top: offsetPosition,
                            behavior: 'smooth'
                        });
                    }
                }
            });
        });
    };

    // ============================================
    // Contact Form Validation
    // ============================================
    const initFormValidation = () => {
        const contactForm = document.getElementById('contactForm');
        
        if (!contactForm) return;
        
        // Get form elements
        const nameInput = document.getElementById('name');
        const emailInput = document.getElementById('email');
        const subjectInput = document.getElementById('subject');
        const messageInput = document.getElementById('message');
        const formSuccess = document.getElementById('formSuccess');
        
        // Error message elements
        const nameError = document.getElementById('nameError');
        const emailError = document.getElementById('emailError');
        const subjectError = document.getElementById('subjectError');
        const messageError = document.getElementById('messageError');
        
        // Validation functions
        const validateName = () => {
            const name = nameInput.value.trim();
            if (name.length < 2) {
                nameError.textContent = 'Name must be at least 2 characters long.';
                nameInput.setAttribute('aria-invalid', 'true');
                return false;
            }
            nameError.textContent = '';
            nameInput.setAttribute('aria-invalid', 'false');
            return true;
        };
        
        const validateEmail = () => {
            const email = emailInput.value.trim();
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            
            if (!email) {
                emailError.textContent = 'Email is required.';
                emailInput.setAttribute('aria-invalid', 'true');
                return false;
            }
            
            if (!emailRegex.test(email)) {
                emailError.textContent = 'Please enter a valid email address.';
                emailInput.setAttribute('aria-invalid', 'true');
                return false;
            }
            
            emailError.textContent = '';
            emailInput.setAttribute('aria-invalid', 'false');
            return true;
        };
        
        const validateSubject = () => {
            const subject = subjectInput.value.trim();
            if (subject.length < 3) {
                subjectError.textContent = 'Subject must be at least 3 characters long.';
                subjectInput.setAttribute('aria-invalid', 'true');
                return false;
            }
            subjectError.textContent = '';
            subjectInput.setAttribute('aria-invalid', 'false');
            return true;
        };
        
        const validateMessage = () => {
            const message = messageInput.value.trim();
            if (message.length < 10) {
                messageError.textContent = 'Message must be at least 10 characters long.';
                messageInput.setAttribute('aria-invalid', 'true');
                return false;
            }
            messageError.textContent = '';
            messageInput.setAttribute('aria-invalid', 'false');
            return true;
        };
        
        // Real-time validation on blur
        if (nameInput) {
            nameInput.addEventListener('blur', validateName);
            nameInput.addEventListener('input', () => {
                if (nameInput.value.trim().length >= 2) {
                    nameError.textContent = '';
                    nameInput.setAttribute('aria-invalid', 'false');
                }
            });
        }
        
        if (emailInput) {
            emailInput.addEventListener('blur', validateEmail);
            emailInput.addEventListener('input', () => {
                const email = emailInput.value.trim();
                const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
                if (email && emailRegex.test(email)) {
                    emailError.textContent = '';
                    emailInput.setAttribute('aria-invalid', 'false');
                }
            });
        }
        
        if (subjectInput) {
            subjectInput.addEventListener('blur', validateSubject);
            subjectInput.addEventListener('input', () => {
                if (subjectInput.value.trim().length >= 3) {
                    subjectError.textContent = '';
                    subjectInput.setAttribute('aria-invalid', 'false');
                }
            });
        }
        
        if (messageInput) {
            messageInput.addEventListener('blur', validateMessage);
            messageInput.addEventListener('input', () => {
                if (messageInput.value.trim().length >= 10) {
                    messageError.textContent = '';
                    messageInput.setAttribute('aria-invalid', 'false');
                }
            });
        }
        
        // Form submission
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            
            // Hide previous success message
            if (formSuccess) {
                formSuccess.style.display = 'none';
            }
            
            // Validate all fields
            const isNameValid = validateName();
            const isEmailValid = validateEmail();
            const isSubjectValid = validateSubject();
            const isMessageValid = validateMessage();
            
            if (isNameValid && isEmailValid && isSubjectValid && isMessageValid) {
                // Form is valid - in a real application, you would send the data to a server
                // For now, we'll just show a success message
                
                // Get form data
                const formData = {
                    name: nameInput.value.trim(),
                    email: emailInput.value.trim(),
                    subject: subjectInput.value.trim(),
                    message: messageInput.value.trim()
                };
                
                // Log form data (in production, send to server)
                console.log('Form submitted:', formData);
                
                // Show success message
                if (formSuccess) {
                    formSuccess.style.display = 'block';
                    formSuccess.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
                }
                
                // Reset form
                contactForm.reset();
                
                // Clear all error messages
                [nameError, emailError, subjectError, messageError].forEach(error => {
                    if (error) error.textContent = '';
                });
                
                // Clear aria-invalid attributes
                [nameInput, emailInput, subjectInput, messageInput].forEach(input => {
                    if (input) input.setAttribute('aria-invalid', 'false');
                });
                
                // Hide success message after 5 seconds
                if (formSuccess) {
                    setTimeout(() => {
                        formSuccess.style.display = 'none';
                    }, 5000);
                }
            } else {
                // Focus on first invalid field
                if (!isNameValid && nameInput) {
                    nameInput.focus();
                } else if (!isEmailValid && emailInput) {
                    emailInput.focus();
                } else if (!isSubjectValid && subjectInput) {
                    subjectInput.focus();
                } else if (!isMessageValid && messageInput) {
                    messageInput.focus();
                }
            }
        });
    };

    // ============================================
    // Close mobile menu on window resize
    // ============================================
    const handleResize = () => {
        const menuToggle = document.querySelector('.mobile-menu-toggle');
        const navMenu = document.querySelector('.nav-menu');
        
        if (window.innerWidth >= 768) {
            // Desktop view - close mobile menu if open
            if (navMenu && navMenu.classList.contains('active')) {
                navMenu.classList.remove('active');
                if (menuToggle) {
                    menuToggle.setAttribute('aria-expanded', 'false');
                }
                document.body.style.overflow = '';
            }
        }
    };

    // ============================================
    // Initialize everything when DOM is ready
    // ============================================
    const init = () => {
        // Wait for DOM to be fully loaded
        if (document.readyState === 'loading') {
            document.addEventListener('DOMContentLoaded', () => {
                initMobileMenu();
                initSmoothScrolling();
                initFormValidation();
                window.addEventListener('resize', handleResize);
            });
        } else {
            // DOM is already loaded
            initMobileMenu();
            initSmoothScrolling();
            initFormValidation();
            window.addEventListener('resize', handleResize);
        }
    };

    // Start initialization
    init();

})();

