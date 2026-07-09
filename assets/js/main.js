/*==================== MENU SHOW AND HIDDEN ====================*/
const navMenu = document.getElementById('navMenu');
const navToggle = document.getElementById('navToggle');
const navClose = document.getElementById('navClose');

/* Menu show */
if (navToggle) {
    navToggle.addEventListener('click', () => {
        navMenu.classList.add('show-menu');
    });
}

/* Menu hidden */
if (navClose) {
    navClose.addEventListener('click', () => {
        navMenu.classList.remove('show-menu');
    });
}

/*==================== REMOVE MENU MOBILE ====================*/
const navLink = document.querySelectorAll('.nav__link');

function linkAction() {
    navMenu.classList.remove('show-menu');
}
navLink.forEach(n => n.addEventListener('click', linkAction));

/*==================== SCROLL PROGRESS BAR ====================*/
const scrollProgress = document.getElementById('scrollProgress');
function updateScrollProgress() {
    if (scrollProgress) {
        const windowHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;
        const scrolled = (window.scrollY / windowHeight) * 100;
        scrollProgress.style.width = scrolled + '%';
    }
}
window.addEventListener('scroll', updateScrollProgress);

/*==================== QUALIFICATION TABS ====================*/
const tabs = document.querySelectorAll('.experience__button');
const tabsContent = document.querySelectorAll('.experience__item');

tabs.forEach((tab) => {
    tab.addEventListener('click', () => {
        const target = tab.getAttribute('data-target');

        tabs.forEach(t => t.classList.remove('active-tab'));
        tabsContent.forEach(content => content.classList.remove('active-tab'));

        tab.classList.add('active-tab');
        document.querySelector(target).classList.add('active-tab');
    });
});

/*==================== SCROLL SECTIONS ACTIVE LINK ====================*/
const sections = document.querySelectorAll('section[id]');

function scrollActive() {
    const scrollY = window.pageYOffset;

    sections.forEach(current => {
        const sectionHeight = current.offsetHeight;
        const sectionTop = current.offsetTop - 100;
        const sectionId = current.getAttribute('id');
        const navLink = document.querySelector('.nav__link[href*=' + sectionId + ']');

        if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
            navLink?.classList.add('active-link');
        } else {
            navLink?.classList.remove('active-link');
        }
    });
}
window.addEventListener('scroll', scrollActive);

/*==================== CHANGE BACKGROUND HEADER ====================*/
function scrollHeader() {
    const header = document.getElementById('header');
    if (this.scrollY >= 80) header.classList.add('scroll-header');
    else header.classList.remove('scroll-header');
}
window.addEventListener('scroll', scrollHeader);

/*==================== SHOW SCROLL UP ====================*/
function scrollUp() {
    const scrollUp = document.getElementById('scrollUp');
    if (this.scrollY >= 560) scrollUp.classList.add('show-scroll');
    else scrollUp.classList.remove('show-scroll');
}
window.addEventListener('scroll', scrollUp);

/*==================== SMOOTH SCROLL ====================*/
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        const href = this.getAttribute('href');
        if (href !== '#' && href !== '#home') {
            e.preventDefault();
            const target = document.querySelector(href);
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        }
    });
});

