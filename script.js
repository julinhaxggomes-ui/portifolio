const menuToggle = document.querySelector('.menu-toggle');
const menu = document.querySelector('.menu');
const menuLinks = document.querySelectorAll('.menu a');

if (menuToggle && menu) {
  menuToggle.addEventListener('click', () => {
    const isOpen = menu.classList.toggle('is-open');
    menuToggle.setAttribute('aria-expanded', String(isOpen));
  });
}

menuLinks.forEach((link) => {
  link.addEventListener('click', () => {
    if (menu.classList.contains('is-open')) {
      menu.classList.remove('is-open');
      menuToggle.setAttribute('aria-expanded', 'false');
    }
  });
});

const revealElements = document.querySelectorAll('.reveal');

const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
      }
    });
  },
  { threshold: 0.15 },
);

revealElements.forEach((element) => observer.observe(element));

const sections = document.querySelectorAll('main section');
const activateMenu = () => {
  let current = '';

  sections.forEach((section) => {
    const rect = section.getBoundingClientRect();
    if (rect.top <= 140 && rect.bottom >= 140) {
      current = section.getAttribute('id');
    }
  });

  menuLinks.forEach((link) => {
    const href = link.getAttribute('href');
    const isActive = href === `#${current}`;
    link.classList.toggle('active', isActive);
  });
};

window.addEventListener('scroll', activateMenu);
window.addEventListener('load', activateMenu);
