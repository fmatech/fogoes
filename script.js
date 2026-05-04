const backToTopButton = document.getElementById('backToTop');
const navToggleButton = document.querySelector('.nav-toggle');
const primaryNav = document.getElementById('primaryNav');

if (backToTopButton) {
  backToTopButton.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
}

if (navToggleButton && primaryNav) {
  navToggleButton.addEventListener('click', () => {
    const isOpen = primaryNav.classList.toggle('is-open');
    navToggleButton.setAttribute('aria-expanded', String(isOpen));
  });

  primaryNav.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => {
      primaryNav.classList.remove('is-open');
      navToggleButton.setAttribute('aria-expanded', 'false');
    });
  });
}
