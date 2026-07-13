/* ============================================
   FORM HANDLER MODULE
   Bookedout BNB Website
   
   Features:
   - Real-time form validation
   - Input formatting
   - Form submission handling
   - Integration with WhatsApp module
   - Success state display
   ============================================ */

(function() {
    'use strict';

    // ===== DOM Elements =====
    const form = document.getElementById('leadForm');
    const submitBtn = document.getElementById('submitBtn');
    const btnText = submitBtn ? submitBtn.querySelector('.btn-text') : null;
    const btnLoading = submitBtn ? submitBtn.querySelector('.btn-loading') : null;

    // Form fields
    const fields = {
        fullName: document.getElementById('fullName'),
        email: document.getElementById('email'),
        phone: document.getElementById('phone'),
        listingUrl: document.getElementById('listingUrl'),
        service: document.getElementById('service'),
        message: document.getElementById('message')
    };

    // Error message elements
    const errors = {
        fullName: document.getElementById('nameError'),
        email: document.getElementById('emailError'),
        phone: document.getElementById('phoneError'),
        service: document.getElementById('serviceError')
    };


    /**
     * Validation Rules
     * Each rule has a test function and error message
     */
    const validationRules = {
        fullName: {
            test: (value) => value.trim().length >= 2,
            message: 'Please enter your full name (min 2 characters)'
        },
        email: {
            test: (value) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value),
            message: 'Please enter a valid email address'
        },
        phone: {
            test: (value) => /^[\+]?[\d\s\-\(\)]{7,20}$/.test(value.trim()),
            message: 'Please enter a valid phone number'
        },
        service: {
            test: (value) => value !== '',
            message: 'Please select a service'
        }
    };


    /**
     * Validate a single field
     * @param {string} fieldName - Name of the field to validate
     * @returns {boolean} Whether the field is valid
     */
    function validateField(fieldName) {
        const field = fields[fieldName];
        const rule = validationRules[fieldName];
        const errorEl = errors[fieldName];

        if (!field || !rule) return true;

        const isValid = rule.test(field.value);
        const formGroup = field.closest('.form-group');

        if (!isValid) {
            // Show error state
            formGroup.classList.add('error');
            formGroup.classList.remove('success');
            if (errorEl) errorEl.textContent = rule.message;
        } else {
            // Show success state
            formGroup.classList.remove('error');
            formGroup.classList.add('success');
            if (errorEl) errorEl.textContent = '';
        }

        return isValid;
    }


    /**
     * Validate all required fields
     * @returns {boolean} Whether all fields are valid
     */
    function validateAllFields() {
        let isFormValid = true;

        Object.keys(validationRules).forEach(fieldName => {
            const isFieldValid = validateField(fieldName);
            if (!isFieldValid) isFormValid = false;
        });

        return isFormValid;
    }


    /**
     * Get all form data as an object
     * @returns {Object} Form data object
     */
    function getFormData() {
        return {
            fullName: fields.fullName.value.trim(),
            email: fields.email.value.trim(),
            phone: fields.phone.value.trim(),
            listingUrl: fields.listingUrl ? fields.listingUrl.value.trim() : '',
            service: fields.service.value,
            message: fields.message ? fields.message.value.trim() : ''
        };
    }


    /**
     * Show loading state on submit button
     */
    function showLoading() {
        if (btnText) btnText.style.display = 'none';
        if (btnLoading) btnLoading.style.display = 'inline-flex';
        submitBtn.disabled = true;
    }


    /**
     * Hide loading state on submit button
     */
    function hideLoading() {
        if (btnText) btnText.style.display = 'inline-flex';
        if (btnLoading) btnLoading.style.display = 'none';
        submitBtn.disabled = false;
    }


    /**
     * Show success state after form submission
     * Replaces the form with a success message
     */
    function showSuccessState() {
        const formWrapper = document.querySelector('.contact-form-wrapper');
        
        if (formWrapper) {
            formWrapper.innerHTML = `
                <div class="form-success">
                    <div class="success-icon">
                        <i class="fas fa-check"></i>
                    </div>
                    <h3>Message Sent Successfully! 🎉</h3>
                    <p>Thank you for your interest! Your details have been sent via WhatsApp. Our team will reach out to you within 24 hours with a custom strategy for your listing.</p>
                    <br>
                    <p style="font-size: 0.85rem; color: #999;">If WhatsApp didn't open, please message us directly at your convenience.</p>
                </div>
            `;
        }
    }


    /**
     * Handle Form Submission
     * Validates, processes, and sends data to WhatsApp
     */
    function handleSubmit(e) {
        e.preventDefault();

        // Validate all fields
        if (!validateAllFields()) {
            // Scroll to first error
            const firstError = document.querySelector('.form-group.error');
            if (firstError) {
                firstError.scrollIntoView({ behavior: 'smooth', block: 'center' });
            }
            return;
        }

        // Show loading state
        showLoading();

        // Get form data
        const formData = getFormData();

        // Simulate brief processing delay for UX
        setTimeout(() => {
            // Send to WhatsApp
            const sent = window.BookedoutBNB && window.BookedoutBNB.sendToWhatsApp
                ? window.BookedoutBNB.sendToWhatsApp(formData)
                : false;

            hideLoading();

            if (sent) {
                showSuccessState();
            } else {
                alert('There was an issue opening WhatsApp. Please try again or contact us directly.');
            }
        }, 1000);
    }


    // ===== Event Listeners =====

    if (form) {
        // Form submission
        form.addEventListener('submit', handleSubmit);

        // Real-time validation on blur
        Object.keys(validationRules).forEach(fieldName => {
            const field = fields[fieldName];
            if (field) {
                field.addEventListener('blur', () => validateField(fieldName));
                
                // Clear error on input
                field.addEventListener('input', () => {
                    const formGroup = field.closest('.form-group');
                    if (formGroup.classList.contains('error')) {
                        formGroup.classList.remove('error');
                        const errorEl = errors[fieldName];
                        if (errorEl) errorEl.textContent = '';
                    }
                });
            }
        });
    }

})();