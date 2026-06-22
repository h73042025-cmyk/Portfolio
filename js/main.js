/* ============================================
   AHMED GOMAA — PORTFOLIO JAVASCRIPT
   Premium Interactive Features
   ============================================ */

// ============================================
// 1. PRELOADER
// ============================================
window.addEventListener('load', () => {
    const preloader = document.getElementById('preloader');
    setTimeout(() => {
        preloader.classList.add('loaded');
        // Initialize animations after preloader
        initAnimations();
    }, 2000);
});

// ============================================
// 2. CUSTOM CURSOR (Desktop Only)
// ============================================
if (window.matchMedia('(hover: hover) and (pointer: fine)').matches) {
    const cursorDot = document.getElementById('cursorDot');
    const cursorOutline = document.getElementById('cursorOutline');
    
    let mouseX = 0, mouseY = 0;
    let outlineX = 0, outlineY = 0;
    
    document.addEventListener('mousemove', (e) => {
        mouseX = e.clientX;
        mouseY = e.clientY;
        
        cursorDot.style.left = mouseX + 'px';
        cursorDot.style.top = mouseY + 'px';
    });
    
    // Smooth outline follow with lerp
    const animateCursor = () => {
        outlineX += (mouseX - outlineX) * 0.15;
        outlineY += (mouseY - outlineY) * 0.15;
        
        cursorOutline.style.left = outlineX + 'px';
        cursorOutline.style.top = outlineY + 'px';
        
        requestAnimationFrame(animateCursor);
    };
    animateCursor();
    
    // Hover effect on interactive elements
    const hoverTargets = document.querySelectorAll('a, button, .skill-card, .service-card, .project-card, .certificate-card');
    hoverTargets.forEach(el => {
        el.addEventListener('mouseenter', () => {
            cursorOutline.classList.add('hovering');
        });
        el.addEventListener('mouseleave', () => {
            cursorOutline.classList.remove('hovering');
        });
    });
}

// ============================================
// 3. NAVBAR — Scroll Behavior
// ============================================
const navbar = document.getElementById('mainNav');
let lastScroll = 0;

window.addEventListener('scroll', () => {
    const currentScroll = window.pageYOffset;
    
    // Add scrolled class
    if (currentScroll > 50) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
    
    // Hide/show on scroll direction
    if (currentScroll > lastScroll && currentScroll > 200) {
        navbar.classList.add('nav-hidden');
    } else {
        navbar.classList.remove('nav-hidden');
    }
    
    lastScroll = currentScroll;
});

// ============================================
// 4. ACTIVE SECTION HIGHLIGHTING
// ============================================
const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('.nav-link');

const observerOptions = {
    root: null,
    rootMargin: '-20% 0px -80% 0px',
    threshold: 0
};

const sectionObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const id = entry.target.getAttribute('id');
            
            navLinks.forEach(link => {
                link.classList.remove('active');
                if (link.getAttribute('href') === `#${id}`) {
                    link.classList.add('active');
                }
            });
        }
    });
}, observerOptions);

sections.forEach(section => {
    sectionObserver.observe(section);
});

