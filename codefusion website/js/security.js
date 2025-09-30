// Security Enhancements for CodeFusion Studio
// CSRF Protection, Input Sanitization, and Form Validation

// Generate CSRF token
function generateCSRFToken() {
    const token = Math.random().toString(36).substring(2, 15) + Math.random().toString(36).substring(2, 15);
    sessionStorage.setItem('csrf_token', token);
    return token;
}

// Validate CSRF token
function validateCSRFToken(token) {
    const storedToken = sessionStorage.getItem('csrf_token');
    return token === storedToken;
}

// Sanitize input to prevent XSS
function sanitizeInput(input) {
    if (typeof input !== 'string') return input;
    
    return input
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;')
        .replace(/'/g, '&#x27;')
        .replace(/\//g, '&#x2F;')
        .trim();
}

// Validate email format
function validateEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

// Validate phone number format
function validatePhone(phone) {
    const phoneRegex = /^[\+]?[1-9][\d]{0,15}$/;
    return phoneRegex.test(phone.replace(/[\s\-\(\)]/g, ''));
}

// Enhanced form validation
function validateForm(formData) {
    const errors = {};
    
    // Name validation
    if (!formData.name || formData.name.length < 2) {
        errors.name = 'Name must be at least 2 characters long';
    }
    
    // Email validation
    if (!formData.email || !validateEmail(formData.email)) {
        errors.email = 'Please enter a valid email address';
    }
    
    // Phone validation (optional)
    if (formData.phone && !validatePhone(formData.phone)) {
        errors.phone = 'Please enter a valid phone number';
    }
    
    // Message validation
    if (!formData.message || formData.message.length < 10) {
        errors.message = 'Message must be at least 10 characters long';
    }
    
    // CSRF token validation
    if (!formData.csrf_token || !validateCSRFToken(formData.csrf_token)) {
        errors.csrf = 'Security validation failed. Please refresh the page and try again.';
    }
    
    return errors;
}

// Enhanced form submission with security
function secureFormSubmission(formElement, endpoint) {
    return new Promise((resolve, reject) => {
        // Generate CSRF token
        const csrfToken = generateCSRFToken();
        
        // Get form data
        const formData = new FormData(formElement);
        formData.append('csrf_token', csrfToken);
        
        // Sanitize all inputs
        const sanitizedData = {};
        for (let [key, value] of formData.entries()) {
            sanitizedData[key] = sanitizeInput(value);
        }
        
        // Validate form data
        const validationErrors = validateForm(sanitizedData);
        
        if (Object.keys(validationErrors).length > 0) {
            reject({ type: 'validation', errors: validationErrors });
            return;
        }
        
        // Prepare data for submission
        const submitData = new FormData();
        for (let [key, value] of Object.entries(sanitizedData)) {
            submitData.append(key, value);
        }
        
        // Submit form with security headers
        fetch(endpoint, {
            method: 'POST',
            body: submitData,
            headers: {
                'X-Requested-With': 'XMLHttpRequest',
                'X-CSRF-Token': csrfToken
            }
        })
        .then(response => {
            if (!response.ok) {
                throw new Error(`HTTP error! status: ${response.status}`);
            }
            return response.json();
        })
        .then(data => {
            // Clear CSRF token after successful submission
            sessionStorage.removeItem('csrf_token');
            resolve(data);
        })
        .catch(error => {
            reject({ type: 'network', error: error.message });
        });
    });
}

// Rate limiting for form submissions
const submissionAttempts = new Map();

function checkRateLimit(formId, maxAttempts = 3, timeWindow = 60000) {
    const now = Date.now();
    const attempts = submissionAttempts.get(formId) || [];
    
    // Remove old attempts outside the time window
    const recentAttempts = attempts.filter(timestamp => now - timestamp < timeWindow);
    
    if (recentAttempts.length >= maxAttempts) {
        return false;
    }
    
    // Add current attempt
    recentAttempts.push(now);
    submissionAttempts.set(formId, recentAttempts);
    
    return true;
}

// Enhanced error handling
function handleFormError(error, formElement) {
    const errorContainer = formElement.querySelector('.form-errors') || 
                          formElement.querySelector('.error-message');
    
    if (errorContainer) {
        if (error.type === 'validation') {
            // Display validation errors
            let errorHTML = '<ul class="error-list">';
            for (let [field, message] of Object.entries(error.errors)) {
                errorHTML += `<li class="error-item">${message}</li>`;
                
                // Highlight error field
                const fieldElement = formElement.querySelector(`[name="${field}"]`);
                if (fieldElement) {
                    fieldElement.classList.add('error');
                    fieldElement.setAttribute('aria-invalid', 'true');
                }
            }
            errorHTML += '</ul>';
            errorContainer.innerHTML = errorHTML;
        } else if (error.type === 'network') {
            errorContainer.innerHTML = '<p class="error-message">Network error. Please check your connection and try again.</p>';
        } else {
            errorContainer.innerHTML = '<p class="error-message">An unexpected error occurred. Please try again.</p>';
        }
    }
}

// Initialize security features
function initSecurityFeatures() {
    // Add CSRF token to all forms
    const forms = document.querySelectorAll('form');
    forms.forEach(form => {
        // Add CSRF token field
        const csrfField = document.createElement('input');
        csrfField.type = 'hidden';
        csrfField.name = 'csrf_token';
        csrfField.value = generateCSRFToken();
        form.appendChild(csrfField);
        
        // Add error container if not exists
        if (!form.querySelector('.form-errors')) {
            const errorContainer = document.createElement('div');
            errorContainer.className = 'form-errors';
            errorContainer.setAttribute('role', 'alert');
            errorContainer.setAttribute('aria-live', 'polite');
            form.insertBefore(errorContainer, form.firstChild);
        }
        
        // Enhance form submission
        form.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Check rate limiting
            if (!checkRateLimit(form.id || 'default-form')) {
                handleFormError({ 
                    type: 'validation', 
                    errors: { general: 'Too many submission attempts. Please wait a moment before trying again.' }
                }, form);
                return;
            }
            
            // Clear previous errors
            const errorContainer = form.querySelector('.form-errors');
            if (errorContainer) {
                errorContainer.innerHTML = '';
            }
            
            // Remove error states
            form.querySelectorAll('.error').forEach(field => {
                field.classList.remove('error');
                field.removeAttribute('aria-invalid');
            });
            
            // Submit form securely
            secureFormSubmission(form, form.action)
                .then(response => {
                    // Success handling
                    if (response.success) {
                        showNotification('Message sent successfully! We\'ll get back to you within 24 hours.', 'success');
                        form.reset();
                    } else {
                        handleFormError({ type: 'validation', errors: { general: response.message || 'Submission failed. Please try again.' } }, form);
                    }
                })
                .catch(error => {
                    handleFormError(error, form);
                });
        });
    });
    
    // Add input sanitization on blur
    const inputs = document.querySelectorAll('input[type="text"], input[type="email"], input[type="tel"], textarea');
    inputs.forEach(input => {
        input.addEventListener('blur', function() {
            this.value = sanitizeInput(this.value);
        });
    });
}

// Export functions for use in other scripts
if (typeof module !== 'undefined' && module.exports) {
    module.exports = {
        generateCSRFToken,
        validateCSRFToken,
        sanitizeInput,
        validateEmail,
        validatePhone,
        validateForm,
        secureFormSubmission,
        checkRateLimit,
        handleFormError,
        initSecurityFeatures
    };
}
