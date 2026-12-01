import { json } from './http.js';

// Imported only by Vite's configureServer middleware, never by API functions.
const PUBLIC_ORIGIN = 'https://c24-careers-chi.vercel.app';
const credentials = ['DARWINBOX_USERNAME', 'DARWINBOX_PASSWORD', 'DARWINBOX_JOBLIST_KEY', 'DARWINBOX_JOBDETAIL_KEY', 'DARWINBOX_SUBMITJOB_KEY'];
const detailPath = /^\/api\/jobs\/([a-zA-Z0-9_-]+)$/;
const localApplicationNotice = 'This local preview shows live roles. Applications are disabled here until the recruitment service is configured.';

export function hasDirectCareersConfiguration(env) {
  return credentials.every(key => Boolean(env[key]));
}

export function createLocalCareersReadFallback({ env = process.env, fetcher = fetch } = {}) {
  return async function localCareersRead(req, res) {
    if (hasDirectCareersConfiguration(env)) return false;
    const path = new URL(req.url, 'http://localhost').pathname;
    // Fail before parsing personal data; never forward candidate writes.
    if (path === '/api/applications' && req.method === 'POST') {
      json(res, 503, { error: localApplicationNotice });
      return true;
    }
    const detail = path.match(detailPath);
    if (path !== '/api/jobs' && !detail) return false;
    if (req.method !== 'GET') {
      res.setHeader('Allow', 'GET');
      json(res, 405, { error: 'Method not allowed.' });
      return true;
    }
    try {
      // Fixed destination, allowlisted paths, no inbound headers/cookies/query.
      const response = await fetcher(PUBLIC_ORIGIN + path, {
        method: 'GET', redirect: 'error', signal: AbortSignal.timeout(15000),
        headers: { Accept: 'application/json' },
      });
      if (detail && response.status === 404) {
        json(res, 404, { error: 'This role is no longer available.' });
        return true;
      }
      if (!response.ok) throw new Error('Public jobs unavailable');
      const body = await response.json();
      if (detail) {
        if (!body?.job || body.job.id !== detail[1] || !body.job.application) throw new Error('Invalid public role');
        body.job.application = { ...body.job.application, fields: [], locationPreference: undefined,
          supported: false, readOnly: true, unavailableMessage: localApplicationNotice };
      } else if (!Array.isArray(body?.jobs)) throw new Error('Invalid public jobs');
      res.setHeader('X-Careers-Source', 'published-read-only');
      json(res, 200, body);
    } catch {
      json(res, 502, { error: 'Live roles could not be loaded. Please try again.' });
    }
    return true;
  };
}
