# Local live job browsing restoration

The local server lacked all five Darwinbox server variables and returned the adapter's configuration 503 before contacting Darwinbox. The existing deployed public endpoint remained healthy, returning seven jobs during the investigation. GitHub integration notes record that credentials live in Vercel rather than source. The existing Vercel sign-in could not access the Careers project (403); no credentials were recovered or printed.

Added a Vite-development-only read path to the same existing published API. A fixed public origin and strict jobs list/detail GET path allowlist prevent arbitrary proxying. No authorization, cookies, query string or request body are forwarded. Reads have a 15s deadline, redirects are refused, stale/missing roles retain a 404 and other failures produce a recoverable 502. Complete direct environment configuration bypasses the fallback and retains the normal server-side Darwinbox implementation. There is no production routing change.

Fallback role details are marked readOnly, supported=false, expose no form fields/location preference and show a truthful local-preview availability notice with a disabled CTA. Local candidate writes are rejected before parsing; they are never forwarded upstream. No candidate submission was used for validation.

Verification:

- Local GET `/api/jobs`: 200, source header `published-read-only`, 7 original public jobs.
- Local GET using the first original public role ID: 200; readOnly=true, supported=false, fields length=0.
- Five new behavior tests cover list forwarding/metadata, read-only role UI, rejection of writes/non-GET/unmatched paths, direct-config bypass and recoverable failures. The new tests plus existing Darwinbox and live-job state suites pass 31/31.
- Changed source passes syntax and scoped whitespace checks.
- Production build passes; the pre-existing paper-letter chunk remains above Vite's 500kB warning threshold.

Local direct credentials and candidate submission are still unavailable. The task restores truthful local live job browsing, not local direct authentication or full candidate creation. No deployment, browser workaround or credential file was created. Existing unrelated work preserved.
