
document.addEventListener('DOMContentLoaded', () => {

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
    // MOBILE MENU
    // ================================

    if (navbar && menuToggle && navLinks) {

        function closeMenu() {
            navLinks.classList.remove('active');
            menuToggle.textContent = '☰';
            menuToggle.setAttribute('aria-expanded', 'false');
        }

        function toggleMenu() {
            const isOpen = navLinks.classList.toggle('active');

            menuToggle.textContent = isOpen ? '✕' : '☰';
            menuToggle.setAttribute('aria-expanded', String(isOpen));
        }

        menuToggle.setAttribute('aria-expanded', 'false');
        menuToggle.setAttribute('aria-label', 'Toggle navigation');

        menuToggle.addEventListener('click', (event) => {
            event.stopPropagation();
            toggleMenu();
        });

        // Close menu after clicking a navigation link
        navLinks.querySelectorAll('a').forEach(link => {
            link.addEventListener('click', closeMenu);
        });

        // Close menu when clicking outside navbar
        document.addEventListener('click', (event) => {
            if (
                navLinks.classList.contains('active') &&
                !navbar.contains(event.target)
            ) {
                closeMenu();
            }
        });

        // Close menu with Escape key
        document.addEventListener('keydown', (event) => {
            if (event.key === 'Escape') {
                closeMenu();
            }
        });

        // Reset menu when switching to desktop size
        window.addEventListener('resize', () => {
            if (window.innerWidth > 768) {
                closeMenu();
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

});
