// app.js – Main application initializer

document.addEventListener('DOMContentLoaded', () => {
  // 1. Newsletter subscription (if present)
  const newsletterForm = document.getElementById('newsletterForm');
  if (newsletterForm) {
    newsletterForm.addEventListener('submit', function (e) {
      e.preventDefault();
      const emailInput = this.querySelector('input[type="email"]');
      if (emailInput && emailInput.value.trim()) {
        alert('🎉 Subscribed successfully! Stay tuned for amazing event tips.');
        emailInput.value = '';
      } else {
        alert('Please enter a valid email address.');
      }
    });
  }

  // 2. Cookie consent banner (simple, appears once)
  if (!localStorage.getItem('cookieConsent')) {
    const consentBanner = document.createElement('div');
    consentBanner.className = 'fixed bottom-0 left-0 w-full bg-midnight text-white p-4 z-50 flex flex-col sm:flex-row items-center justify-between gap-4 shadow-lg';
    consentBanner.innerHTML = `
      <p class="text-sm">🍪 We use cookies to enhance your experience. By continuing, you agree to our use of cookies.</p>
      <button id="acceptCookies" class="bg-gold text-midnight px-5 py-2 rounded-full font-semibold text-sm whitespace-nowrap hover:bg-yellow-600 transition">Accept</button>
    `;
    document.body.appendChild(consentBanner);

    document.getElementById('acceptCookies').addEventListener('click', () => {
      localStorage.setItem('cookieConsent', 'true');
      consentBanner.remove();
    });
  }

  // 3. Floating WhatsApp button (if not already in HTML)
  if (!document.querySelector('.whatsapp-float')) {
    const waButton = document.createElement('a');
    waButton.href = 'https://wa.me/919876543210';
    waButton.target = '_blank';
    waButton.className = 'whatsapp-float';
    waButton.setAttribute('aria-label', 'Chat on WhatsApp');
    waButton.innerHTML = '💬';
    document.body.appendChild(waButton);
  }

  // 4. Any other global initializations can go here
  console.log('✨ EVENTIX app initialized');
});