// Mobile Navigation Toggle
const navToggle = document.getElementById('nav-toggle');
const navMenu = document.getElementById('nav-menu');

if (navToggle && navMenu) {
    navToggle.addEventListener('click', () => {
        navMenu.classList.toggle('active');
        navToggle.classList.toggle('active');
    });
}

// Close mobile menu when clicking on a link
document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', () => {
        if (navMenu && navToggle) {
            navMenu.classList.remove('active');
            navToggle.classList.remove('active');
        }
    });
});

// Smooth scrolling for navigation links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        const href = this.getAttribute('href');
        if (href === '#' || href === '') return;
        
        const target = document.querySelector(href);
        if (target) {
            e.preventDefault();
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// Navbar background change on scroll
window.addEventListener('scroll', () => {
    const navbar = document.querySelector('.navbar');
    if (!navbar) return;
    
    if (window.scrollY > 60) {
        navbar.style.background = 'rgba(17, 24, 39, 0.92)';
        navbar.style.backdropFilter = 'blur(20px)';
        navbar.style.borderBottom = '1px solid rgba(255, 255, 255, 0.15)';
        navbar.style.boxShadow = '0 10px 30px rgba(0, 0, 0, 0.25)';
    } else {
        navbar.style.background = 'rgba(255, 255, 255, 0.1)';
        navbar.style.backdropFilter = 'blur(20px)';
        navbar.style.borderBottom = '1px solid rgba(255, 255, 255, 0.2)';
        navbar.style.boxShadow = 'none';
    }
});

// Active navigation link highlighting
window.addEventListener('scroll', () => {
    const sections = document.querySelectorAll('section');
    const navLinks = document.querySelectorAll('.nav-link');
    
    let current = '';
    const scrollYPos = window.scrollY;
    
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        if (scrollYPos >= (sectionTop - 220)) {
            current = section.getAttribute('id');
        }
    });

    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === `#${current}`) {
            link.classList.add('active');
        }
    });
});

// Project Category Filtering
document.addEventListener('DOMContentLoaded', () => {
    const filterButtons = document.querySelectorAll('.filter-btn');
    const projectCards = document.querySelectorAll('.project-card');

    if (filterButtons.length && projectCards.length) {
        filterButtons.forEach(button => {
            button.addEventListener('click', () => {
                // Toggle active state
                filterButtons.forEach(btn => btn.classList.remove('active'));
                button.classList.add('active');

                const filterValue = button.getAttribute('data-filter');

                projectCards.forEach(card => {
                    const cardCategory = card.getAttribute('data-category') || '';
                    if (filterValue === 'all' || cardCategory.includes(filterValue)) {
                        card.classList.remove('hide-project');
                        // Trigger subtle fade-in
                        card.style.animation = 'none';
                        card.offsetHeight; // trigger reflow
                        card.style.animation = 'fadeIn 0.5s ease-out';
                    } else {
                        card.classList.add('hide-project');
                    }
                });
            });
        });
    }
});

// Contact form handling with real email delivery
const contactForm = document.getElementById('contact-form') || document.querySelector('.contact-form');
const submitBtn = document.getElementById('contact-submit-btn');
const formStatus = document.getElementById('form-status');

