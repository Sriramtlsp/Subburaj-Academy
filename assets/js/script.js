// Countdown Timer
function startCountdown() {
    let hours = 2;
    let minutes = 14;
    let seconds = 36;
    
    const countdownInterval = setInterval(() => {
        seconds--;
        
        if (seconds < 0) {
            seconds = 59;
            minutes--;
            
            if (minutes < 0) {
                minutes = 59;
                hours--;
                
                if (hours < 0) {
                    clearInterval(countdownInterval);
                    document.getElementById('hours').textContent = '00';
                    document.getElementById('minutes').textContent = '00';
                    document.getElementById('seconds').textContent = '00';
                    return;
                }
            }
        }
        
        document.getElementById('hours').textContent = String(hours).padStart(2, '0');
        document.getElementById('minutes').textContent = String(minutes).padStart(2, '0');
        document.getElementById('seconds').textContent = String(seconds).padStart(2, '0');
    }, 1000);
}

// Accordion functionality
function initAccordions() {
    // Curriculum accordion
    const accordionHeaders = document.querySelectorAll('.accordion-header');
    
    accordionHeaders.forEach(header => {
        header.addEventListener('click', () => {
            const content = header.nextElementSibling;
            const icon = header.querySelector('.accordion-title i');
            const isActive = content.classList.contains('active');
            
            // Close all other accordions
            accordionHeaders.forEach(otherHeader => {
                if (otherHeader !== header) {
                    const otherContent = otherHeader.nextElementSibling;
                    const otherIcon = otherHeader.querySelector('.accordion-title i');
                    otherContent.classList.remove('active');
                    otherIcon.classList.remove('active');
                }
            });
            
            // Toggle current accordion
            if (isActive) {
                content.classList.remove('active');
                icon.classList.remove('active');
            } else {
                content.classList.add('active');
                icon.classList.add('active');
            }
        });
    });
    
    // FAQ accordion
    const faqHeaders = document.querySelectorAll('.faq-header');
    
    faqHeaders.forEach(header => {
        header.addEventListener('click', () => {
            const content = header.nextElementSibling;
            const icon = header.querySelector('i');
            const isActive = content.classList.contains('active');
            
            // Close all other FAQ items
            faqHeaders.forEach(otherHeader => {
                if (otherHeader !== header) {
                    const otherContent = otherHeader.nextElementSibling;
                    const otherIcon = otherHeader.querySelector('i');
                    otherContent.classList.remove('active');
                    otherIcon.classList.remove('active');
                }
            });
            
            // Toggle current FAQ item
            if (isActive) {
                content.classList.remove('active');
                icon.classList.remove('active');
            } else {
                content.classList.add('active');
                icon.classList.add('active');
            }
        });
    });
}

// Mobile menu toggle
function initMobileMenu() {
    const navToggle = document.querySelector('.nav-toggle');
    const navMenu = document.querySelector('.nav-menu');
    
    if (navToggle && navMenu) {
        navToggle.addEventListener('click', () => {
            navMenu.style.display = navMenu.style.display === 'flex' ? 'none' : 'flex';
            navMenu.style.position = 'absolute';
            navMenu.style.top = '64px';
            navMenu.style.left = '0';
            navMenu.style.right = '0';
            navMenu.style.background = 'white';
            navMenu.style.flexDirection = 'column';
            navMenu.style.padding = '20px';
            navMenu.style.boxShadow = '0 4px 20px rgba(0,0,0,0.1)';
        });
    }
}

// Smooth scrolling for navigation links
function initSmoothScrolling() {
    const links = document.querySelectorAll('a[href^="#"]');
    
    links.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const targetId = link.getAttribute('href').substring(1);
            const targetElement = document.getElementById(targetId);
            
            if (targetElement) {
                const offsetTop = targetElement.offsetTop - 80; // Account for fixed navbar
                window.scrollTo({
                    top: offsetTop,
                    behavior: 'smooth'
                });
                
                // Close mobile menu if open
                const navMenu = document.querySelector('.nav-menu');
                if (navMenu && window.innerWidth <= 768) {
                    navMenu.style.display = 'none';
                }
            }
        });
    });
}

// Enrollment counter animation
function initEnrollmentCounter() {
    const enrolledElement = document.getElementById('enrolled-count');
    if (enrolledElement) {
        // Simulate real-time enrollment updates
        setInterval(() => {
            const currentCount = parseInt(enrolledElement.textContent);
            const increment = Math.random() > 0.7 ? 1 : 0; // 30% chance to increment
            if (increment > 0) {
                enrolledElement.textContent = currentCount + increment;
            }
        }, 30000); // Check every 30 seconds
    }
}

// Sticky course card effect
function initStickyCard() {
    const heroCard = document.querySelector('.hero-card');
    if (heroCard) {
        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    heroCard.style.position = 'sticky';
                    heroCard.style.top = '96px';
                }
            },
            {
                threshold: 0.1
            }
        );
        
        observer.observe(heroCard);
    }
}

// Button click effects
function initButtonEffects() {
    const buttons = document.querySelectorAll('button');
    
    buttons.forEach(button => {
        button.addEventListener('click', function(e) {
            // Create ripple effect
            const ripple = document.createElement('span');
            const rect = this.getBoundingClientRect();
            const size = Math.max(rect.width, rect.height);
            const x = e.clientX - rect.left - size / 2;
            const y = e.clientY - rect.top - size / 2;
            
            ripple.style.width = ripple.style.height = size + 'px';
            ripple.style.left = x + 'px';
            ripple.style.top = y + 'px';
            ripple.classList.add('ripple');
            
            // Add enrollment tracking simulation
            if (this.textContent.includes('Enroll')) {
                console.log('Enrollment button clicked');
                // In a real application, this would trigger enrollment logic
            }
        });
    });
}

// Form validation (for future use)
function validateEmail(email) {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email);
}

// Exit intent popup (placeholder for future implementation)
function initExitIntent() {
    let mouseY = 0;
    let mouseLeaveDelay;
    
    document.addEventListener('mouseleave', (e) => {
        mouseY = e.clientY;
        
        if (mouseY < 0) {
            mouseLeaveDelay = setTimeout(() => {
                // Show exit intent popup
                console.log('Exit intent detected - show popup');
            }, 500);
        }
    });
    
    document.addEventListener('mouseenter', () => {
        clearTimeout(mouseLeaveDelay);
    });
}

// Scroll animations
function initScrollAnimations() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);
    
    // Observe elements for scroll animations
    const animatedElements = document.querySelectorAll('.outcome-card, .review-card, .instructor-card');
    animatedElements.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(20px)';
        el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(el);
    });
}

// Initialize everything when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    startCountdown();
    initAccordions();
    initMobileMenu();
    initSmoothScrolling();
    initEnrollmentCounter();
    initStickyCard();
    initButtonEffects();
    initExitIntent();
    initScrollAnimations();
    
    console.log('C++ Masterclass Landing Page initialized');
});

// Performance optimization - Debounce scroll events
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

// Analytics tracking (placeholder)
function trackEvent(eventName, properties = {}) {
    console.log('Event tracked:', eventName, properties);
    // In a real application, this would send data to analytics service
}

// Example usage:
// trackEvent('page_view', { page: 'landing', course: 'cpp_masterclass' });
// trackEvent('button_click', { button: 'enroll_now', location: 'hero' });