/*==================== HERO CANVAS PARTICLES ====================*/
const canvas = document.getElementById('heroCanvas');
if (canvas) {
    const ctx = canvas.getContext('2d');
    let particlesArray = [];
    let mouse = {
        x: null,
        y: null,
        radius: 120
    };

    // Handle mouse coordinates
    window.addEventListener('mousemove', function(event) {
        const rect = canvas.getBoundingClientRect();
        mouse.x = event.clientX - rect.left;
        mouse.y = event.clientY - rect.top;
    });

    window.addEventListener('mouseleave', function() {
        mouse.x = null;
        mouse.y = null;
    });

    // Resize canvas
    function resizeCanvas() {
        const parent = canvas.parentElement;
        canvas.width = parent.offsetWidth;
        canvas.height = parent.offsetHeight;
        initParticles();
    }
    window.addEventListener('resize', resizeCanvas);
    
    // Set initial size
    canvas.width = canvas.parentElement.offsetWidth;
    canvas.height = canvas.parentElement.offsetHeight;

    class Particle {
        constructor(x, y, directionX, directionY, size, color) {
            this.x = x;
            this.y = y;
            this.directionX = directionX;
            this.directionY = directionY;
            this.size = size;
            this.color = color;
        }
        
        draw() {
            ctx.beginPath();
            ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2, false);
            ctx.fillStyle = this.color;
            ctx.fill();
        }
        
        update() {
            // Collision detection with bounds
            if (this.x > canvas.width || this.x < 0) {
                this.directionX = -this.directionX;
            }
            if (this.y > canvas.height || this.y < 0) {
                this.directionY = -this.directionY;
            }

            // Mouse interact
            if (mouse.x !== null && mouse.y !== null) {
                let dx = mouse.x - this.x;
                let dy = mouse.y - this.y;
                let distance = Math.sqrt(dx * dx + dy * dy);
                if (distance < mouse.radius + this.size) {
                    if (mouse.x < this.x && this.x < canvas.width - this.size * 10) {
                        this.x += 2.5;
                    }
                    if (mouse.x > this.x && this.x > this.size * 10) {
                        this.x -= 2.5;
                    }
                    if (mouse.y < this.y && this.y < canvas.height - this.size * 10) {
                        this.y += 2.5;
                    }
                    if (mouse.y > this.y && this.y > this.size * 10) {
                        this.y -= 2.5;
                    }
                }
            }

            // Move particle
            this.x += this.directionX;
            this.y += this.directionY;
            this.draw();
        }
    }

    function initParticles() {
        particlesArray = [];
        let numberOfParticles = (canvas.width * canvas.height) / 14000;
        numberOfParticles = Math.min(numberOfParticles, 85); // Cap to preserve CPU
        
        const themeColor = document.body.classList.contains('dark-theme') 
            ? 'rgba(99, 102, 241, 0.25)' 
            : 'rgba(99, 102, 241, 0.15)';

        for (let i = 0; i < numberOfParticles; i++) {
            let size = (Math.random() * 2) + 1;
            let x = (Math.random() * ((canvas.width - size * 2) - (size * 2)) + size * 2);
            let y = (Math.random() * ((canvas.height - size * 2) - (size * 2)) + size * 2);
            let directionX = (Math.random() * 0.4) - 0.2;
            let directionY = (Math.random() * 0.4) - 0.2;
            particlesArray.push(new Particle(x, y, directionX, directionY, size, themeColor));
        }
    }

    // Connect particles with lines
    function connect() {
        let opacityValue = 1;
        const maxDistance = 120;
        const lineThemeColor = document.body.classList.contains('dark-theme')
            ? 'rgba(99, 102, 241, '
            : 'rgba(99, 102, 241, ';

        for (let a = 0; a < particlesArray.length; a++) {
            for (let b = a; b < particlesArray.length; b++) {
                let dx = particlesArray[a].x - particlesArray[b].x;
                let dy = particlesArray[a].y - particlesArray[b].y;
                let distance = Math.sqrt(dx * dx + dy * dy);

                if (distance < maxDistance) {
                    opacityValue = 1 - (distance / maxDistance);
                    ctx.strokeStyle = lineThemeColor + opacityValue * 0.12 + ')';
                    ctx.lineWidth = 1;
                    ctx.beginPath();
                    ctx.moveTo(particlesArray[a].x, particlesArray[a].y);
                    ctx.lineTo(particlesArray[b].x, particlesArray[b].y);
                    ctx.stroke();
                }
            }
        }
    }

    // Animation Loop
    let animationFrameId;
    function animate() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        for (let i = 0; i < particlesArray.length; i++) {
            particlesArray[i].update();
        }
        connect();
        animationFrameId = requestAnimationFrame(animate);
    }

    // Performance Optimization: Only animate when visible in viewport
    const heroObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                animate();
            } else {
                cancelAnimationFrame(animationFrameId);
            }
        });
    }, { threshold: 0.05 });
    
    heroObserver.observe(canvas.parentElement);
    initParticles();
}





