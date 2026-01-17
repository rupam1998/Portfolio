// Main JS
console.log('Portfolio loaded successfully!');

// Reveal on scroll (simple implementation)
const observerOptions = {
  root: null,
  rootMargin: '0px',
  threshold: 0.1
};

const observer = new IntersectionObserver((entries, observer) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      observer.unobserve(entry.target);
    }
  });
}, observerOptions);

document.querySelectorAll('section').forEach(section => {
  section.classList.add('hidden'); // Add hidden class in CSS if needed, or JS handles opacity
  observer.observe(section);
});
