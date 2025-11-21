// Table Navigation for Mobile
document.addEventListener('DOMContentLoaded', function () {
    // ========== HAMBURGER MENU ==========
    const hamburger = document.getElementById('hamburger');
    const navMenu = document.getElementById('nav-menu');

    if (hamburger && navMenu) {
        // Toggle menu on hamburger click
        hamburger.addEventListener('click', function () {
            hamburger.classList.toggle('active');
            navMenu.classList.toggle('active');
        });

        // Close menu when clicking on a link
        const navLinks = navMenu.querySelectorAll('a');
        navLinks.forEach(link => {
            link.addEventListener('click', function () {
                hamburger.classList.remove('active');
                navMenu.classList.remove('active');
            });
        });

        // Close menu when clicking outside
        document.addEventListener('click', function (event) {
            const isClickInsideNav = navMenu.contains(event.target);
            const isClickOnHamburger = hamburger.contains(event.target);

            if (!isClickInsideNav && !isClickOnHamburger && navMenu.classList.contains('active')) {
                hamburger.classList.remove('active');
                navMenu.classList.remove('active');
            }
        });
    }

    // ========== TABLE NAVIGATION ==========
    // Find all tables and wrap them with navigation buttons
    const tables = document.querySelectorAll('table');

    tables.forEach((table, index) => {
        // Check if table is already wrapped
        if (table.parentElement.classList.contains('table-wrapper')) {
            return;
        }

        // Create wrapper
        const wrapper = document.createElement('div');
        wrapper.className = 'table-wrapper';

        // Create container
        const container = document.createElement('div');
        container.className = 'table-container';
        container.id = `table-container-${index}`;

        // Wrap the table
        table.parentNode.insertBefore(wrapper, table);
        wrapper.appendChild(container);
        container.appendChild(table);

        // Create navigation buttons
        const navButtons = document.createElement('div');
        navButtons.className = 'table-nav-buttons';
        navButtons.innerHTML = `
            <button class="table-nav-btn" data-table="${index}" data-direction="left">
                ← Anterior
            </button>
            <button class="table-nav-btn" data-table="${index}" data-direction="right">
                Siguiente →
            </button>
        `;

        wrapper.appendChild(navButtons);
    });

    // Add click handlers to navigation buttons
    document.querySelectorAll('.table-nav-btn').forEach(button => {
        button.addEventListener('click', function () {
            const tableIndex = this.getAttribute('data-table');
            const direction = this.getAttribute('data-direction');
            const container = document.getElementById(`table-container-${tableIndex}`);

            if (!container) return;

            const scrollAmount = container.clientWidth * 0.8; // Scroll 80% of visible width

            if (direction === 'left') {
                container.scrollBy({
                    left: -scrollAmount,
                    behavior: 'smooth'
                });
            } else {
                container.scrollBy({
                    left: scrollAmount,
                    behavior: 'smooth'
                });
            }
        });
    });
});

