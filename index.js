const button = document.querySelector('#menu-button');
const nav = document.querySelector('#links');
const overlay = document.querySelector('.overlay');
const background = document.querySelectorAll('.brand, .visit, main, footer');

// Keep the animation, scroll lock and accessible button label in sync.
function setMenu(open) {
    document.body.classList.toggle('menu-open', open);
    button.setAttribute('aria-expanded', String(open));
    button.setAttribute('aria-label', open ? 'Close navigation' : 'Open navigation');

    // Keep keyboard focus out of the hidden menu or the covered page.
    nav.inert = !open;
    for (const element of background) {
        element.inert = open;
    }
}

setMenu(false);

button.addEventListener('click', function () {
    setMenu(!document.body.classList.contains('menu-open'));
});

function closeMenu() {
    setMenu(false);
    button.focus();
}

overlay.addEventListener('click', closeMenu);

document.addEventListener('keydown', function (event) {
    if (event.key === 'Escape' && document.body.classList.contains('menu-open')) {
        closeMenu();
    }
});

// Let the browser follow each link to its section.
for (const link of nav.querySelectorAll('a')) {
    link.addEventListener('click', function () {
        setMenu(false);
    });
}