if (contactForm) {
    contactForm.addEventListener('submit', async function(e) {
        e.preventDefault();
        
        const nameInput = document.getElementById('name');
        const emailInput = document.getElementById('email');
        const phoneInput = document.getElementById('phone');
        const inquiryTypeInput = document.getElementById('inquiry-type');
        const budgetInput = document.getElementById('budget');
        const subjectInput = document.getElementById('subject');
        const messageInput = document.getElementById('message');

        const name = nameInput ? nameInput.value.trim() : '';
        const email = emailInput ? emailInput.value.trim() : '';
        const phone = phoneInput ? phoneInput.value.trim() : 'Not provided';
        const inquiryType = inquiryTypeInput ? inquiryTypeInput.value : 'General Inquiry';
        const budget = budgetInput ? budgetInput.value : 'Not specified';
        const subject = subjectInput ? subjectInput.value.trim() : '';
        const message = messageInput ? messageInput.value.trim() : '';
        
        // Simple validation
        if (!name || !email || !subject || !message) {
            showNotification('Please fill in all required fields (*)', 'error');
            return;
        }
        
        // Email validation
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(email)) {
            showNotification('Please enter a valid email address', 'error');
            return;
        }

        // Button loading state
        const originalBtnHtml = submitBtn ? submitBtn.innerHTML : 'Send Message';
        if (submitBtn) {
            submitBtn.disabled = true;
            submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Delivering to Aditya...';
        }

        if (formStatus) {
            formStatus.style.display = 'none';
            formStatus.className = 'form-submit-status';
            formStatus.innerHTML = '';
        }

        const payload = {
            name: name,
            email: email,
            phone: phone,
            inquiry_type: inquiryType,
            budget: budget,
            subject: subject,
            message: message,
            _subject: `New Requirement: ${inquiryType} from ${name}`,
            _template: 'table',
            _captcha: 'false',
            _autoresponse: `Hi ${name},\n\nThank you for reaching out to Aditya Pandey (Mobile App Developer). I have received your project requirements regarding "${inquiryType}".\n\nI will review your message and get back to you shortly.\n\nBest regards,\nAditya Pandey\nMobile App Developer (Flutter)\nEmail: aditya15152424@gmail.com\nPhone: +91 9450291903\nLinkedIn: https://www.linkedin.com/in/aditya-pandey-3a66a11b6/`
        };

        try {
            const response = await fetch('https://formsubmit.co/ajax/aditya15152424@gmail.com', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'Accept': 'application/json'
                },
                body: JSON.stringify(payload)
            });

            const data = await response.json();

            if (response.ok && (data.success === 'true' || data.success === true)) {
                if (formStatus) {
                    formStatus.className = 'form-submit-status success';
                    formStatus.innerHTML = `
                        <i class="fas fa-check-circle fa-2x" style="color: #34d399; flex-shrink: 0;"></i>
                        <div>
                            <strong>Requirements Sent Successfully!</strong><br>
                            Your project details have been sent directly to Aditya's inbox (<code>aditya15152424@gmail.com</code>). Aditya will review your requirements and get back to you soon.
                        </div>
                    `;
                    formStatus.style.display = 'flex';
                }
                showNotification('Your requirements have been sent to Aditya!', 'success');
                contactForm.reset();
            } else if (data.message && data.message.includes('Activation')) {
                // FormSubmit initial activation link notice
                if (formStatus) {
                    formStatus.className = 'form-submit-status success';
                    formStatus.innerHTML = `
                        <i class="fas fa-info-circle fa-2x" style="color: #60a5fa; flex-shrink: 0;"></i>
                        <div>
                            <strong>Form Submitted!</strong><br>
                            An initial activation link was sent to <code>aditya15152424@gmail.com</code>. Once confirmed, all submissions arrive in your inbox automatically!
                        </div>
                    `;
                    formStatus.style.display = 'flex';
                }
                showNotification('Submission sent! Please check aditya15152424@gmail.com to activate.', 'info');
                contactForm.reset();
            } else {
                throw new Error(data.message || 'Submission failed');
            }
        } catch (error) {
            console.error('Submission error:', error);
            const mailtoUrl = `mailto:aditya15152424@gmail.com?subject=${encodeURIComponent('Inquiry: ' + inquiryType + ' - ' + name)}&body=${encodeURIComponent('Name: ' + name + '\nEmail: ' + email + '\nPhone: ' + phone + '\nInquiry Type: ' + inquiryType + '\nBudget/Timeline: ' + budget + '\n\nProject Requirements:\n' + message)}`;
            
            if (formStatus) {
                formStatus.className = 'form-submit-status error';
                formStatus.innerHTML = `
                    <i class="fas fa-envelope-open-text fa-2x" style="color: #fbbf24; flex-shrink: 0;"></i>
                    <div>
                        <strong>Alternative Send Options:</strong><br>
                        Network blocked automated delivery. <a href="${mailtoUrl}" style="color: #fbbf24; text-decoration: underline; font-weight: 700;">Click here to send directly via Email</a>, or message Aditya on <a href="https://wa.me/919450291903" target="_blank" style="color: #34d399; text-decoration: underline; font-weight: 700;">WhatsApp (+91 9450291903)</a>.
                    </div>
                `;
                formStatus.style.display = 'flex';
            }
            showNotification('Could not connect to service. Please use WhatsApp or Email directly.', 'error');
        } finally {
            if (submitBtn) {
                submitBtn.disabled = false;
                submitBtn.innerHTML = originalBtnHtml;
            }
        }
    });
}

