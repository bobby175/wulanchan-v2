(() => {
    'use strict';

    const ROUTES = new Set(['index', 'ucapan', 'pesan']);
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

        const url = route === 'index' ? '/' : `/${route}/`;
        if (window.location.pathname === url) return;
        window.history[replace ? 'replaceState' : 'pushState']({ route }, '', url);
        showRoute();
    }

    function closeOtherViews(route) {
        const messageModal = document.getElementById('msgModal');
        if (route !== 'pesan') messageModal?.classList.remove('show');
    }

    function showRoute() {
        const route = getRoute();
        if (route === 'index') {
            window.birthdayApp?.resetViews({ showStart: true });
            return;
        }

        window.birthdayApp?.resetViews();
        closeOtherViews(route);

        requestAnimationFrame(() => {
            if (route === 'ucapan') window.birthdayApp?.openUcapan();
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
        mapButton('openMsgBtn', 'pesan');
        mapButton('replayBtn', 'index');

        // Saat browser melakukan refresh, selalu tampilkan menu awal.
        // Navigasi klik setelah halaman aktif tetap berjalan normal.
        const refreshedRoute = getRoute();
        if (refreshedRoute !== 'index') {
            const initialUrl = isFileProtocol ? `${window.location.pathname}` : '/';
            window.history.replaceState({ route: 'index' }, '', initialUrl);
        }
        showRoute();
        window.addEventListener('popstate', showRoute);
        if (isFileProtocol) window.addEventListener('hashchange', showRoute);
    });
})();
