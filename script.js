document.addEventListener('DOMContentLoaded', () => {
    const config = window.portfolioConfig;
    if (!config) {
        console.error('Config not found!');
        return;
    }

    // --- Style Switcher ---
    const LEGACY_STYLES = { 'sharp-dark': 'indigo', 'carbon': 'indigo', 'bold-showcase': 'indigo', 'swiss-light': 'paper' };
    const VALID_STYLES = ['indigo', 'paper', 'classic'];
    const STORAGE_KEY = 'portfolio-style';
    const switcher = document.getElementById('style-switcher');
    const root = document.documentElement;

    const resolveTheme = (theme) => {
        const mapped = LEGACY_STYLES[theme] || theme;
        return VALID_STYLES.includes(mapped) ? mapped : 'indigo';
    };

    const getActiveTheme = () => resolveTheme(root.getAttribute('data-theme') || 'indigo');

    const applyTheme = (theme) => {
        const resolved = resolveTheme(theme);
        root.setAttribute('data-theme', resolved);
        if (switcher && switcher.value !== resolved) {
            switcher.value = resolved;
        }
        try {
            localStorage.setItem(STORAGE_KEY, resolved);
        } catch (e) {
            // Ignore storage errors (e.g. private browsing)
        }
        scheduleParallaxUpdate();
    };

    const currentTheme = getActiveTheme();
    if (switcher) {
        switcher.value = currentTheme;
        switcher.addEventListener('change', (e) => {
            applyTheme(e.target.value);
        });
    }

    // --- Profile Section ---
    const profile = config.profile || {};
    const topbarBrand = document.getElementById('topbar-brand');
    if (topbarBrand) {
        topbarBrand.textContent = profile.name || '';
    }

    document.getElementById('profile-name').textContent = profile.name || '';
    document.getElementById('profile-tagline').textContent = profile.tagline || '';
    document.getElementById('profile-description').textContent = profile.description || '';

    const profilePic = document.getElementById('profile-picture');
    profilePic.src = profile.picture || '';
    profilePic.alt = profile.name ? `${profile.name} portrait` : 'Profile';

    // QR Code Popover Toggle
    const qrBtn = document.getElementById('qr-toggle-btn');
    const qrContainer = document.getElementById('qr-container');
    if (qrBtn && qrContainer) {
        const setQrOpen = (open) => {
            qrContainer.classList.toggle('hidden', !open);
            qrBtn.setAttribute('aria-expanded', String(open));
        };

        qrBtn.addEventListener('click', (e) => {
            e.stopPropagation();
            setQrOpen(qrContainer.classList.contains('hidden'));
        });

        document.addEventListener('click', (e) => {
            if (!qrContainer.classList.contains('hidden') && !qrContainer.contains(e.target) && e.target !== qrBtn) {
                setQrOpen(false);
            }
        });

        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape' && !qrContainer.classList.contains('hidden')) {
                setQrOpen(false);
            }
        });
    }

    // Social Links
    const socialContainer = document.getElementById('social-links');
    if (profile.email) {
        const link = document.createElement('a');
        link.href = 'mailto:' + profile.email;
        link.target = '_blank';
        link.rel = 'noopener noreferrer';
        link.className = 'social-btn';
        link.textContent = 'Email';
        socialContainer.appendChild(link);
    }
    if (profile.social) {
        Object.entries(profile.social).forEach(([platform, url]) => {
            const link = document.createElement('a');
            link.href = url;
            link.target = '_blank';
            link.rel = 'noopener noreferrer';
            link.className = 'social-btn';
            link.textContent = platform.charAt(0).toUpperCase() + platform.slice(1);
            socialContainer.appendChild(link);
        });
    }

    // --- Skills Section ---
    const skillsContainer = document.getElementById('skills-list');
    (config.skills || []).forEach((skill) => {
        const badge = document.createElement('span');
        badge.className = 'skill-badge';
        badge.textContent = skill;
        skillsContainer.appendChild(badge);
    });

    // --- Projects Sections (generic renderer driven by config.js) ---
    const projectMediaNodes = [];

    const createProjectCard = (project) => {
        const card = document.createElement('article');
        card.className = 'project-card';

        const media = document.createElement('div');
        media.className = 'project-media';

        const img = document.createElement('img');
        img.src = project.image || 'https://via.placeholder.com/600x400';
        img.alt = project.title || '';
        img.loading = 'lazy';
        img.className = 'project-image';
        media.appendChild(img);
        projectMediaNodes.push(media);

        const content = document.createElement('div');
        content.className = 'project-body';

        const title = document.createElement('h3');
        title.className = 'project-title';
        title.textContent = project.title || '';

        const desc = document.createElement('p');
        desc.className = 'project-desc';
        desc.textContent = project.description || '';

        content.appendChild(title);
        content.appendChild(desc);

        if (project.link) {
            const link = document.createElement('a');
            link.href = project.link;
            link.target = '_blank';
            link.rel = 'noopener noreferrer';
            link.className = 'project-link';
            link.innerHTML = `<span>View Project</span><svg width="16" height="16" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 8l4 4m0 0l-4 4m4-4H3"></path></svg>`;
            content.appendChild(link);
        }

        card.appendChild(media);
        card.appendChild(content);
        return card;
    };

    const renderProjects = (sectionHyphen) => {
        const key = sectionHyphen.replace(/-/g, '_');
        const titleCfg = config[`${key}_title`] || {};

        const titleEl = document.getElementById(`${sectionHyphen}-title`);
        if (titleCfg.title && titleEl) titleEl.textContent = titleCfg.title;

        const descEl = document.getElementById(`${sectionHyphen}-description`);
        if (titleCfg.description && descEl) descEl.textContent = titleCfg.description;

        const container = document.getElementById(`${sectionHyphen}-grid`);
        if (!container) return;

        (config[key] || []).forEach((project) => {
            container.appendChild(createProjectCard(project));
        });
    };

    // Render all project sections declared in config
    ['commercial-projects', 'school-projects', 'side-projects'].forEach(renderProjects);

    // --- Lightweight Scroll Parallax & Reactive Background ---
    const reducedMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let parallaxRaf = 0;

    function updateParallax() {
        parallaxRaf = 0;
        if (reducedMotion) return;

        const theme = getActiveTheme();
        if (theme === 'classic') return;

        root.style.setProperty('--scroll-y', String(window.scrollY || 0));

        if (theme === 'indigo') {
            const vh = window.innerHeight || 800;
            const halfVh = vh * 0.5;
            for (let i = 0; i < projectMediaNodes.length; i++) {
                const media = projectMediaNodes[i];
                const rect = media.getBoundingClientRect();
                if (rect.bottom < -120 || rect.top > vh + 120) continue;
                const center = rect.top + rect.height * 0.5;
                const progress = Math.max(-1, Math.min(1, (center - halfVh) / vh));
                const shift = (progress * -14).toFixed(2);
                media.style.setProperty('--media-shift', `${shift}px`);
            }
        }
    }

    function scheduleParallaxUpdate() {
        if (reducedMotion || parallaxRaf) return;
        parallaxRaf = window.requestAnimationFrame(updateParallax);
    }

    if (!reducedMotion) {
        window.addEventListener('scroll', scheduleParallaxUpdate, { passive: true });
        window.addEventListener('resize', scheduleParallaxUpdate, { passive: true });
        scheduleParallaxUpdate();
    }

    // --- Footer ---
    document.getElementById('year').textContent = new Date().getFullYear();
    document.getElementById('footer-name').textContent = profile.name || '';
});
