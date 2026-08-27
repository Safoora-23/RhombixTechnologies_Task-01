const railToggle = document.getElementById('railToggle');
const railNav = document.querySelector('.rail-nav');

railToggle.addEventListener('click', () => {
  railNav.classList.toggle('open');
});

railNav.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => {
    railNav.classList.remove('open');
  });
});

// Highlight active section link on scroll
const sections = document.querySelectorAll('main section[id]');
const navLinks = document.querySelectorAll('.rail-nav a');

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const id = entry.target.getAttribute('id');
      navLinks.forEach(link => {
        link.style.color = link.getAttribute('href') === `#${id}`
          ? 'var(--paper)'
          : '';
      });
    }
  });
}, { rootMargin: '-40% 0px -50% 0px' });

sections.forEach(section => observer.observe(section));
