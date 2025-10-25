document.addEventListener('DOMContentLoaded', function() {
    // Initialize all components
    initNavigation();
    initTestimonialSlider();
    initDestinationSlider();
    initFormValidation();
    initScrollAnimation();
    initDatePickers();
});

/**
 * Mobile Navigation Toggle
 */
function initNavigation() {
    const hamburger = document.querySelector('.hamburger');
    const navMenu = document.querySelector('.nav-menu');
    const navLinks = document.querySelectorAll('.nav-menu a');
    const header = document.getElementById('header');

    // Toggle mobile menu
    if (hamburger) {
        hamburger.addEventListener('click', function() {
            hamburger.classList.toggle('active');
            navMenu.classList.toggle('active');
        });
    }

    // Close mobile menu when clicking on a nav link
    navLinks.forEach(link => {
        link.addEventListener('click', function() {
            hamburger.classList.remove('active');
            navMenu.classList.remove('active');
        });
    });

    // Change header background on scroll
    window.addEventListener('scroll', function() {
        if (window.scrollY > 50) {
            header.style.backgroundColor = 'rgba(255, 255, 255, 0.95)';
            header.style.boxShadow = '0 2px 10px rgba(0, 0, 0, 0.1)';
        } else {
            header.style.backgroundColor = 'rgba(255, 255, 255, 0.95)';
            header.style.boxShadow = '0 2px 10px rgba(0, 0, 0, 0.1)';
        }
    });

    // Active link highlighting
    const sections = document.querySelectorAll('section[id]');
    
    window.addEventListener('scroll', function() {
        let current = '';
        
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            
            if (pageYOffset >= (sectionTop - 200)) {
                current = section.getAttribute('id');
            }
        });
        
        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href').substring(1) === current) {
                link.classList.add('active');
            }
        });
    });
}

/**
 * Testimonial Slider
 */
function initTestimonialSlider() {
    const testimonialSlider = document.querySelector('.testimonial-slider');
    const testimonialCards = document.querySelectorAll('.testimonial-card');
    const prevBtn = document.querySelector('.prev-btn');
    const nextBtn = document.querySelector('.next-btn');
    const dots = document.querySelectorAll('.dot');
    
    if (!testimonialSlider || testimonialCards.length === 0) return;
    
    let currentIndex = 0;
    const cardWidth = testimonialCards[0].offsetWidth;
    
    // Initialize slider
    updateSlider();
    
    // Previous button click
    if (prevBtn) {
        prevBtn.addEventListener('click', function() {
            currentIndex = (currentIndex > 0) ? currentIndex - 1 : testimonialCards.length - 1;
            updateSlider();
        });
    }
    
    // Next button click
    if (nextBtn) {
        nextBtn.addEventListener('click', function() {
            currentIndex = (currentIndex < testimonialCards.length - 1) ? currentIndex + 1 : 0;
            updateSlider();
        });
    }
    
    // Dot navigation
    dots.forEach((dot, index) => {
        dot.addEventListener('click', function() {
            currentIndex = index;
            updateSlider();
        });
    });
    
    // Auto slide every 5 seconds
    setInterval(function() {
        currentIndex = (currentIndex < testimonialCards.length - 1) ? currentIndex + 1 : 0;
        updateSlider();
    }, 5000);
    
    // Update slider position and active dot
    function updateSlider() {
        testimonialSlider.style.transform = `translateX(-${currentIndex * 100}%)`;
        
        dots.forEach((dot, index) => {
            dot.classList.toggle('active', index === currentIndex);
        });
    }
}

/**
 * Destination Slider (Horizontal Scroll)
 */
function initDestinationSlider() {
    const slider = document.querySelector('.destination-slider');
    if (!slider) return;
    
    let isDown = false;
    let startX;
    let scrollLeft;
    
    slider.addEventListener('mousedown', (e) => {
        isDown = true;
        slider.classList.add('active');
        startX = e.pageX - slider.offsetLeft;
        scrollLeft = slider.scrollLeft;
    });
    
    slider.addEventListener('mouseleave', () => {
        isDown = false;
        slider.classList.remove('active');
    });
    
    slider.addEventListener('mouseup', () => {
        isDown = false;
        slider.classList.remove('active');
    });
    
    slider.addEventListener('mousemove', (e) => {
        if (!isDown) return;
        e.preventDefault();
        const x = e.pageX - slider.offsetLeft;
        const walk = (x - startX) * 2; // Scroll speed
        slider.scrollLeft = scrollLeft - walk;
    });
}

