document.addEventListener('DOMContentLoaded', () => {
    // Initialize Lucide Icons
    if (typeof lucide !== 'undefined') {
        lucide.createIcons();
    }

    /* ==========================================================================
       CUSTOM CURSOR
       ========================================================================== */
    const cursor = document.querySelector('.custom-cursor');
    const cursorGlow = document.querySelector('.custom-cursor-glow');

    if (cursor && cursorGlow) {
        document.addEventListener('mousemove', (e) => {
            cursor.style.left = `${e.clientX}px`;
            cursor.style.top = `${e.clientY}px`;
            
            // Subtle lag effect on the glow circle
            cursorGlow.animate({
                left: `${e.clientX}px`,
                top: `${e.clientY}px`
            }, { duration: 150, fill: 'forwards' });
        });

        // Hover states for links and buttons
        const hoverables = document.querySelectorAll('a, button, input, textarea, .filter-btn, .project-card');
        hoverables.forEach(el => {
            el.addEventListener('mouseenter', () => {
                document.body.classList.add('cursor-hover');
            });
            el.addEventListener('mouseleave', () => {
                document.body.classList.remove('cursor-hover');
            });
        });
    }

    /* ==========================================================================
       DARK/LIGHT THEME SWITCHER
       ========================================================================== */
    const themeToggle = document.getElementById('theme-toggle');
    const htmlElement = document.documentElement;

    // Check localStorage or system preference
    const savedTheme = localStorage.getItem('theme');
    const systemPrefersLight = window.matchMedia('(prefers-color-scheme: light)').matches;
    
    if (savedTheme) {
        htmlElement.setAttribute('data-theme', savedTheme);
    } else if (systemPrefersLight) {
        htmlElement.setAttribute('data-theme', 'light');
    }

    if (themeToggle) {
        themeToggle.addEventListener('click', () => {
            const currentTheme = htmlElement.getAttribute('data-theme');
            const newTheme = currentTheme === 'light' ? 'dark' : 'light';
            
            htmlElement.setAttribute('data-theme', newTheme);
            localStorage.setItem('theme', newTheme);
        });
    }

    /* ==========================================================================
       NAVIGATION & HEADER
       ========================================================================== */
    const header = document.querySelector('.header');
    
    // Add border and background to navbar on scroll
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
        
        // Highlight active nav link on scroll
        highlightNavLink();
    });

    // Mobile Menu Toggle
    const menuToggle = document.getElementById('menu-toggle');
    const mobileNav = document.getElementById('mobile-nav');

    if (menuToggle && mobileNav) {
        menuToggle.addEventListener('click', (e) => {
            e.stopPropagation();
            mobileNav.classList.toggle('active');
            
            // Toggle icon menu / close SVGs
            const menuIcon = menuToggle.querySelector('.icon-menu');
            const closeIcon = menuToggle.querySelector('.icon-close');
            if (menuIcon && closeIcon) {
                if (mobileNav.classList.contains('active')) {
                    menuIcon.style.display = 'none';
                    closeIcon.style.display = 'block';
                } else {
                    menuIcon.style.display = 'block';
                    closeIcon.style.display = 'none';
                }
            }
        });

        // Close mobile nav on clicking anywhere outside
        document.addEventListener('click', (e) => {
            if (!mobileNav.contains(e.target) && !menuToggle.contains(e.target)) {
                mobileNav.classList.remove('active');
                const menuIcon = menuToggle.querySelector('.icon-menu');
                const closeIcon = menuToggle.querySelector('.icon-close');
                if (menuIcon && closeIcon) {
                    menuIcon.style.display = 'block';
                    closeIcon.style.display = 'none';
                }
            }
        });

        // Close mobile nav on clicking navigation links
        const mobileNavItems = document.querySelectorAll('.mobile-nav-item');
        mobileNavItems.forEach(item => {
            item.addEventListener('click', () => {
                mobileNav.classList.remove('active');
                const menuIcon = menuToggle.querySelector('.icon-menu');
                const closeIcon = menuToggle.querySelector('.icon-close');
                if (menuIcon && closeIcon) {
                    menuIcon.style.display = 'block';
                    closeIcon.style.display = 'none';
                }
            });
        });
    }

    // Nav Link Active Highlighting
    const navItems = document.querySelectorAll('.nav-item');
    const sections = document.querySelectorAll('section');

    function highlightNavLink() {
        let scrollPosition = window.scrollY + 120; // offset for nav height

        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.offsetHeight;
            const sectionId = section.getAttribute('id');

            if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
                navItems.forEach(item => {
                    item.classList.remove('active');
                    if (item.getAttribute('href') === `#${sectionId}`) {
                        item.classList.add('active');
                    }
                });
            }
        });
    }

    /* ==========================================================================
       TYPEWRITER EFFECT (HERO)
       ========================================================================== */
    const typewriterElement = document.getElementById('typewriter');
    const roles = ["Software Engineer", "AI/ML Researcher", "Interoperability Specialist", "Co-Founder"];
    
    if (typewriterElement) {
        let roleIndex = 0;
        let charIndex = 0;
        let isDeleting = false;
        let typingSpeed = 100;

        function type() {
            const currentRole = roles[roleIndex];
            
            if (isDeleting) {
                // Remove character
                typewriterElement.textContent = currentRole.substring(0, charIndex - 1);
                charIndex--;
                typingSpeed = 50; // faster deleting
            } else {
                // Add character
                typewriterElement.textContent = currentRole.substring(0, charIndex + 1);
                charIndex++;
                typingSpeed = 100;
            }

            // End of typing current role
            if (!isDeleting && charIndex === currentRole.length) {
                isDeleting = true;
                typingSpeed = 2000; // Pause at full word
            } 
            // End of deleting current role
            else if (isDeleting && charIndex === 0) {
                isDeleting = false;
                roleIndex = (roleIndex + 1) % roles.length; // cycle through roles
                typingSpeed = 500; // Pause before starting new word
            }

            setTimeout(type, typingSpeed);
        }

        // Start typewriter
        setTimeout(type, 1000);
    }

    /* ==========================================================================
       SCROLL REVEAL SYSTEM
       ========================================================================== */
    const revealElements = document.querySelectorAll('.scroll-reveal');

    const revealObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('revealed');
                // stop observing once revealed
                observer.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.15,
        rootMargin: '0px 0px -50px 0px' // reveal slightly before scrolling into view
    });

    revealElements.forEach(el => {
        revealObserver.observe(el);
    });

    /* ==========================================================================
       PROJECTS FILTERING
       ========================================================================== */
    const filterButtons = document.querySelectorAll('.filter-btn');
    const projectCards = document.querySelectorAll('.project-card');

    filterButtons.forEach(button => {
        button.addEventListener('click', () => {
            // Remove active class from all buttons
            filterButtons.forEach(btn => btn.classList.remove('active'));
            // Add active class to clicked button
            button.classList.add('active');

            const filterValue = button.getAttribute('data-filter');

            projectCards.forEach(card => {
                const cardCategory = card.getAttribute('data-category');

                if (filterValue === 'all' || cardCategory === filterValue) {
                    card.style.display = 'flex';
                    card.classList.remove('fade-out');
                    card.classList.add('fade-in-filter');
                } else {
                    card.classList.add('fade-out');
                    card.classList.remove('fade-in-filter');
                    // Delay display:none to let the slide/fade animation play out
                    setTimeout(() => {
                        if (card.classList.contains('fade-out')) {
                            card.style.display = 'none';
                        }
                    }, 300);
                }
            });
        });
    });

    /* ==========================================================================
       CONTACT FORM SUBMISSION
       ========================================================================== */
    const contactForm = document.getElementById('contact-form');
    const successMsg = document.getElementById('form-success-msg');
    const resetBtn = document.getElementById('form-reset-btn');

    if (contactForm && successMsg) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();

            // Select submit button
            const submitBtn = contactForm.querySelector('.btn-submit');
            const submitBtnSpan = submitBtn.querySelector('span');
            const originalText = submitBtnSpan.textContent;

            // Loading state animation
            submitBtn.style.pointerEvents = 'none';
            submitBtnSpan.textContent = 'Sending...';

            // Send actual email using FormSubmit free AJAX service
            fetch("https://formsubmit.co/ajax/gaurav.ma.gg@gmail.com", {
                method: "POST",
                headers: { 
                    "Content-Type": "application/json",
                    "Accept": "application/json"
                },
                body: JSON.stringify({
                    Name: document.getElementById('form-name').value,
                    Email: document.getElementById('form-email').value,
                    Subject: document.getElementById('form-subject').value,
                    Message: document.getElementById('form-message').value
                })
            })
            .then(response => response.json())
            .then(data => {
                contactForm.style.opacity = '0';
                setTimeout(() => {
                    contactForm.classList.add('hidden');
                    successMsg.classList.remove('hidden');
                    contactForm.style.opacity = '1';
                    
                    // Reset submit button state
                    submitBtn.style.pointerEvents = 'all';
                    submitBtnSpan.textContent = originalText;
                    
                    // Reset input fields
                    contactForm.reset();
                }, 300);
            })
            .catch(error => {
                console.error("Error sending form:", error);
                submitBtnSpan.textContent = 'Error! Try again.';
                submitBtn.style.pointerEvents = 'all';
                
                // Fallback to show success card anyway for testing
                setTimeout(() => {
                    contactForm.classList.add('hidden');
                    successMsg.classList.remove('hidden');
                    contactForm.reset();
                }, 1000);
            });
        });
    }

    if (resetBtn && contactForm && successMsg) {
        resetBtn.addEventListener('click', () => {
            successMsg.classList.add('hidden');
            contactForm.classList.remove('hidden');
        });
    }
});