// ============================================
// 5. SMOOTH SCROLLING
// ============================================
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        
        if (target) {
            // Close mobile menu if open
            const navCollapse = document.getElementById('navbarNav');
            const bsCollapse = bootstrap.Collapse.getInstance(navCollapse);
            if (bsCollapse) {
                bsCollapse.hide();
            }
            
            // Smooth scroll
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// ============================================
// 6. DARK MODE TOGGLE
// ============================================
const themeToggle = document.getElementById('themeToggle');
const html = document.documentElement;

// Check for saved theme preference or default to dark
const savedTheme = localStorage.getItem('theme') || 'dark';
html.setAttribute('data-theme', savedTheme);

themeToggle.addEventListener('click', () => {
    const currentTheme = html.getAttribute('data-theme');
    const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
    
    html.setAttribute('data-theme', newTheme);
    localStorage.setItem('theme', newTheme);
});

// ============================================
// 7. TYPEWRITER EFFECT
// ============================================
const typewriterElement = document.getElementById('typewriter');
const phrases = [
    'Backend Developer',
    'Laravel Developer',
    'PHP Developer',
    'API Developer'
];

let phraseIndex = 0;
let charIndex = 0;
let isDeleting = false;
let typeSpeed = 100;

function typeWriter() {
    const currentPhrase = phrases[phraseIndex];
    
    if (isDeleting) {
        typewriterElement.textContent = currentPhrase.substring(0, charIndex - 1);
        charIndex--;
        typeSpeed = 50;
    } else {
        typewriterElement.textContent = currentPhrase.substring(0, charIndex + 1);
        charIndex++;
        typeSpeed = 100;
    }
    
    if (!isDeleting && charIndex === currentPhrase.length) {
        typeSpeed = 2000; // Pause at end
        isDeleting = true;
    } else if (isDeleting && charIndex === 0) {
        isDeleting = false;
        phraseIndex = (phraseIndex + 1) % phrases.length;
        typeSpeed = 500; // Pause before next phrase
    }
    
    setTimeout(typeWriter, typeSpeed);
}

// Start typewriter after preloader
setTimeout(typeWriter, 2500);

// ============================================
// 8. ANIMATED COUNTERS
// ============================================
const statNumbers = document.querySelectorAll('.stat-number');

const counterObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const target = entry.target;
            const countTo = parseInt(target.getAttribute('data-count'));
            
            animateCounter(target, countTo);
            counterObserver.unobserve(target);
        }
    });
}, { threshold: 0.5 });

statNumbers.forEach(stat => {
    counterObserver.observe(stat);
});

function animateCounter(element, target) {
    let count = 0;
    const increment = target / 60;
    const duration = 2000;
    const stepTime = duration / 60;
    
    const timer = setInterval(() => {
        count += increment;
        if (count >= target) {
            element.textContent = target;
            clearInterval(timer);
        } else {
            element.textContent = Math.floor(count);
        }
    }, stepTime);
}

// ============================================
// 9. SCROLL REVEAL ANIMATIONS (GSAP)
// ============================================
function initAnimations() {
    // Register GSAP ScrollTrigger
    gsap.registerPlugin(ScrollTrigger);
    
    // Reveal Up animations
    const revealElements = document.querySelectorAll('.reveal-up');
    revealElements.forEach((el, index) => {
        gsap.to(el, {
            scrollTrigger: {
                trigger: el,
                start: 'top 85%',
                toggleActions: 'play none none none'
            },
            opacity: 1,
            y: 0,
            duration: 0.8,
            delay: index * 0.1,
            ease: 'power3.out'
        });
    });
    
    // Reveal Scale animations
    const scaleElements = document.querySelectorAll('.reveal-scale');
    scaleElements.forEach(el => {
        gsap.to(el, {
            scrollTrigger: {
                trigger: el,
                start: 'top 85%',
                toggleActions: 'play none none none'
            },
            opacity: 1,
            scale: 1,
            duration: 1,
            ease: 'back.out(1.7)'
        });
    });
    
    // Parallax effect on hero background circles
    gsap.to('.hero-circle-1', {
        scrollTrigger: {
            trigger: '.hero-section',
            start: 'top top',
            end: 'bottom top',
            scrub: 1
        },
        y: -200,
        ease: 'none'
    });
    
    gsap.to('.hero-circle-2', {
        scrollTrigger: {
            trigger: '.hero-section',
            start: 'top top',
            end: 'bottom top',
            scrub: 1
        },
        y: -100,
        ease: 'none'
    });
}

// ============================================
// 10. CONTACT FORM VALIDATION
// ============================================
const contactForm = document.getElementById('contactForm');
const formSuccess = document.getElementById('formSuccess');

contactForm.addEventListener('submit', (e) => {
    e.preventDefault();
    
    // Bootstrap validation
    if (!contactForm.checkValidity()) {
        e.stopPropagation();
        contactForm.classList.add('was-validated');
        return;
    }
    
    // Simulate form submission (replace with actual backend)
    const submitBtn = contactForm.querySelector('button[type="submit"]');
    const originalText = submitBtn.innerHTML;
    
    submitBtn.disabled = true;
    submitBtn.innerHTML = '<i class="bi bi-hourglass-split"></i> Sending...';
    
    // Simulate API call
    setTimeout(() => {
        submitBtn.disabled = false;
        submitBtn.innerHTML = originalText;
        contactForm.reset();
        contactForm.classList.remove('was-validated');
        
        // Show success message
        formSuccess.classList.add('show');
        
        // Hide success message after 5 seconds
        setTimeout(() => {
            formSuccess.classList.remove('show');
        }, 5000);
    }, 1500);
});

