// gallery.js – Portfolio filter and lightbox placeholder

document.addEventListener('DOMContentLoaded', () => {
  const filterButtons = document.querySelectorAll('.filter-btn');
  const portfolioItems = document.querySelectorAll('.portfolio-item');

  if (filterButtons.length && portfolioItems.length) {
    filterButtons.forEach(btn => {
      btn.addEventListener('click', () => {
        // Remove active class from all buttons
        filterButtons.forEach(b => {
          b.classList.remove('bg-gold', 'text-midnight', 'active');
        });
        // Add active class to clicked
        btn.classList.add('bg-gold', 'text-midnight', 'active');

        const filter = btn.dataset.filter;
        portfolioItems.forEach(item => {
          if (filter === 'all' || item.dataset.category === filter) {
            item.style.display = 'block';
          } else {
            item.style.display = 'none';
          }
        });
      });
    });
  }

  // Lightbox functionality (basic)
  const galleryImages = document.querySelectorAll('.portfolio-item img');
  galleryImages.forEach(img => {
    img.addEventListener('click', function() {
      const overlay = document.createElement('div');
      overlay.className = 'fixed inset-0 bg-black/80 z-50 flex items-center justify-center p-4';
      overlay.innerHTML = `<img src="${this.src}" class="max-w-full max-h-full rounded-xl shadow-2xl">`;
      overlay.addEventListener('click', () => overlay.remove());
      document.body.appendChild(overlay);
    });
  });
});