/**
 * Form Validation
 */
function initFormValidation() {
    const contactForm = document.getElementById('contactForm');
    const searchForm = document.querySelector('.search-form');
    
    // Contact form validation
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Get form fields
            const name = document.getElementById('name');
            const email = document.getElementById('email');
            const subject = document.getElementById('subject');
            const message = document.getElementById('message');
            
            // Simple validation
            let isValid = true;
            
            if (name.value.trim() === '') {
                showError(name, 'Name is required');
                isValid = false;
            } else {
                removeError(name);
            }
            
            if (email.value.trim() === '') {
                showError(email, 'Email is required');
                isValid = false;
            } else if (!isValidEmail(email.value)) {
                showError(email, 'Please enter a valid email');
                isValid = false;
            } else {
                removeError(email);
            }
            
            if (subject.value.trim() === '') {
                showError(subject, 'Subject is required');
                isValid = false;
            } else {
                removeError(subject);
            }
            
            if (message.value.trim() === '') {
                showError(message, 'Message is required');
                isValid = false;
            } else {
                removeError(message);
            }
            
            // If form is valid, submit it (or show success message)
            if (isValid) {
                // In a real application, you would send the form data to a server
                // For this demo, we'll just show a success message
                contactForm.innerHTML = `
                    <div class="success-message">
                        <i class="fas fa-check-circle"></i>
                        <h3>Thank You!</h3>
                        <p>Your message has been sent successfully. We'll get back to you soon!</p>
                    </div>
                `;
            }
        });
    }
    
    // Search form validation
    if (searchForm) {
        searchForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const destination = document.getElementById('destination');
            const checkIn = document.getElementById('check-in');
            const checkOut = document.getElementById('check-out');
            
            let isValid = true;
            
            if (destination.value.trim() === '') {
                showError(destination, 'Please enter a destination');
                isValid = false;
            } else {
                removeError(destination);
            }
            
            if (checkIn.value === '') {
                showError(checkIn, 'Please select a check-in date');
                isValid = false;
            } else {
                removeError(checkIn);
            }
            
            if (checkOut.value === '') {
                showError(checkOut, 'Please select a check-out date');
                isValid = false;
            } else if (new Date(checkOut.value) <= new Date(checkIn.value)) {
                showError(checkOut, 'Check-out date must be after check-in date');
                isValid = false;
            } else {
                removeError(checkOut);
            }
            
            if (isValid) {
                // In a real application, you would redirect to a search results page
                // For this demo, we'll just show an alert
                alert('Search submitted! In a real application, you would be redirected to search results.');
            }
        });
    }
    
    // Helper functions for form validation
    function showError(input, message) {
        const formGroup = input.parentElement;
        const errorElement = document.createElement('div');
        errorElement.className = 'error-message';
        errorElement.textContent = message;
        
        // Remove any existing error message
        removeError(input);
        
        // Add the error class and message
        formGroup.classList.add('error');
        formGroup.appendChild(errorElement);
    }
    
    function removeError(input) {
        const formGroup = input.parentElement;
        const errorElement = formGroup.querySelector('.error-message');
        
        formGroup.classList.remove('error');
        if (errorElement) {
            errorElement.remove();
        }
    }
    
    function isValidEmail(email) {
        const re = /^(([^<>()\[\]\\.,;:\s@"]+(\.[^<>()\[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/;
        return re.test(String(email).toLowerCase());
    }
}

/**
 * Scroll Animation
 */
function initScrollAnimation() {
    const elements = document.querySelectorAll('.section-header, .destination-card, .package-card, .about-content, .testimonial-card, .contact-card');
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animate');
                observer.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.1
    });
    
    elements.forEach(element => {
        observer.observe(element);
    });
    
    // Add animation class to elements
    document.head.insertAdjacentHTML('beforeend', `
        <style>
            .section-header, .destination-card, .package-card, .about-content, .testimonial-card, .contact-card {
                opacity: 0;
                transform: translateY(30px);
                transition: opacity 0.6s ease, transform 0.6s ease;
            }
            .section-header.animate, .destination-card.animate, .package-card.animate, .about-content.animate, .testimonial-card.animate, .contact-card.animate {
                opacity: 1;
                transform: translateY(0);
            }
            .destination-card:nth-child(2), .package-card:nth-child(2), .contact-card:nth-child(2) {
                transition-delay: 0.2s;
            }
            .destination-card:nth-child(3), .package-card:nth-child(3), .contact-card:nth-child(3) {
                transition-delay: 0.4s;
            }
            .destination-card:nth-child(4), .package-card:nth-child(4), .contact-card:nth-child(4) {
                transition-delay: 0.6s;
            }
        </style>
    `);
}

