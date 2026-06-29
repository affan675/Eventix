// form-validation.js – Contact form real‑time validation

document.addEventListener('DOMContentLoaded', () => {
  const form = document.getElementById('contactForm');
  if (!form) return;

  const fields = {
    name: form.querySelector('input[type="text"]'),
    phone: form.querySelector('input[type="tel"]'),
    email: form.querySelector('input[type="email"]'),
    message: form.querySelector('textarea')
  };

  const errors = {};

  const showError = (field, message) => {
    // Remove existing error if any
    const existing = field.parentElement.querySelector('.error-msg');
    if (existing) existing.remove();

    const errorSpan = document.createElement('span');
    errorSpan.className = 'error-msg text-red-500 text-sm mt-1 block';
    errorSpan.textContent = message;
    field.parentElement.appendChild(errorSpan);
    field.classList.add('border-red-500');
    field.classList.remove('border-gold');
  };

  const removeError = (field) => {
    const existing = field.parentElement.querySelector('.error-msg');
    if (existing) existing.remove();
    field.classList.remove('border-red-500');
    field.classList.add('border-gray-300');
  };

  const validateName = () => {
    const name = fields.name.value.trim();
    if (name.length < 2) {
      showError(fields.name, 'Name must be at least 2 characters.');
      return false;
    }
    removeError(fields.name);
    return true;
  };

  const validatePhone = () => {
    const phone = fields.phone.value.trim();
    const phoneRegex = /^[6-9]\d{9}$/;
    if (!phoneRegex.test(phone)) {
      showError(fields.phone, 'Enter a valid 10‑digit Indian phone number.');
      return false;
    }
    removeError(fields.phone);
    return true;
  };

  const validateEmail = () => {
    const email = fields.email.value.trim();
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      showError(fields.email, 'Enter a valid email address.');
      return false;
    }
    removeError(fields.email);
    return true;
  };

  const validateMessage = () => {
    const message = fields.message.value.trim();
    if (message.length < 10) {
      showError(fields.message, 'Message must be at least 10 characters.');
      return false;
    }
    removeError(fields.message);
    return true;
  };

  // Real‑time validation on blur
  fields.name.addEventListener('blur', validateName);
  fields.phone.addEventListener('blur', validatePhone);
  fields.email.addEventListener('blur', validateEmail);
  fields.message.addEventListener('blur', validateMessage);

  // Clear errors on input
  [fields.name, fields.phone, fields.email, fields.message].forEach(field => {
    field.addEventListener('input', () => {
      if (field.classList.contains('border-red-500')) {
        removeError(field);
      }
    });
  });

  form.addEventListener('submit', function (e) {
    e.preventDefault();

    // Validate all fields
    const isNameValid = validateName();
    const isPhoneValid = validatePhone();
    const isEmailValid = validateEmail();
    const isMessageValid = validateMessage();

    if (isNameValid && isPhoneValid && isEmailValid && isMessageValid) {
      // Form is valid – simulate submission
      alert('✨ Thank you for your enquiry! We will get back to you within 24 hours.');
      form.reset();
      // Remove any remaining errors
      Object.values(fields).forEach(field => removeError(field));
    } else {
      // Scroll to the first error
      const firstError = form.querySelector('.error-msg');
      if (firstError) {
        firstError.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }
    }
  });
});