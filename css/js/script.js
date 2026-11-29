
// ================================
// NAVBAR
// ================================

const navbar = document.getElementById('navbar');
const menuToggle = document.getElementById('menuToggle');
const navLinks = document.getElementById('navLinks');

// Navbar scroll effect
function updateNavbar() {
    if (!navbar) return;

    navbar.classList.toggle('scrolled', window.scrollY > 50);
}

window.addEventListener('scroll', updateNavbar);
updateNavbar();


// ================================
// MOBILE BURGER MENU
// ================================

if (menuToggle && navLinks) {

    menuToggle.addEventListener('click', () => {
        const isActive = navLinks.classList.toggle('active');

        menuToggle.textContent = isActive ? '✕' : '☰';
        menuToggle.setAttribute('aria-expanded', isActive);
    });

    // Close menu when clicking a link
    navLinks.querySelectorAll('a').forEach(link => {
        link.addEventListener('click', () => {
            navLinks.classList.remove('active');

            menuToggle.textContent = '☰';
            menuToggle.setAttribute('aria-expanded', 'false');
        });
    });

    // Close menu when clicking outside
    document.addEventListener('click', (event) => {
        if (
            !navbar.contains(event.target) &&
            navLinks.classList.contains('active')
        ) {
            navLinks.classList.remove('active');
            menuToggle.textContent = '☰';
            menuToggle.setAttribute('aria-expanded', 'false');
        }
    });

    // Close menu when resizing to desktop
    window.addEventListener('resize', () => {
        if (window.innerWidth > 768) {
            navLinks.classList.remove('active');
            menuToggle.textContent = '☰';
            menuToggle.setAttribute('aria-expanded', 'false');
        }
    });
}


// ================================
// CONTACT FORM
// ================================

const contactForm = document.getElementById('contactForm');

if (contactForm) {
    contactForm.addEventListener('submit', (event) => {
        event.preventDefault();
        alert('Thank you for contacting PARIYA.');
    });
}
