// Find the controls and the parts of the page covered by the menu.
const button = document.querySelector('#menu-button');
const nav = document.querySelector('#links');
const overlay = document.querySelector('.overlay');
const background = document.querySelectorAll('.brand, .visit, main, footer');

// This starts false because the menu is closed when the page loads.
let menuOpen = false;

// Use the same function for opening (true) and closing (false).
function setMenu(open) {
    menuOpen = open;
    // Add or remove the CSS class that animates the menu and locks scrolling.
    document.body.classList.toggle('menu-open', open);
    // Tell screen readers whether the menu is open and what the button does.
    button.setAttribute('aria-expanded', String(open));
    button.setAttribute('aria-label', open ? 'Close navigation' : 'Open navigation');

    // Inert elements cannot be clicked or reached with Tab.
    // When the menu opens, enable its links and disable the page behind it.
    nav.inert = !open;
    for (const element of background) {
        element.inert = open;
    }
}

// After Escape or a click outside, return keyboard focus to the button.
function closeMenu() {
    setMenu(false);
    button.focus();
}

// A native button also fires a click when activated with Enter or Space.
button.addEventListener('click', function () {
    // The ! operator flips true to false or false to true.
    setMenu(!menuOpen);
});

// Clicking the shaded area dismisses the menu.
overlay.addEventListener('click', closeMenu);

// Only handle Escape while the menu is open.
document.addEventListener('keydown', function (event) {
    if (event.key === 'Escape' && menuOpen) {
        closeMenu();
    }
});

// Clicks on links bubble up to the navigation, so one listener handles all four.
nav.addEventListener('click', function (event) {
    // Check for a link and let the browser jump to its section.
    if (event.target.closest('a')) {
        setMenu(false);
    }
});
