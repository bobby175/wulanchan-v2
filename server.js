const http = require('http');
const fs = require('fs');
const path = require('path');
const os = require('os');

const ROOT = path.resolve(__dirname);
const HOST = '0.0.0.0';
const PORT = Number(process.env.PORT || process.argv[2] || 8080);
const PRIVATE_FILES = new Set(['server.js', 'start-server.bat']);
const APP_ROUTES = new Set(['index', 'ucapan', 'photobooth', 'hadiah', 'game', 'pesan']);

const MIME_TYPES = {
    '.html': 'text/html; charset=utf-8',
    '.css': 'text/css; charset=utf-8',
    '.js': 'text/javascript; charset=utf-8',
    '.json': 'application/json; charset=utf-8',
    '.jpg': 'image/jpeg',
    '.jpeg': 'image/jpeg',
    '.png': 'image/png',
    '.gif': 'image/gif',
    '.webp': 'image/webp',
    '.svg': 'image/svg+xml',
    '.ico': 'image/x-icon',
    '.mp3': 'audio/mpeg',
    '.mp4': 'video/mp4',
    '.webm': 'video/webm',
    '.wav': 'audio/wav',
    '.ogg': 'audio/ogg'
};

function sendText(response, statusCode, message) {
    response.writeHead(statusCode, {
        'Content-Type': 'text/plain; charset=utf-8',
        'Cache-Control': 'no-store'
    });
    response.end(message);
}

function resolveRequestPath(requestUrl) {
    const pathname = decodeURIComponent(new URL(requestUrl, 'http://localhost').pathname);
    const routeName = pathname.replace(/^\/+|\/+$/g, '');
    const relativePath = routeName === '' || APP_ROUTES.has(routeName)
        ? 'index.html'
        : pathname.replace(/^\/+/, '');

    if (PRIVATE_FILES.has(relativePath) || relativePath.startsWith('.')) return null;

    const absolutePath = path.resolve(ROOT, relativePath);
    if (absolutePath !== ROOT && !absolutePath.startsWith(`${ROOT}${path.sep}`)) return null;

    return absolutePath;
}

const server = http.createServer((request, response) => {
    if (request.method !== 'GET' && request.method !== 'HEAD') {
        sendText(response, 405, 'Metode tidak diizinkan.');
        return;
    }

    let filePath;
    try {
        filePath = resolveRequestPath(request.url);
    } catch {
        sendText(response, 400, 'Alamat file tidak valid.');
        return;
    }

    if (!filePath) {
        sendText(response, 404, 'File tidak ditemukan.');
        return;
    }

    fs.stat(filePath, (statError, stats) => {
        if (statError) {
            sendText(response, statError.code === 'ENOENT' ? 404 : 500, 'File tidak ditemukan.');
            return;
        }

        const finalPath = stats.isDirectory() ? path.join(filePath, 'index.html') : filePath;
        const extension = path.extname(finalPath).toLowerCase();

        fs.readFile(finalPath, (readError, data) => {
            if (readError) {
                sendText(response, readError.code === 'ENOENT' ? 404 : 500, 'File tidak dapat dibuka.');
                return;
            }

            response.writeHead(200, {
                'Content-Type': MIME_TYPES[extension] || 'application/octet-stream',
                'Content-Length': data.length,
                'Cache-Control': 'no-store, max-age=0'
            });

            response.end(request.method === 'HEAD' ? undefined : data);
        });
    });
});

function getLanAddresses() {
    return Object.values(os.networkInterfaces())
        .flat()
        .filter(Boolean)
        .filter((address) => address.family === 'IPv4' && !address.internal)
        .map((address) => address.address)
        .sort((a, b) => {
            const rank = (ip) => ip.startsWith('192.168.') ? 0 : ip.startsWith('10.') ? 1 : ip.startsWith('172.') ? 2 : 3;
            return rank(a) - rank(b);
        });
}

server.on('error', (error) => {
    if (error.code === 'EADDRINUSE') {
        console.error(`Port ${PORT} sedang dipakai. Coba jalankan: node server.js 8081`);
    } else {
        console.error(error.message);
    }
    process.exitCode = 1;
});

server.listen(PORT, HOST, () => {
    console.log('Server ulang tahun Wulan sudah aktif.');
    console.log(`Laptop : http://localhost:${PORT}`);

    const addresses = getLanAddresses();
    if (addresses.length === 0) {
        console.log('Alamat HP belum ditemukan. Pastikan laptop tersambung ke Wi-Fi.');
    } else {
        addresses.forEach((address) => console.log(`HP     : http://${address}:${PORT}`));
    }

    console.log('Tekan Ctrl+C untuk menghentikan server.');
});
