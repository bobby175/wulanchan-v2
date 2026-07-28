(() => {
    'use strict';

    const ROUTES = new Set(['index', 'ucapan', 'photobooth', 'hadiah', 'game', 'pesan']);
    const isFileProtocol = window.location.protocol === 'file:';

    function getRoute() {
        const locationPart = isFileProtocol
            ? window.location.hash.replace(/^#\/?/, '')
            : window.location.pathname;
        const route = locationPart.replace(/^\/+|\/+$/g, '');
        return ROUTES.has(route) ? route : 'index';
    }

    function setRoute(route, { replace = false } = {}) {
        if (!ROUTES.has(route)) return;

        if (isFileProtocol) {
            const hash = route === 'index' ? '' : `#${route}`;
            if (window.location.hash === hash) return;
            const fileUrl = `${window.location.pathname}${hash}`;
            window.history[replace ? 'replaceState' : 'pushState']({ route }, '', fileUrl);
            showRoute();
            return;
        }

        const url = `/${route}/`;
        if (window.location.pathname === url) return;
        window.history[replace ? 'replaceState' : 'pushState']({ route }, '', url);
    }

    function closeOtherViews(route) {
        const messageModal = document.getElementById('msgModal');
        const giftModal = document.getElementById('giftChoiceModal');
        const game = document.getElementById('arcadeContainer');
        const boothModal = document.getElementById('photoBoothModal');

        if (route !== 'pesan') messageModal?.classList.remove('show');
        if (route !== 'hadiah') giftModal?.classList.remove('show');
        if (route !== 'game' && game) game.style.display = 'none';
        if (route !== 'photobooth' && boothModal?.classList.contains('show')) window.photoBooth?.close();
    }

    function showRoute() {
        const route = getRoute();
        if (route === 'index') {
            if (document.getElementById('startScreen')?.style.display === 'none') window.location.reload();
            return;
        }

        closeOtherViews(route);

        requestAnimationFrame(() => {
            if (route === 'ucapan') window.birthdayApp?.openUcapan();
            if (route === 'photobooth') {
                window.birthdayApp?.openUcapan();
                window.photoBooth?.open();
            }
            if (route === 'hadiah') window.birthdayApp?.openHadiah();
            if (route === 'game') window.birthdayApp?.openGame();
            if (route === 'pesan') window.birthdayApp?.openPesan();
        });
    }

    function mapButton(id, route, options) {
        const button = document.getElementById(id);
        if (!button) return;
        button.addEventListener('click', () => setRoute(route, options), true);
    }

    document.addEventListener('DOMContentLoaded', () => {
        mapButton('openBtn', 'ucapan');
        mapButton('giftBtn', 'hadiah');
        mapButton('giftEndBtn', 'hadiah');
        mapButton('btnPlayGame', 'game');
        mapButton('btnExitGame', 'hadiah');
        mapButton('openMsgBtn', 'pesan');
        mapButton('photoBoothBtn', 'photobooth');
        mapButton('replayBtn', 'index');
        mapButton('photoBoothClose', 'ucapan', { replace: true });
        mapButton('btnCloseChoice', 'hadiah', { replace: true });
        mapButton('cancelMsgBtn', 'hadiah', { replace: true });

        showRoute();
        window.addEventListener('popstate', showRoute);
        if (isFileProtocol) window.addEventListener('hashchange', showRoute);
    });
})();