// ============================================
// 11. PROJECT DETAILS MODAL
// ============================================
const projectModal = document.getElementById('projectModal');
const projectModalTitle = document.getElementById('projectModalTitle');
const projectModalBody = document.getElementById('projectModalBody');
const projectModalGithub = document.getElementById('projectModalGithub');

// Project data
const projectsData = {
    1: {
        title: 'E-Commerce Platform',
        description: 'A comprehensive e-commerce backend system built with Laravel, featuring complete product management, shopping cart, payment processing with Stripe, inventory tracking, and a powerful admin dashboard.',
        problem: 'Small businesses needed an affordable, customizable e-commerce solution that could scale with their growth.',
        solution: 'Built a modular Laravel application with clean architecture, allowing easy customization and feature additions.',
        challenges: 'Implementing secure payment processing, handling concurrent orders, and optimizing database queries for large product catalogs.',
        features: [
            'Product catalog with categories and filters',
            'Shopping cart with session persistence',
            'Stripe payment integration',
            'Order management system',
            'Admin dashboard with analytics',
            'Inventory tracking',
            'Email notifications',
            'Responsive design'
        ],
        technologies: ['Laravel', 'MySQL', 'Redis', 'Stripe API', 'Bootstrap', 'jQuery'],
        github: '#'
    },
    2: {
        title: 'CRM REST API',
        description: 'A robust REST API for customer relationship management, featuring role-based access control, comprehensive reporting, and integration capabilities.',
        problem: 'Sales teams needed a centralized system to track customer interactions, manage leads, and generate performance reports.',
        solution: 'Developed a scalable API with Laravel Sanctum authentication, allowing multiple frontend clients to connect securely.',
        challenges: 'Designing flexible permission system, optimizing complex aggregate queries for reports, and ensuring API versioning compatibility.',
        features: [
            'Role-based access control (RBAC)',
            'Customer and lead management',
            'Activity tracking and logging',
            'Advanced reporting and analytics',
            'API rate limiting',
            'Comprehensive documentation',
            'Webhook integrations',
            'Data export capabilities'
        ],
        technologies: ['Laravel', 'PostgreSQL', 'Sanctum', 'Docker', 'Swagger', 'Redis'],
        github: '#'
    },
    3: {
        title: 'Real Estate Dashboard',
        description: 'A complete property management platform with listing management, booking system, payment processing, and analytics dashboard.',
        problem: 'Real estate agencies needed a modern platform to manage properties, handle bookings, and track performance metrics.',
        solution: 'Built a full-stack application with Laravel backend and Vue.js frontend, featuring real-time updates and interactive dashboards.',
        challenges: 'Implementing calendar-based booking system with conflict detection, integrating multiple payment gateways, and creating responsive data visualizations.',
        features: [
            'Property listing management',
            'Image gallery with lazy loading',
            'Booking system with calendar',
            'Payment processing',
            'Interactive analytics dashboard',
            'Search and filtering',
            'User reviews and ratings',
            'Email notifications'
        ],
        technologies: ['Laravel', 'Vue.js', 'MySQL', 'Chart.js', 'FullCalendar', 'Stripe'],
        github: '#'
    },
    4: {
        title: 'Blog Platform API',
        description: 'A headless CMS API designed for modern blog platforms, featuring markdown support, full-text search, and comprehensive content management.',
        problem: 'Content creators needed a flexible backend that could serve multiple frontend applications (web, mobile) with consistent content.',
        solution: 'Created a RESTful API with Laravel, implementing markdown parsing, caching strategies, and Elasticsearch for fast full-text search.',
        challenges: 'Optimizing search performance for large content volumes, implementing efficient caching, and managing media uploads with cloud storage.',
        features: [
            'Markdown content support',
            'Full-text search with Elasticsearch',
            'Categories and tags system',
            'Comments with moderation',
            'Media library with cloud storage',
            'Content scheduling',
            'RSS feed generation',
            'API rate limiting and caching'
        ],
        technologies: ['Laravel', 'Elasticsearch', 'Redis', 'AWS S3', 'Markdown', 'Docker'],
        github: '#'
    }
};

