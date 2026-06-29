// animations.js – Scroll‑triggered reveal animations

document.addEventListener('DOMContentLoaded', () => {
  // Observe elements with .animate-on-scroll class
  const animatedElements = document.querySelectorAll('.animate-on-scroll');

  if (animatedElements.length === 0) return;

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('animate-visible');
        // Add a specific animation class based on data attribute
        const animType = entry.target.dataset.animation;
        if (animType === 'fade-up') entry.target.classList.add('fade-up');
        if (animType === 'slide-left') entry.target.classList.add('slide-left');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });

  animatedElements.forEach(el => observer.observe(el));

  // Stagger children animation (elements with .stagger-container > .stagger-child)
  const staggerContainers = document.querySelectorAll('.stagger-container');
  staggerContainers.forEach(container => {
    const children = container.querySelectorAll('.stagger-child');
    const staggerObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          children.forEach((child, index) => {
            setTimeout(() => {
              child.style.opacity = '1';
              child.style.transform = 'translateY(0)';
            }, index * 150);
          });
          staggerObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.1 });
    staggerObserver.observe(container);
  });

  // Counter animation for stats (already in home page, but can be reused)
  const counters = document.querySelectorAll('.counter-animate');
  counters.forEach(counter => {
    const target = +counter.dataset.target;
    if (isNaN(target)) return;
    const speed = 200;
    const updateCount = () => {
      const current = +counter.innerText.replace(/[^0-9]/g, '');
      const increment = target / speed;
      if (current < target) {
        counter.innerText = Math.ceil(current + increment) + (counter.dataset.suffix || '');
        setTimeout(updateCount, 10);
      } else {
        counter.innerText = target + (counter.dataset.suffix || '');
      }
    };
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          updateCount();
          observer.unobserve(entry.target);
        }
      });
    });
    observer.observe(counter);
  });
});