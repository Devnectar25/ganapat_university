// Per-client rate limits for this function instance.
const WINDOW_MS = parseInt(process.env.RATE_LIMIT_WINDOW_MS || '60000', 10); // 1 minute
const MAX_REQUESTS = parseInt(process.env.RATE_LIMIT_PER_MINUTE || '30', 10); // 30 req/min

const clients = new Map();

// Periodic cleanup of stale client records
setInterval(() => {
  const now = Date.now();
  for (const [ip, data] of clients.entries()) {
    if (now - data.startTime > WINDOW_MS * 2) {
      clients.delete(ip);
    }
  }
}, 5 * 60 * 1000).unref();

function getClientIp(req) {
  const forwarded = req.headers['x-vercel-forwarded-for'] || req.headers['x-forwarded-for'];
  const first = typeof forwarded === 'string' ? forwarded.split(',')[0].trim() : '';
  return first || req.socket?.remoteAddress || 'unknown';
}

function checkRateLimit(req) {
  const ip = getClientIp(req);
  const now = Date.now();

  let record = clients.get(ip);
  if (!record || now - record.startTime > WINDOW_MS) {
    if (!record && clients.size >= 2000) {
      for (const [client, entry] of clients) {
        if (now - entry.startTime >= WINDOW_MS) clients.delete(client);
      }
      if (clients.size >= 2000) return { allowed: false, retryAfter: Math.ceil(WINDOW_MS / 1000) };
    }
    record = { startTime: now, count: 1 };
    clients.set(ip, record);
    return { allowed: true, remaining: MAX_REQUESTS - 1 };
  }

  record.count++;
  if (record.count > MAX_REQUESTS) {
    const retryAfter = Math.ceil((record.startTime + WINDOW_MS - now) / 1000);
    return { allowed: false, retryAfter: Math.max(1, retryAfter) };
  }

  return { allowed: true, remaining: MAX_REQUESTS - record.count };
}

module.exports = { checkRateLimit, getClientIp };