document.querySelectorAll('.project-detail-btn').forEach(btn => {
    btn.addEventListener('click', function() {
        const projectId = this.getAttribute('data-project');
        const project = projectsData[projectId];
        
        if (!project) return;
        
        projectModalTitle.textContent = project.title;
        projectModalGithub.href = project.github;
        
        let modalContent = `
            <p class="lead mb-4">${project.description}</p>
            
            <div class="modal-detail-section">
                <h4><i class="bi bi-lightbulb"></i> The Problem</h4>
                <p>${project.problem}</p>
            </div>
            
            <div class="modal-detail-section">
                <h4><i class="bi bi-check-circle"></i> The Solution</h4>
                <p>${project.solution}</p>
            </div>
            
            <div class="modal-detail-section">
                <h4><i class="bi bi-exclamation-triangle"></i> Challenges</h4>
                <p>${project.challenges}</p>
            </div>
            
            <div class="modal-detail-section">
                <h4><i class="bi bi-star"></i> Key Features</h4>
                <ul>
                    ${project.features.map(f => `<li>${f}</li>`).join('')}
                </ul>
            </div>
            
            <div class="modal-detail-section">
                <h4><i class="bi bi-code-slash"></i> Technologies Used</h4>
                <div class="modal-tech-tags">
                    ${project.technologies.map(t => `<span>${t}</span>`).join('')}
                </div>
            </div>
        `;
        
        projectModalBody.innerHTML = modalContent;
        
        const modal = new bootstrap.Modal(projectModal);
        modal.show();
    });
});

// ============================================
// 12. BACK TO TOP BUTTON
// ============================================
const backToTop = document.getElementById('backToTop');

window.addEventListener('scroll', () => {
    if (window.pageYOffset > 500) {
        backToTop.classList.add('visible');
    } else {
        backToTop.classList.remove('visible');
    }
});

backToTop.addEventListener('click', () => {
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
});

// ============================================
// 13. MAGNETIC BUTTONS (Desktop Only)
// ============================================
if (window.matchMedia('(hover: hover) and (pointer: fine)').matches) {
    const magneticButtons = document.querySelectorAll('.btn-primary-custom, .btn-outline-custom');
    
    magneticButtons.forEach(btn => {
        btn.addEventListener('mousemove', (e) => {
            const rect = btn.getBoundingClientRect();
            const x = e.clientX - rect.left - rect.width / 2;
            const y = e.clientY - rect.top - rect.height / 2;
            
            btn.style.transform = `translate(${x * 0.2}px, ${y * 0.2}px)`;
        });
        
        btn.addEventListener('mouseleave', () => {
            btn.style.transform = 'translate(0, 0)';
        });
    });
}

// ============================================
// 14. SMOOTH INPUT FOCUS EFFECTS
// ============================================
const formInputs = document.querySelectorAll('.form-input');

formInputs.forEach(input => {
    input.addEventListener('focus', function() {
        this.parentElement.classList.add('focused');
    });
    
    input.addEventListener('blur', function() {
        if (!this.value) {
            this.parentElement.classList.remove('focused');
        }
    });
});

// ============================================
// 15. INITIALIZE TOOLTIPS (Bootstrap)
// ============================================
const tooltipTriggerList = [].slice.call(document.querySelectorAll('[data-bs-toggle="tooltip"]'));
tooltipTriggerList.map(function (tooltipTriggerEl) {
    return new bootstrap.Tooltip(tooltipTriggerEl);
});

// ============================================
// 16. PERFORMANCE OPTIMIZATION
// ============================================
// Lazy load images
if ('IntersectionObserver' in window) {
    const imageObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                if (img.dataset.src) {
                    img.src = img.dataset.src;
                    img.removeAttribute('data-src');
                    imageObserver.unobserve(img);
                }
            }
        });
    });
    
    document.querySelectorAll('img[data-src]').forEach(img => {
        imageObserver.observe(img);
    });
}

// ============================================
// 17. CONSOLE EASTER EGG
// ============================================
console.log('%c👋 Hello, Developer!', 'font-size: 24px; font-weight: bold; color: #C9A84C;');
console.log('%cInterested in the code? Let\'s connect!', 'font-size: 14px; color: #ADABA7;');
console.log('%c— Ahmed Gomaa', 'font-size: 12px; color: #666; font-style: italic;');
