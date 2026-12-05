/* ============================================================================
   ELECTROTALK - INTERACTIVE SCRIPT (script.js)
   ----------------------------------------------------------------------------
   You do NOT need to edit this file when adding new pages, videos, or
   dashboards! It automatically reads the sections and buttons you put in
   index.html.
   ============================================================================ */

document.addEventListener('DOMContentLoaded', () => {
    // ------------------------------------------------------------------------
    // 1. MULTI-PAGE NAVIGATION (Browse pages without scrolling down one long page)
    // ------------------------------------------------------------------------
    const pages = document.querySelectorAll('.page');
    const pageLinks = document.querySelectorAll('[data-page-link]');

    function showPage(pageName, updateHash = true) {
        const targetId = `page-${pageName}`;
        const targetPage = document.getElementById(targetId);

        // If the requested page doesn't exist, fall back to "home"
        const activeName = targetPage ? pageName : 'home';

        pages.forEach((section) => {
            section.classList.toggle('active', section.id === `page-${activeName}`);
        });

        pageLinks.forEach((link) => {
            const linkTarget = link.getAttribute('data-page-link');
            link.classList.toggle('active', linkTarget === activeName);
        });

        if (updateHash && window.location.hash !== `#${activeName}`) {
            history.pushState(null, '', `#${activeName}`);
        }

        closeDrawer();
        window.scrollTo({ top: 0, behavior: 'smooth' });
    }

    // Listen to clicks on any link with data-page-link="page-name"
    document.addEventListener('click', (event) => {
        const link = event.target.closest('[data-page-link]');
        if (!link) return;

        event.preventDefault();
        const pageName = link.getAttribute('data-page-link');
        showPage(pageName);
    });

    // Support browser Back / Forward buttons and direct #hash URLs
    function syncPageFromHash() {
        const hash = window.location.hash.replace('#', '').trim();
        if (hash) {
            showPage(hash, false);
        } else {
            showPage('home', false);
        }
    }

    window.addEventListener('hashchange', syncPageFromHash);

    // ------------------------------------------------------------------------
    // 2. THREE-LINE MENU DRAWER (Slide-out Page Browser)
    // ------------------------------------------------------------------------
    const menuToggle = document.getElementById('menu-toggle');
    const drawerClose = document.getElementById('drawer-close');
    const drawer = document.getElementById('page-drawer');
    const backdrop = document.getElementById('drawer-backdrop');

    function openDrawer() {
        if (!drawer || !backdrop) return;
        drawer.classList.add('open');
        backdrop.classList.add('open');
        drawer.setAttribute('aria-hidden', 'false');
        if (menuToggle) menuToggle.setAttribute('aria-expanded', 'true');
    }

    function closeDrawer() {
        if (!drawer || !backdrop) return;
        drawer.classList.remove('open');
        backdrop.classList.remove('open');
        drawer.setAttribute('aria-hidden', 'true');
        if (menuToggle) menuToggle.setAttribute('aria-expanded', 'false');
    }

    if (menuToggle) menuToggle.addEventListener('click', openDrawer);
    if (drawerClose) drawerClose.addEventListener('click', closeDrawer);
    if (backdrop) backdrop.addEventListener('click', closeDrawer);

    document.addEventListener('keydown', (event) => {
        if (event.key === 'Escape') closeDrawer();
    });

    syncPageFromHash();

    // ------------------------------------------------------------------------
    // 3. YOUTUBE & FACEBOOK CHANNEL CONTENT SWITCHER
    // ------------------------------------------------------------------------
    const channelCards = document.querySelectorAll('[data-channel]');
    const mediaTabs = document.querySelectorAll('[data-media-tab]');
    const mediaPanels = document.querySelectorAll('.media-panel');
    const mediaViewer = document.getElementById('media-viewer');

    function selectChannel(channelName, scrollToViewer = false) {
        // Highlight selected top card (YouTube left / Facebook right)
        channelCards.forEach((card) => {
            card.classList.toggle('selected', card.getAttribute('data-channel') === channelName);
        });

        // Highlight tab button
        mediaTabs.forEach((tab) => {
            tab.classList.toggle('active', tab.getAttribute('data-media-tab') === channelName);
        });

        // Show matching content panel underneath
        mediaPanels.forEach((panel) => {
            panel.classList.toggle('active', panel.id === `panel-${channelName}`);
        });

        if (scrollToViewer && mediaViewer) {
            mediaViewer.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
        }
    }

    channelCards.forEach((card) => {
        card.addEventListener('click', (event) => {
            // If user clicked an external link inside the card, let that link open normally
            if (event.target.closest('a[target="_blank"]')) return;
            const channelName = card.getAttribute('data-channel');
            selectChannel(channelName, true);
        });

        card.addEventListener('keydown', (event) => {
            if (event.key === 'Enter' || event.key === ' ') {
                event.preventDefault();
                const channelName = card.getAttribute('data-channel');
                selectChannel(channelName, true);
            }
        });
    });

    mediaTabs.forEach((tab) => {
        tab.addEventListener('click', () => {
            const channelName = tab.getAttribute('data-media-tab');
            selectChannel(channelName, false);
        });
    });

    // ------------------------------------------------------------------------
    // 4. ON-SITE YOUTUBE VIDEO PLAYER
    // ------------------------------------------------------------------------
    const youtubeIframe = document.getElementById('youtube-iframe');
    const videoPlaceholder = document.getElementById('video-placeholder');
    const videoItems = document.querySelectorAll('.video-item');

    // Accepts either a full YouTube URL OR an 11-character video ID
    function extractYouTubeId(input) {
        if (!input) return '';
        const trimmed = input.trim();
        if (!trimmed || trimmed.toUpperCase() === 'COMING_SOON') return '';

        // Match standard watch?v=, youtu.be/, /embed/, or /shorts/ URLs
        const urlMatch = trimmed.match(/(?:v=|youtu\.be\/|embed\/|shorts\/)([a-zA-Z0-9_-]{11})/);
        if (urlMatch) return urlMatch[1];

        // Match raw 11-character YouTube video ID
        if (/^[a-zA-Z0-9_-]{11}$/.test(trimmed)) return trimmed;

        return '';
    }

    function loadYouTubeVideo(item) {
        videoItems.forEach((btn) => btn.classList.remove('active'));
        item.classList.add('active');

        const rawId = item.getAttribute('data-youtube-id');
        const videoId = extractYouTubeId(rawId);

        if (videoId && youtubeIframe && videoPlaceholder) {
            youtubeIframe.src = `https://www.youtube-nocookie.com/embed/${videoId}?rel=0`;
            youtubeIframe.style.display = 'block';
            videoPlaceholder.style.display = 'none';
        } else if (youtubeIframe && videoPlaceholder) {
            youtubeIframe.src = '';
            youtubeIframe.style.display = 'none';
            videoPlaceholder.style.display = 'flex';
        }
    }

    videoItems.forEach((item) => {
        item.addEventListener('click', () => loadYouTubeVideo(item));
    });

    if (videoItems.length > 0) {
        loadYouTubeVideo(videoItems[0]);
    }

    // ------------------------------------------------------------------------
    // 5. DASHBOARD CATEGORY FILTER (Physics / Electronics / Engineering)
    // ------------------------------------------------------------------------
    const filterButtons = document.querySelectorAll('.filter-btn');
    const dashboardCards = document.querySelectorAll('#page-dashboards .dashboard-card');

    filterButtons.forEach((btn) => {
        btn.addEventListener('click', () => {
            const category = btn.getAttribute('data-filter');

            filterButtons.forEach((b) => b.classList.remove('active'));
            btn.classList.add('active');

            dashboardCards.forEach((card) => {
                const cardCategory = card.getAttribute('data-category');
                const shouldShow = category === 'all' || cardCategory === category;
                card.classList.toggle('hidden', !shouldShow);
            });
        });
    });
});
