document.addEventListener('DOMContentLoaded', () => {
    const navToggle = document.getElementById('navToggle');
    const navbar = document.getElementById('navbar');
    // A mobileMenu-t CSS-ben kezeljük a .navbar.is-open osztállyal

    if (navToggle && navbar) {
        navToggle.addEventListener('click', () => {
            // A 'is-open' osztályt kapcsolgatjuk a fő konténeren
            navbar.classList.toggle('is-open');
            
            // Aria attribútum frissítése a kisegítő lehetőségekhez
            const isExpanded = navbar.classList.contains('is-open');
            navToggle.setAttribute('aria-expanded', isExpanded);
            
            // Opcionális: Görgetés tiltása, ha nyitva a menü
            if (isExpanded) {
                document.body.style.overflow = 'hidden';
            } else {
                document.body.style.overflow = '';
            }
        });
    }
    
    // Mobil linkekre kattintva záródjon be a menü
    const mobileLinks = document.querySelectorAll('.mobile-link');
    mobileLinks.forEach(link => {
        link.addEventListener('click', () => {
            navbar.classList.remove('is-open');
            navToggle.setAttribute('aria-expanded', 'false');
            document.body.style.overflow = '';
        });
    });
});