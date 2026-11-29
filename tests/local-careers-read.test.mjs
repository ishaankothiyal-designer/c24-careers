import test from 'node:test';
import assert from 'node:assert/strict';
import { createLocalCareersReadFallback, hasDirectCareersConfiguration } from '../server/local-careers-read.js';
import { liveRoleHtml } from '../src/runtime/live-role.js';

const id = 'public_role_7';
const job = { id, title: 'Product Designer', cities: ['Gurgaon'], locations: [], description: '<p>Build useful products.</p>', application: { supported: true, fields: [{ key: 'firstname', label: 'First name', type: 'textfield', required: true }], locationPreference: { options: [{ value: 'Gurgaon', label: 'Gurgaon' }] } } };
const response = () => ({ headers: {}, setHeader(key, value) { this.headers[key] = value; }, end(body) { this.body = JSON.parse(body); } });
const configured = Object.fromEntries(['USERNAME', 'PASSWORD', 'JOBLIST_KEY', 'JOBDETAIL_KEY', 'SUBMITJOB_KEY'].map(name => [`DARWINBOX_${name}`, 'configured-for-test']));

test('missing local credentials serve the real public feed from a fixed GET destination only', async () => {
 const calls = [], res = response();
 const fallback = createLocalCareersReadFallback({ env: {}, fetcher: async (...args) => { calls.push(args); return { ok: true, json: async () => ({ jobs: [{ id, title: job.title }] }) }; } });
 assert.equal(await fallback({ method: 'GET', url: '/api/jobs?target=https://untrusted.invalid', headers: { Authorization: 'never-forward', Cookie: 'never-forward' } }, res), true);
 assert.equal(res.statusCode, 200); assert.deepEqual(res.body.jobs, [{ id, title: job.title }]);
 assert.equal(calls[0][0], 'https://c24-careers-chi.vercel.app/api/jobs');
 assert.deepEqual(calls[0][1].headers, { Accept: 'application/json' });
 assert.equal(calls[0][1].redirect, 'error'); assert.equal(calls[0][1].method, 'GET');
 assert.equal(res.headers['Cache-Control'], 'no-store'); assert.equal(res.headers['X-Careers-Source'], 'published-read-only');
});

test('public role details retain their identity and copy but cannot collect application data', async () => {
 const res = response();
 const fallback = createLocalCareersReadFallback({ env: {}, fetcher: async () => ({ ok: true, json: async () => ({ job: structuredClone(job) }) }) });
 await fallback({ method: 'GET', url: `/api/jobs/${id}` }, res);
 assert.equal(res.statusCode, 200); assert.equal(res.body.job.id, id); assert.equal(res.body.job.description, job.description);
 const schema = res.body.job.application;
 assert.equal(schema.readOnly, true); assert.equal(schema.supported, false); assert.deepEqual(schema.fields, []); assert.equal(schema.locationPreference, undefined);
 const html = liveRoleHtml(res.body.job);
 assert.match(html, /This local preview shows live roles/);
 assert.doesNotMatch(html, /<form\b|type="file"|name="firstname"|name="consent"/);
 assert.match(html, /type="button" disabled/);
});

test('the dev fallback never forwards application submissions or non-GET job requests', async () => {
 let calls = 0;
 const fallback = createLocalCareersReadFallback({ env: {}, fetcher: async () => { calls++; assert.fail('must not call public upstream'); } });
 const application = response();
 await fallback({ method: 'POST', url: '/api/applications' }, application);
 assert.equal(application.statusCode, 503);
 for (const method of ['POST', 'PUT', 'DELETE', 'HEAD']) {
  const res = response(); await fallback({ method, url: '/api/jobs' }, res);
  assert.equal(res.statusCode, 405); assert.equal(res.headers.Allow, 'GET');
 }
 assert.equal(await fallback({ method: 'GET', url: '/api/jobs/id/extra' }, response()), false);
 assert.equal(await fallback({ method: 'GET', url: '/api/private' }, response()), false);
 assert.equal(calls, 0);
});

test('complete direct credentials bypass the local fallback for reads and writes', async () => {
 assert.equal(hasDirectCareersConfiguration(configured), true);
 assert.equal(hasDirectCareersConfiguration({ ...configured, DARWINBOX_SUBMITJOB_KEY: '' }), false);
 const fallback = createLocalCareersReadFallback({ env: configured, fetcher: () => assert.fail('no fallback request') });
 assert.equal(await fallback({ method: 'GET', url: '/api/jobs' }, response()), false);
 assert.equal(await fallback({ method: 'POST', url: '/api/applications' }, response()), false);
});

test('missing roles, upstream failures and malformed responses have safe recoverable errors', async () => {
 for (const upstream of [
  { ok: false, status: 404 },
  { ok: false, status: 500 },
  { ok: true, json: async () => ({ job: { ...job, id: 'different' } }) },
 ]) {
  const res = response();
  await createLocalCareersReadFallback({ env: {}, fetcher: async () => upstream })({ method: 'GET', url: `/api/jobs/${id}` }, res);
  assert.equal(res.statusCode, upstream.status === 404 ? 404 : 502);
  assert.ok(res.body.error); assert.equal(res.headers['Cache-Control'], 'no-store');
 }
 const res = response();
 await createLocalCareersReadFallback({ env: {}, fetcher: async () => { throw new Error('private network failure detail'); } })({ method: 'GET', url: '/api/jobs' }, res);
 assert.equal(res.statusCode, 502); assert.doesNotMatch(res.body.error, /private/);
});