/*==================== PORTFOLIO FILTERS & MODALS ====================*/
// Project Modals Data
const PROJECT_MODAL_DETAILS = {
    'nyc-housing': {
        title: 'NYC Housing Price Prediction',
        subtitle: 'Python, Streamlit, Machine Learning',
        description: 'Led development of a predictive pricing tool utilizing a linear regression model optimized via statsmodels and scikit-learn. Achieved an 85% R² score on 10K+ New York City residential sales records.',
        highlights: [
            'Scraped and cleansed 10K+ property sale records resolving missing pricing and spatial dimensions.',
            'Engineered interactive Streamlit dashboard allowing brokers to enter housing location parameters and get real-time price reports.',
            'Optimized model parameters using grid search validation techniques.'
        ]
    },
    'used-car': {
        title: 'Used Car Price Prediction',
        subtitle: 'Python, Gradient Boosting, Streamlit',
        description: 'Engineered a gradient-boosted price prediction framework utilizing a dataset of 50K+ vehicle sales listings to aggregate pricing metrics. Achieved an 18% improvement in Mean Absolute Error over standard baseline models.',
        highlights: [
            'Cleaned and processed heavy 50K+ listing datasets containing multi-attribute metadata variables.',
            'Deployed gradient boosting (XGBoost/LightGBM) to forecast pricing curves based on year, mileage, and vehicle attributes.',
            'Created responsive Streamlit sliders for users to toggle vehicle attributes and instantly predict price valuations.'
        ]
    },
    'workout-builder': {
        title: 'AI-Powered Workout Builder',
        subtitle: 'Python, OpenAI API, Prompt Engineering',
        description: 'Created a personal training setup leveraging generative AI. Deployed custom prompt sequences to generate individualized fitness routines based on user-selected goals in under 60 seconds.',
        highlights: [
            'Structured precise, structured prompt chains leveraging OpenAI API integrations.',
            'Built functional interfaces permitting user selection of parameters like days-per-week, training styles, and recovery ratios.',
            'Designed formatting layers returning clean, markdown-parseable training templates.'
        ]
    }
};

const portfolioFilters = document.querySelectorAll('.portfolio__filter-btn');
const portfolioGridCards = document.querySelectorAll('#projectsGrid .portfolio__card');

if (portfolioFilters && portfolioFilters.length > 0) {
    portfolioFilters.forEach(btn => {
        btn.addEventListener('click', () => {
            portfolioFilters.forEach(f => f.classList.remove('active-filter'));
            btn.classList.add('active-filter');
            
            const filterValue = btn.getAttribute('data-filter');
            
            portfolioGridCards.forEach(card => {
                const cardCategory = card.getAttribute('data-category');
                
                if (filterValue === 'all' || cardCategory === filterValue) {
                    card.style.display = 'block';
                    gsap.fromTo(card, { opacity: 0, y: 15 }, { opacity: 1, y: 0, duration: 0.4 });
                } else {
                    card.style.display = 'none';
                }
            });
        });
    });
}

const projectModal = document.getElementById('projectModal');
const modalClose = document.getElementById('modalClose');
const modalContentBody = document.getElementById('modalContentBody');

function openProjectModal(id) {
    if (!projectModal || !modalContentBody || !PROJECT_MODAL_DETAILS[id]) return;
    
    const details = PROJECT_MODAL_DETAILS[id];
    
    let highlightsHtml = '';
    details.highlights.forEach(li => {
        highlightsHtml += `<li>${li}</li>`;
    });
    
    modalContentBody.innerHTML = `
        <h2 class="modal__title">${details.title}</h2>
        <span class="modal__subtitle">${details.subtitle}</span>
        <p class="modal__description">${details.description}</p>
        <h3 class="experience__title" style="margin-bottom: 0.75rem; font-size: var(--normal-font-size);">Key Deliverables:</h3>
        <ul class="modal__highlights">${highlightsHtml}</ul>
    `;
    
    projectModal.classList.add('active-modal');
    document.body.style.overflow = 'hidden';
}

function closeProjectModal() {
    if (!projectModal) return;
    projectModal.classList.remove('active-modal');
    document.body.style.overflow = 'initial';
}

if (modalClose) {
    modalClose.addEventListener('click', closeProjectModal);
}

