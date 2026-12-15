const button = document.querySelector('button');
const nav = document.querySelector('nav');

function toggleMenu(open) {
  nav.classList.toggle('open', open);
  button.setAttribute('aria-expanded', String(open));
  button.textContent = open ? '×' : '☰';
}

button.onclick = () => toggleMenu(!nav.classList.contains('open'));
document.addEventListener('click', event => {
  if (!button.contains(event.target)) toggleMenu(false);
});
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && nav.classList.contains('open')) {
    toggleMenu(false);
    button.focus();
  }
});

function highlightLink() {
  for (const link of nav.children) {
    if (link.hash === (location.hash || '#home')) link.setAttribute('aria-current', 'location');
    else link.removeAttribute('aria-current');
  }
}
window.addEventListener('hashchange', highlightLink);
highlightLink();
