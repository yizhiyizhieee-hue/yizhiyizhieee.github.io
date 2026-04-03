document.addEventListener('DOMContentLoaded', function () {

    // ========== 1. Sticky Nav Active Link ========== //
    const navLinks = document.querySelectorAll('#main-nav a');
    const sections = [];

    navLinks.forEach(function (link) {
        const href = link.getAttribute('href');
        if (href && href.startsWith('#')) {
            const section = document.querySelector(href);
            if (section) {
                sections.push({ el: section, link: link });
            }
        }
    });

    function updateActiveNav() {
        const scrollPos = window.scrollY + 80;

        let current = null;
        for (let i = sections.length - 1; i >= 0; i--) {
            if (scrollPos >= sections[i].el.offsetTop) {
                current = sections[i];
                break;
            }
        }

        navLinks.forEach(function (l) {
            l.classList.remove('active');
        });

        if (current) {
            current.link.classList.add('active');
        }
    }

    // ========== 2. Back to Top Button ========== //
    const backToTop = document.getElementById('back-to-top');

    function toggleBackToTop() {
        if (window.scrollY > 500) {
            backToTop.classList.add('visible');
        } else {
            backToTop.classList.remove('visible');
        }
    }

    backToTop.addEventListener('click', function () {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });

    // ========== 3. Scroll Events (throttled) ========== //
    let ticking = false;

    function onScroll() {
        if (!ticking) {
            window.requestAnimationFrame(function () {
                updateActiveNav();
                toggleBackToTop();
                ticking = false;
            });
            ticking = true;
        }
    }

    window.addEventListener('scroll', onScroll);

    // Initial call
    updateActiveNav();
    toggleBackToTop();

    // ========== 4. Checklist Toggle ========== //
    const checkItems = document.querySelectorAll('.check-list li');

    checkItems.forEach(function (item) {
        item.addEventListener('click', function () {
            this.classList.toggle('checked');
            saveChecklistState();
        });
    });

    // Save/Load checklist state from localStorage
    function saveChecklistState() {
        const states = [];
        checkItems.forEach(function (item, index) {
            states.push(item.classList.contains('checked'));
        });
        try {
            localStorage.setItem('osaka-trip-checklist', JSON.stringify(states));
        } catch (e) {
            // localStorage not available
        }
    }

    function loadChecklistState() {
        try {
            const saved = localStorage.getItem('osaka-trip-checklist');
            if (saved) {
                const states = JSON.parse(saved);
                checkItems.forEach(function (item, index) {
                    if (states[index]) {
                        item.classList.add('checked');
                    }
                });
            }
        } catch (e) {
            // localStorage not available
        }
    }

    loadChecklistState();

    // ========== 5. Smooth Scroll for Nav Links ========== //
    navLinks.forEach(function (link) {
        link.addEventListener('click', function (e) {
            const href = this.getAttribute('href');
            if (href && href.startsWith('#')) {
                e.preventDefault();
                const target = document.querySelector(href);
                if (target) {
                    const navHeight = document.getElementById('main-nav').offsetHeight;
                    const targetPos = target.offsetTop - navHeight;
                    window.scrollTo({ top: targetPos, behavior: 'smooth' });
                }
            }
        });
    });

    // Also handle the cover CTA button
    const startBtn = document.querySelector('.btn-start');
    if (startBtn) {
        startBtn.addEventListener('click', function (e) {
            e.preventDefault();
            const href = this.getAttribute('href');
            const target = document.querySelector(href);
            if (target) {
                const navHeight = document.getElementById('main-nav').offsetHeight;
                window.scrollTo({ top: target.offsetTop - navHeight, behavior: 'smooth' });
            }
        });
    }

    // ========== 6. Animate on Scroll (simple fade-in) ========== //
    const animateElements = document.querySelectorAll(
        '.ov-card, .transport-card, .checklist-card, .note-card, .backup-plan, .info-box'
    );

    // Add initial hidden state
    animateElements.forEach(function (el) {
        el.style.opacity = '0';
        el.style.transform = 'translateY(20px)';
        el.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
    });

    function checkInView() {
        const windowHeight = window.innerHeight;

        animateElements.forEach(function (el) {
            const rect = el.getBoundingClientRect();
            if (rect.top < windowHeight - 60) {
                el.style.opacity = '1';
                el.style.transform = 'translateY(0)';
            }
        });
    }

    // Use scroll event for animation too
    let animTicking = false;

    function onScrollAnim() {
        if (!animTicking) {
            window.requestAnimationFrame(function () {
                checkInView();
                animTicking = false;
            });
            animTicking = true;
        }
    }

    window.addEventListener('scroll', onScrollAnim);
    checkInView(); // Initial check

    // ========== 7. Print functionality ========== //
    // The print button uses onclick="window.print()" directly in HTML
    // But we also add keyboard shortcut
    document.addEventListener('keydown', function (e) {
        if ((e.ctrlKey || e.metaKey) && e.key === 'p') {
            // Let browser handle default print
        }
    });

    // ========== 8. Table row hover enhancement ========== //
    const tableRows = document.querySelectorAll('.schedule-table tbody tr');
    tableRows.forEach(function (row) {
        row.addEventListener('mouseenter', function () {
            this.style.transition = 'background 0.2s';
        });
    });

    // ========== 9. Console welcome ========== //
    console.log(
        '%c🌸 大阪婚纱旅拍计划 2026.04.23-27 %c\n由资深关西旅拍规划师制作',
        'background: #c2185b; color: white; padding: 8px 16px; border-radius: 4px; font-size: 14px;',
        'color: #888; font-size: 11px;'
    );
});