if (projectModal) {
    projectModal.addEventListener('click', (e) => {
        if (e.target === projectModal) {
            closeProjectModal();
        }
    });
}

// Close modal on Escape key press
window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
        closeProjectModal();
    }
});

/*==================== TOAST NOTIFICATIONS ====================*/
function showToast(message, type = 'info', duration = 3000) {
    const container = document.getElementById('toastContainer');
    if (!container) return;
    
    const toast = document.createElement('div');
    toast.className = `toast toast--${type} glass-card`;
    
    let iconClass = 'uil uil-info-circle';
    if (type === 'success') iconClass = 'uil uil-check-circle';
    if (type === 'error') iconClass = 'uil uil-exclamation-triangle';
    
    toast.innerHTML = `
        <i class="${iconClass} toast__icon"></i>
        <span>${message}</span>
    `;
    
    container.appendChild(toast);
    
    // Trigger entrance animation
    setTimeout(() => {
        toast.classList.add('active-toast');
    }, 10);
    
    // Auto-remove toast
    setTimeout(() => {
        toast.classList.remove('active-toast');
        setTimeout(() => {
            toast.remove();
        }, 400);
    }, duration);
}

/*==================== CONTACT FORM SUBMISSION ====================*/
const contactForm = document.getElementById('contactForm');

if (contactForm) {
    contactForm.addEventListener('submit', function(e) {
        e.preventDefault();

        const name = document.getElementById('formName').value;
        const email = document.getElementById('formEmail').value;
        const message = document.getElementById('formMessage').value;

        // Basic verification
        if (name.trim() === '' || email.trim() === '' || message.trim() === '') {
            showToast('Please fill in all fields before submitting', 'error');
            return;
        }

        const submitBtn = contactForm.querySelector('button[type="submit"]');
        const originalBtnText = submitBtn.innerHTML;
        
        // Show Loading State
        submitBtn.innerHTML = 'Sending... <i class="fa-solid fa-spinner fa-spin"></i>';
        submitBtn.disabled = true;

        setTimeout(() => {
            // Restore button state
            submitBtn.innerHTML = originalBtnText;
            submitBtn.disabled = false;
            
            showToast(`Thank you, ${name}! Your message was simulated successfully.`, 'success', 4000);
            
            // Log local copy (simulating backend submission)
            console.log(`[Form Simulation Submit] Name: ${name}, Email: ${email}, Message: ${message}`);
            
            // Reset Form
            contactForm.reset();
            
        }, 1200);
    });
}

/*==================== THEME TOGGLE UPDATE EVENT ====================*/
const themeToggle = document.getElementById('themeToggle');
const bodyElement = document.body;

// Apply saved theme state
const currentTheme = localStorage.getItem('theme') || 'light';
if (currentTheme === 'dark') {
    bodyElement.classList.add('dark-theme');
    if (themeToggle) themeToggle.innerHTML = '<i class="uil uil-sun"></i>';
} else {
    bodyElement.classList.remove('dark-theme');
    if (themeToggle) themeToggle.innerHTML = '<i class="uil uil-moon"></i>';
}

if (themeToggle) {
    themeToggle.addEventListener('click', () => {
        bodyElement.classList.toggle('dark-theme');
        const isDark = bodyElement.classList.contains('dark-theme');
        localStorage.setItem('theme', isDark ? 'dark' : 'light');
        themeToggle.innerHTML = isDark ? '<i class="uil uil-sun"></i>' : '<i class="uil uil-moon"></i>';
        
        // Trigger particles updates
        const canvasObj = document.getElementById('heroCanvas');
        if (canvasObj && typeof initParticles === 'function') {
            initParticles();
        }
        

        
        showToast(`Theme switched to ${isDark ? 'Dark' : 'Light'} Mode`, 'info', 1800);
    });
}

/*==================== INTERSECTION OBSERVER FOR TRANSITIONS ====================*/
const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            gsap.to(entry.target, { opacity: 1, y: 0, duration: 0.6, ease: 'power2.out' });
        }
    });
}, { threshold: 0.1 });

document.querySelectorAll('.section').forEach(section => {
    section.style.opacity = '0';
    section.style.transform = 'translateY(30px)';
    revealObserver.observe(section);
});