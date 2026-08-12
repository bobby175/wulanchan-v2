const ALLOWED_ORIGINS = new Set([
    'https://www.wulanchan.biz.id',
    'https://wulanchan.biz.id'
]);

module.exports = async function handler(request, response) {
    const requestOrigin = request.headers.origin || '';
    const origin = ALLOWED_ORIGINS.has(requestOrigin) ? requestOrigin : 'https://www.wulanchan.biz.id';
    response.setHeader('Access-Control-Allow-Origin', origin);
    response.setHeader('Vary', 'Origin');
    response.setHeader('Access-Control-Allow-Methods', 'POST, OPTIONS');
    response.setHeader('Access-Control-Allow-Headers', 'Content-Type');
    response.setHeader('Cache-Control', 'no-store');

    if (request.method === 'OPTIONS') return response.status(204).end();
    if (request.method !== 'POST') return response.status(405).json({ error: 'Method not allowed' });

    const databaseUrl = String(process.env.FIREBASE_DATABASE_URL || '').replace(/\/$/, '');
    const databaseSecret = String(process.env.FIREBASE_DATABASE_SECRET || process.env.FIREBASE_DATABASE_TOKEN || '');
    if (!databaseUrl || !databaseSecret) {
        return response.status(500).json({ error: 'Firebase server environment is not configured' });
    }

    let body;
    try {
        body = typeof request.body === 'string' ? JSON.parse(request.body || '{}') : (request.body || {});
    } catch {
        return response.status(400).json({ error: 'Invalid JSON body' });
    }
    const message = typeof body.message === 'string' ? body.message.trim() : '';
    if (!message || message.length > 1000) {
        return response.status(400).json({ error: 'Message must contain 1-1000 characters' });
    }

    const firebaseResponse = await fetch(`${databaseUrl}/birthday_messages.json?auth=${encodeURIComponent(databaseSecret)}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message, timestamp: { '.sv': 'timestamp' }, date: new Date().toISOString() })
    });
    if (!firebaseResponse.ok) return response.status(502).json({ error: 'Firebase rejected the message' });
    return response.status(201).json({ ok: true });
};
