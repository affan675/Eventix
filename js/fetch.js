// fetch.js – Dynamic Component Loader with Active Nav Highlight
document.addEventListener('DOMContentLoaded', () => {
  const headerPlaceholder = document.getElementById('header');
  const footerPlaceholder = document.getElementById('footer');

  const loadComponent = (url, placeholder, callback) => {
    fetch(url)
      .then(res => {
        if (!res.ok) throw new Error(`Failed to load ${url}`);
        return res.text();
      })
      .then(html => {
        placeholder.innerHTML = html;
        if (callback) callback();
      })
      .catch(err => console.error(err));
  };

  // Load header and then activate current link & mobile menu
  if (headerPlaceholder) {
    loadComponent('components/header.html', headerPlaceholder, () => {
      // Set active nav link
      const currentPath = window.location.pathname.split('/').pop() || 'index.html';
      document.querySelectorAll('.nav-link').forEach(link => {
        const href = link.getAttribute('href');
        if (href === currentPath) {
          link.classList.add('text-gold', 'font-semibold');
        }
      });

      // Mobile menu toggle
      const menuBtn = document.getElementById('mobileMenuBtn');
      const mobileMenu = document.getElementById('mobileMenu');
      if (menuBtn && mobileMenu) {
        menuBtn.addEventListener('click', () => {
          mobileMenu.classList.toggle('hidden');
        });
      }

      // Theme toggle (minimal - can be expanded in theme.js)
      const themeToggle = document.getElementById('themeToggle');
      if (themeToggle) {
        themeToggle.addEventListener('click', () => {
          document.documentElement.classList.toggle('dark');
        });
      }
    });
  }

  if (footerPlaceholder) {
    loadComponent('components/footer.html', footerPlaceholder);
  }
});