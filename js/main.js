/* ==========================================================================
   PORTFOLIO INTERACTIVITY (Theme Toggle, Scroll Reveal, Filters, Typewriter)
   ========================================================================== */
document.addEventListener('DOMContentLoaded', () => {
    initThemeToggle();
    initNavbarScroll();
    initMobileNav();
    initScrollProgress();
    initScrollReveal();
    initTypewriter();
    initProjectFilter();
    initVideoEmbeds();
});

/* 1. Light / Dark Theme Toggle */
function initThemeToggle() {
    const toggleBtn = document.getElementById('theme-toggle');
    const themeIcon = document.getElementById('theme-icon');
    const root = document.documentElement;
    if (!toggleBtn || !themeIcon) return;

    const savedTheme = localStorage.getItem('portfolio-theme') || 'dark';
    applyTheme(savedTheme);

    toggleBtn.addEventListener('click', () => {
        const nextTheme = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
        applyTheme(nextTheme);
        localStorage.setItem('portfolio-theme', nextTheme);
    });

    function applyTheme(theme) {
        root.setAttribute('data-theme', theme);
        themeIcon.className = theme === 'dark' ? 'fa-solid fa-sun' : 'fa-solid fa-moon';
    }
}

/* 2. Navbar Scroll Elevation */
function initNavbarScroll() {
    const navbar = document.getElementById('navbar');
    if (!navbar) return;

    const onScroll = () => {
        navbar.classList.toggle('is-scrolled', window.scrollY > 24);
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
}

/* 3. Mobile Navigation Drawer */
function initMobileNav() {
    const navToggle = document.getElementById('nav-toggle');
    const navMenu = document.getElementById('nav-menu');
    const navLinks = document.querySelectorAll('.nav-menu__link');
    if (!navToggle || !navMenu) return;

    const closeMenu = () => {
        navMenu.classList.remove('is-open');
        navToggle.setAttribute('aria-expanded', 'false');
        const icon = navToggle.querySelector('i');
        if (icon) icon.className = 'fa-solid fa-bars';
    };

    navToggle.addEventListener('click', () => {
        const isOpen = navMenu.classList.toggle('is-open');
        navToggle.setAttribute('aria-expanded', String(isOpen));
        const icon = navToggle.querySelector('i');
        if (icon) icon.className = isOpen ? 'fa-solid fa-xmark' : 'fa-solid fa-bars';
    });

    navLinks.forEach(link => link.addEventListener('click', closeMenu));
}

/* 4. 4-Color Scroll Progress Bar */
function initScrollProgress() {
    const progressEl = document.getElementById('scroll-progress');
    if (!progressEl) return;

    window.addEventListener('scroll', () => {
        const maxScroll = document.documentElement.scrollHeight - document.documentElement.clientHeight;
        const pct = maxScroll > 0 ? (window.scrollY / maxScroll) * 100 : 0;
        progressEl.style.width = `${pct}%`;
    }, { passive: true });
}

/* 5. Scroll Reveal, Skill Meter Animation & Active Nav Highlight */
function initScrollReveal() {
    const reveals = document.querySelectorAll('.reveal');
    const skillFills = document.querySelectorAll('.skill-meter__fill');
    const sections = document.querySelectorAll('main section[id]');
    const navLinks = document.querySelectorAll('.nav-menu__link');

    const revealObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (!entry.isIntersecting) return;
            entry.target.classList.add('is-visible');

            if (entry.target.id === 'skills') {
                skillFills.forEach(bar => {
                    bar.style.width = bar.getAttribute('data-width') || '0%';
                });
            }

            observer.unobserve(entry.target);
        });
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

    reveals.forEach(el => revealObserver.observe(el));

    const navObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (!entry.isIntersecting) return;
            const id = entry.target.id;
            navLinks.forEach(link => {
                link.classList.toggle('is-active', link.getAttribute('href') === `#${id}`);
            });
        });
    }, { threshold: 0.35 });

    sections.forEach(sec => navObserver.observe(sec));
}

/* 6. Typewriter Effect */
function initTypewriter() {
    const target = document.getElementById('typewriter');
    if (!target) return;

    const roles = [
        'Unity Game Developer',
        'C# & Multiplayer Engineer',
        'Full Stack & WebGL Developer',
        'Unity Editor Tooling Builder'
    ];

    let roleIndex = 0;
    let charIndex = roles[0].length;
    let isDeleting = true;

    const tick = () => {
        const current = roles[roleIndex];

        if (isDeleting) {
            charIndex--;
            target.textContent = current.slice(0, charIndex);
            if (charIndex === 0) {
                isDeleting = false;
                roleIndex = (roleIndex + 1) % roles.length;
                setTimeout(tick, 350);
                return;
            }
            setTimeout(tick, 45);
        } else {
            charIndex++;
            target.textContent = current.slice(0, charIndex);
            if (charIndex === current.length) {
                isDeleting = true;
                setTimeout(tick, 1800);
                return;
            }
            setTimeout(tick, 85);
        }
    };

    setTimeout(tick, 1600);
}

/* 7. Project Category Filter */
function initProjectFilter() {
    const tabs = document.querySelectorAll('.filter-tab');
    const cards = document.querySelectorAll('.project-card');
    if (!tabs.length || !cards.length) return;

    tabs.forEach(tab => {
        tab.addEventListener('click', () => {
            tabs.forEach(t => t.classList.remove('is-active'));
            tab.classList.add('is-active');

            const filter = tab.getAttribute('data-filter');
            cards.forEach(card => {
                const category = card.getAttribute('data-category');
                const show = filter === 'all' || category === filter;
                card.classList.toggle('is-hidden', !show);
            });
        });
    });
}

/* 8. YouTube Embed Fallback for Local file:// Preview */
function initVideoEmbeds() {
    if (window.location.protocol !== 'file:') return;

    document.querySelectorAll('.project-card__media iframe[src*="youtube.com/embed/"]').forEach(iframe => {
        const match = iframe.src.match(/youtube\.com\/embed\/([^?&/]+)/);
        if (!match) return;

        const videoId = match[1];
        const link = document.createElement('a');
        link.className = 'video-fallback';
        link.href = `https://www.youtube.com/watch?v=${videoId}`;
        link.target = '_blank';
        link.rel = 'noopener';
        link.title = iframe.title || 'Watch Video on YouTube';
        link.innerHTML = `
            <img src="https://i.ytimg.com/vi/${videoId}/hqdefault.jpg" alt="${iframe.title || 'YouTube Demo'}" loading="lazy">
            <span class="video-fallback__play">
                <span class="video-fallback__icon"><i class="fa-solid fa-play"></i></span>
            </span>
        `;

        iframe.replaceWith(link);
    });
}
