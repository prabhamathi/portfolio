
/*const container=document.querySelectorAll("second_div")
const buttons=document.querySelectorAll(".bt")
const text_list=["first","second","third"]
let index=0
buttons.forEach( (btn)=>{
    btn.addEventListener("click",()=>{
        if(btn.classList.contains("one")){/*
            /*container.style.backgroundImage=`url("./assets/${text_list[first]}.jpg")`*/
        /* }else if(btn.classList.contains("two")){
            index=1
        }else if(btn.classList.contains("three")){
            index=2
        }
    })
})*/
document.addEventListener('DOMContentLoaded', () => {
let currentSlideIndex = 0;
    let autoplayInterval = null;
    const slides = document.querySelectorAll('.slide');
    const dots = document.querySelectorAll('.dot');
    const prevBtn = document.querySelector('.slider-btn.prev');
    const nextBtn = document.querySelector('.slider-btn.next');

    const updateActiveSlide = (index) => {
        slides.forEach(slide => slide.classList.remove('active'));
        dots.forEach(dot => dot.classList.remove('active'));

        if (slides[index]) {
            slides[index].classList.add('active');
        }
        if (dots[index]) {
            dots[index].classList.add('active');
        }
    };

    const goToSlide = (index) => {
        if (!slides.length) return;
        const totalSlides = slides.length;
        currentSlideIndex = (index + totalSlides) % totalSlides;
        updateActiveSlide(currentSlideIndex);
    };

    const changeSlide = (direction = 1) => {
        goToSlide(currentSlideIndex + direction);
    };

    const startAutoplay = () => {
        stopAutoplay();
        autoplayInterval = setInterval(() => changeSlide(1), 5000);
    };

    const stopAutoplay = () => {
        if (autoplayInterval) {
            clearInterval(autoplayInterval);
            autoplayInterval = null;
        }
    };

    if (slides.length) {
        updateActiveSlide(currentSlideIndex);
        startAutoplay();

        prevBtn?.addEventListener('click', () => {
            changeSlide(-1);
            startAutoplay();
        });

        nextBtn?.addEventListener('click', () => {
            changeSlide(1);
            startAutoplay();
        });

        dots.forEach((dot, index) => {
            dot.addEventListener('click', () => {
                goToSlide(index);
                startAutoplay();
            });
        });
    }


// Form Validation
const contactForm = document.getElementById('contactForm');

// Validation functions
function validateName(name) {
    const nameRegex = /^[a-zA-Z\s]{2,50}$/;
    if (!name.trim()) {
        return 'Name is required';
    }
    if (name.trim().length < 2) {
        return 'Name must be at least 2 characters';
    }
    if (!nameRegex.test(name)) {
        return 'Name should only contain letters and spaces';
    }
    return '';
}

function validateEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!email.trim()) {
        return 'Email is required';
    }
    if (!emailRegex.test(email)) {
        return 'Please enter a valid email address';
    }
    return '';
}

function validateAddress(address) {
    if (!address.trim()) {
        return 'Address is required';
    }
    if (address.trim().length < 5) {
        return 'Address must be at least 5 characters';
    }
    return '';
}

function validatePhone(phone) {
    if (phone.trim()) {
        const phoneRegex = /^[\d\s\-\+\(\)]{10,}$/;
        if (!phoneRegex.test(phone)) {
            return 'Please enter a valid phone number';
        }
    }
    return '';
}

function validateMessage(message) {
    if (message.trim() && message.trim().length < 10) {
        return 'Message must be at least 10 characters if provided';
    }
    return '';
}

// Display error message
function showError(inputId, errorId, message) {
    const input = document.getElementById(inputId);
    const errorElement = document.getElementById(errorId);
    
    if (input && errorElement) {
        if (message) {
            input.classList.add('error');
            errorElement.textContent = message;
        } else {
            input.classList.remove('error');
            errorElement.textContent = '';
        }
    }
}

// Validate individual field
function validateField(fieldId, errorId, validator) {
    const field = document.getElementById(fieldId);
    if (field) {
        const error = validator(field.value);
        showError(fieldId, errorId, error);
        return error === '';
    }
    return false;
}

// Form submission handler
if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        // Get form values
        const name = document.getElementById('name').value;
        const email = document.getElementById('email').value;
        const address = document.getElementById('address').value;
        const phone = document.getElementById('phone').value;
        const message = document.getElementById('message').value;
        
        // Validate all fields
        let isValid = true;
        
        isValid = validateField('name', 'nameError', validateName) && isValid;
        isValid = validateField('email', 'emailError', validateEmail) && isValid;
        isValid = validateField('address', 'addressError', validateAddress) && isValid;
        isValid = validateField('phone', 'phoneError', validatePhone) && isValid;
        isValid = validateField('message', 'messageError', validateMessage) && isValid;
        
        if (isValid) {
            // Form is valid - show success message
            alert('Form submitted successfully! Thank you for contacting us.');
            
            // Reset form
            contactForm.reset();
            
            // Clear all error messages
            document.querySelectorAll('.error-message').forEach(error => {
                error.textContent = '';
            });
            document.querySelectorAll('.error').forEach(input => {
                input.classList.remove('error');
            });
        } else {
            // Scroll to first error
            const firstError = document.querySelector('.error');
            if (firstError) {
                firstError.scrollIntoView({ behavior: 'smooth', block: 'center' });
            }
        }
    });
    
    // Real-time validation on blur
    const nameInput = document.getElementById('name');
    const emailInput = document.getElementById('email');
    const addressInput = document.getElementById('address');
    const phoneInput = document.getElementById('phone');
    const messageInput = document.getElementById('message');
    
    if (nameInput) {
        nameInput.addEventListener('blur', () => {
            validateField('name', 'nameError', validateName);
        });
    }
    
    if (emailInput) {
        emailInput.addEventListener('blur', () => {
            validateField('email', 'emailError', validateEmail);
        });
    }
    
    if (addressInput) {
        addressInput.addEventListener('blur', () => {
            validateField('address', 'addressError', validateAddress);
        });
    }
    
    if (phoneInput) {
        phoneInput.addEventListener('blur', () => {
            validateField('phone', 'phoneError', validatePhone);
        });
    }
    
    if (messageInput) {
        messageInput.addEventListener('blur', () => {
            validateField('message', 'messageError', validateMessage);
        });
    }
}
// Smooth scrolling for navigation links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});
})