/**
 * Date Pickers Configuration
 */
function initDatePickers() {
    const checkInDate = document.getElementById('check-in');
    const checkOutDate = document.getElementById('check-out');
    
    if (checkInDate && checkOutDate) {
        // Set minimum date to today
        const today = new Date();
        const yyyy = today.getFullYear();
        const mm = String(today.getMonth() + 1).padStart(2, '0');
        const dd = String(today.getDate()).padStart(2, '0');
        const formattedToday = `${yyyy}-${mm}-${dd}`;
        
        checkInDate.setAttribute('min', formattedToday);
        
        // Update check-out min date when check-in changes
        checkInDate.addEventListener('change', function() {
            checkOutDate.setAttribute('min', checkInDate.value);
            
            // If check-out date is before check-in date, reset it
            if (checkOutDate.value && new Date(checkOutDate.value) <= new Date(checkInDate.value)) {
                checkOutDate.value = '';
            }
        });
    }
}

/**
 * Newsletter Subscription
 */
document.addEventListener('DOMContentLoaded', function() {
    const newsletterForm = document.querySelector('.newsletter-form');
    const footerSubscribe = document.querySelector('.footer-subscribe');
    
    if (newsletterForm) {
        newsletterForm.addEventListener('submit', function(e) {
            e.preventDefault();
            const emailInput = this.querySelector('input[type="email"]');
            
            if (emailInput.value.trim() === '') {
                alert('Please enter your email address');
                return;
            }
            
            // In a real application, you would send this to a server
            // For this demo, we'll just show a success message
            const formContainer = this.parentElement;
            formContainer.innerHTML = `
                <div class="success-message">
                    <i class="fas fa-check-circle"></i>
                    <p>Thank you for subscribing to our newsletter!</p>
                </div>
            `;
        });
    }
    
    if (footerSubscribe) {
        footerSubscribe.addEventListener('submit', function(e) {
            e.preventDefault();
            const emailInput = this.querySelector('input[type="email"]');
            
            if (emailInput.value.trim() === '') {
                alert('Please enter your email address');
                return;
            }
            
            // In a real application, you would send this to a server
            // For this demo, we'll just show a success message
            this.innerHTML = `
                <div class="success-message">
                    <p>Thank you for subscribing!</p>
                </div>
            `;
        });
    }
});

/**
 * Smooth Scroll for Navigation Links
 */
document.addEventListener('DOMContentLoaded', function() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;
            
            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                const headerHeight = document.getElementById('header').offsetHeight;
                const targetPosition = targetElement.getBoundingClientRect().top + window.pageYOffset - headerHeight;
                
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });
});

/**
 * Booking Button Actions
 */
