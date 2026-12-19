const button = document.querySelector('#menu-button');
const nav = document.querySelector('#links');
const overlay = document.querySelector('.overlay');
const background = document.querySelectorAll('.brand, .visit, main, footer');

let menuOpen = false;

function setMenu(open) {
    menuOpen = open;
    document.body.classList.toggle('menu-open', open);
    button.setAttribute('aria-expanded', String(open));
    button.setAttribute('aria-label', open ? 'Close navigation' : 'Open navigation');

    nav.inert = !open;
    for (const element of background) {
        element.inert = open;
    }
}

function closeMenu() {
    setMenu(false);
    button.focus();
}

button.addEventListener('click', function () {
    setMenu(!menuOpen);
});

overlay.addEventListener('click', closeMenu);

document.addEventListener('keydown', function (event) {
    if (event.key === 'Escape' && menuOpen) {
        closeMenu();
    }
});

nav.addEventListener('click', function (event) {
    if (event.target.closest('a')) {
        setMenu(false);
    }
});
