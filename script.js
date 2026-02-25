// ========================================
// La Lorraine Hôtel - JavaScript
// ========================================

document.addEventListener('DOMContentLoaded', function() {
    
    // Mobile Menu Toggle
    const hamburger = document.querySelector('.hamburger');
    const navLinks = document.querySelector('.nav-links');
    
    if (hamburger) {
        hamburger.addEventListener('click', function() {
            navLinks.classList.toggle('active');
            
            // Animate hamburger
            this.classList.toggle('active');
        });
    }
    
    // Close mobile menu when clicking on a link
    const navLinksItems = document.querySelectorAll('.nav-links a');
    navLinksItems.forEach(link => {
        link.addEventListener('click', function() {
            if (navLinks.classList.contains('active')) {
                navLinks.classList.remove('active');
                hamburger.classList.remove('active');
            }
        });
    });
    
    // Navbar scroll effect
    const navbar = document.querySelector('.navbar');
    window.addEventListener('scroll', function() {
        if (window.scrollY > 50) {
            navbar.style.boxShadow = '0 5px 20px rgba(0, 0, 0, 0.2)';
        } else {
            navbar.style.boxShadow = '0 5px 20px rgba(0, 0, 0, 0.1)';
        }
    });
    
    // Smooth scroll for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            const href = this.getAttribute('href');
            if (href !== '#') {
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
    
    // Form submission handling
    const contactForm = document.getElementById('contactForm');
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Get form data
            const formData = new FormData(this);
            const data = Object.fromEntries(formData.entries());
            
            // Show success message (in production, this would send to a server)
            alert('Merci pour votre message! Nous vous contacterons bientôt.');
            
            // Reset form
            this.reset();
        });
    }
    
    // Gallery lightbox effect (simple version)
    const galleryItems = document.querySelectorAll('.gallery-item img');
    galleryItems.forEach(item => {
        item.addEventListener('click', function() {
            // In production, this would open a lightbox
            // For now, we'll just show an alert
            console.log('Image clicked:', this.src);
        });
    });
    
    // Add animation on scroll for elements
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);
    
    // Observe service cards and room cards for animation
    const animatedElements = document.querySelectorAll('.service-card, .room-card, .menu-item, .gallery-item');
    animatedElements.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(20px)';
        el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(el);
    });
    
    // Room booking button - scroll to contact form
    const bookButtons = document.querySelectorAll('.room-detail .btn');
    bookButtons.forEach(btn => {
        btn.addEventListener('click', function(e) {
            // Only prevent default if it's a reservation button on rooms page
            if (window.location.pathname.includes('chambres.html')) {
                e.preventDefault();
                const contactForm = document.getElementById('contactForm');
                if (contactForm) {
                    // Scroll to contact form
                    contactForm.scrollIntoView({ behavior: 'smooth' });
                    // Focus on subject select
                    document.getElementById('subject').value = 'reservation';
                }
            }
        });
    });
    
    // Set current year in footer
    const footerYear = document.querySelector('.footer-bottom p');
    if (footerYear) {
        const currentYear = new Date().getFullYear();
        footerYear.textContent = `© ${currentYear} La Lorraine Hôtel. Tous droits réservés.`;
    }
});

// Add CSS for animated elements
const style = document.createElement('style');
style.textContent = `
    .service-card, .room-card, .menu-item, .gallery-item {
        will-change: opacity, transform;
    }
`;
document.head.appendChild(style);