document.addEventListener('DOMContentLoaded', function() {
    const bookButtons = document.querySelectorAll('.btn-primary');
    
    bookButtons.forEach(button => {
        if (button.textContent.includes('Book Now')) {
            button.addEventListener('click', function(e) {
                e.preventDefault();
                
                // Scroll to contact form
                const contactSection = document.getElementById('contact');
                if (contactSection) {
                    const headerHeight = document.getElementById('header').offsetHeight;
                    const targetPosition = contactSection.getBoundingClientRect().top + window.pageYOffset - headerHeight;
                    
                    window.scrollTo({
                        top: targetPosition,
                        behavior: 'smooth'
                    });
                    
                    // Optional: Add a message to the contact form
                    const subjectField = document.getElementById('subject');
                    if (subjectField) {
                        // Get the package name from the closest heading
                        const packageCard = this.closest('.package-card');
                        if (packageCard) {
                            const packageName = packageCard.querySelector('h3').textContent;
                            subjectField.value = `Booking Inquiry: ${packageName}`;
                        } else {
                            subjectField.value = 'Booking Inquiry';
                        }
                    }
                }
            });
        }
    });
});
/**
 * Destination Card Click Event
 */
document.addEventListener('DOMContentLoaded', function() {
    const destinationCards = document.querySelectorAll('.destination-card');

    destinationCards.forEach(card => {
        card.addEventListener('click', function() {
            const destinationName = this.querySelector('h3').textContent;
            const destinationImage = this.querySelector('img').src;

            // Open a modal or a new page with the destination details
            openDestinationModal(destinationName, destinationImage);
        });
    });
});
function openDestinationModal(name, image) {
    const modal = document.createElement('div');
    modal.className = 'destination-modal';
    modal.innerHTML = `
        <div class="modal-content">
            <span class="close">&times;</span>
            <h2>${name}</h2>
            <img src="${image}" alt="${name}">
            <p>Explore the beauty of ${name} with our exclusive packages!</p>
        </div>
    `;
    
    document.body.appendChild(modal);
    
    // Close modal on click
    modal.querySelector('.close').addEventListener('click', function() {
        document.body.removeChild(modal);
    });
    
    // Close modal on outside click
    window.addEventListener('click', function(event) {
        if (event.target === modal) {
            document.body.removeChild(modal);
        }
    });
}
/**
 * Package Card Click Event
 */
document.addEventListener('DOMContentLoaded', function() {
    const packageCards = document.querySelectorAll('.package-card');

    packageCards.forEach(card => {
        card.addEventListener('click', function() {
            const packageName = this.querySelector('h3').textContent;
            const packageImage = this.querySelector('img').src;

            // Open a modal or a new page with the package details
            openPackageModal(packageName, packageImage);
        });
    });
});
function openPackageModal(name, image) {
    const modal = document.createElement('div');
    modal.className = 'package-modal';
    modal.innerHTML = `
        <div class="modal-content">
            <span class="close">&times;</span>
            <h2>${name}</h2>
            <img src="${image}" alt="${name}">
            <p>Discover the amazing features of our ${name} package!</p>
        </div>
    `;
    
    document.body.appendChild(modal);
    
    // Close modal on click
    modal.querySelector('.close').addEventListener('click', function() {
        document.body.removeChild(modal);
    });
    
    // Close modal on outside click
    window.addEventListener('click', function(event) {
        if (event.target === modal) {
            document.body.removeChild(modal);
        }
    });
}
/**
 * Smooth Scroll to Section
 */
document.addEventListener('DOMContentLoaded', function() {
    const scrollLinks = document.querySelectorAll('a[href^="#"]');

    scrollLinks.forEach(link => {
        link.addEventListener('click', function(event) {
            event.preventDefault();

            const targetId = this.getAttribute('href');
            const targetSection = document.querySelector(targetId);

            if (targetSection) {
                const targetPosition = targetSection.offsetTop;

                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });
});
/**
 * Date Picker Initialization
 */
document.addEventListener('DOMContentLoaded', function() {
    const dateInputs = document.querySelectorAll('input[type="date"]');

    dateInputs.forEach(input => {
        input.addEventListener('focus', function() {
            this.setAttribute('type', 'date');
        });
    });
});
/**
 * Initialize Date Pickers
 */
document.addEventListener('DOMContentLoaded', function() {
    const dateInputs = document.querySelectorAll('input[type="date"]');

    dateInputs.forEach(input => {
        input.addEventListener('focus', function() {
            this.setAttribute('type', 'date');
        });
    });
});
/**
 * Initialize Date Pickers
 */