// Notification system
function showNotification(message, type = 'info') {
    const existingNotification = document.querySelector('.notification');
    if (existingNotification) {
        existingNotification.remove();
    }
    
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.innerHTML = `
        <div class="notification-content">
            <span class="notification-message">${message}</span>
            <button class="notification-close" aria-label="Close message">&times;</button>
        </div>
    `;
    
    notification.style.cssText = `
        position: fixed;
        top: 25px;
        right: 25px;
        background: ${type === 'success' ? '#10b981' : type === 'error' ? '#ef4444' : '#3b82f6'};
        color: white;
        padding: 1rem 1.5rem;
        border-radius: 12px;
        box-shadow: 0 10px 25px rgba(0, 0, 0, 0.25);
        z-index: 10000;
        transform: translateX(120%);
        transition: transform 0.3s cubic-bezier(0.4, 0, 0.2, 1);
        max-width: 420px;
        font-family: inherit;
        font-weight: 500;
    `;
    
    notification.querySelector('.notification-content').style.cssText = `
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 1rem;
    `;
    
    notification.querySelector('.notification-close').style.cssText = `
        background: none;
        border: none;
        color: white;
        font-size: 1.5rem;
        cursor: pointer;
        padding: 0;
        line-height: 1;
    `;
    
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.style.transform = 'translateX(0)';
    }, 50);
    
    notification.querySelector('.notification-close').addEventListener('click', () => {
        notification.style.transform = 'translateX(120%)';
        setTimeout(() => notification.remove(), 300);
    });
    
    setTimeout(() => {
        if (notification.parentNode) {
            notification.style.transform = 'translateX(120%)';
            setTimeout(() => notification.remove(), 300);
        }
    }, 5000);
}

// Intersection Observer for scroll animations
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -40px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('animated');
        }
    });
}, observerOptions);

document.addEventListener('DOMContentLoaded', () => {
    const animateElements = document.querySelectorAll('.project-card, .skill-category, .stat, .about-text, .about-image, .contact-item');
    
    animateElements.forEach((el, index) => {
        el.classList.add('animate-on-scroll');
        el.style.transitionDelay = `${(index % 4) * 0.08}s`;
        observer.observe(el);
    });
});

// Interactive Project Card Hover / 3D Tilt
document.addEventListener('DOMContentLoaded', () => {
    const projectCards = document.querySelectorAll('.project-card');
    
    projectCards.forEach(card => {
        card.addEventListener('mousemove', (e) => {
            const rect = card.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            
            const centerX = rect.width / 2;
            const centerY = rect.height / 2;
            
            const rotateX = ((y - centerY) / centerY) * -5;
            const rotateY = ((x - centerX) / centerX) * 5;
            
            card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-8px)`;
        });
        
        card.addEventListener('mouseleave', () => {
            card.style.transform = '';
        });
    });
});

// Add loading animation
window.addEventListener('load', () => {
    document.body.classList.add('loaded');
});
