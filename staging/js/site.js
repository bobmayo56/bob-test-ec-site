// Phone menu: the round button opens and closes the menu.
const menuButton = document.querySelector('.menu-button');
const menu = document.getElementById('menu');
menuButton.addEventListener('click', () => {
  const open = menu.classList.toggle('open');
  menuButton.setAttribute('aria-expanded', open);
});

// Back-to-top button: appears after scrolling down 300 pixels.
const backToTop = document.querySelector('.back-to-top');
const updateBackToTop = () => backToTop.classList.toggle('show', window.scrollY > 300);
window.addEventListener('scroll', updateBackToTop, { passive: true });
updateBackToTop();
