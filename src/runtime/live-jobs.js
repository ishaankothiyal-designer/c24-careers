import { ROLE_CATEGORIES, roleCategory, orderRoles } from '../role-categories.js';
import { roleProblem, roleSummary } from '../role-problems.js';
import { initializeProblemCarousel } from './problem-filters.js';
import { initializeCraftButtons } from './craft-buttons.js';

export const escape = value => String(value ?? '').replace(/[&<>"']/g, ch => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[ch]));
export async function apiJson(path, options = {}) {
  const fallback = 'The careers service is temporarily unavailable. We couldn’t load the open roles. Please try again.';
  const controller = new AbortController();
  const abort = () => controller.abort(options.signal?.reason);
  if (options.signal?.aborted) abort();
  else options.signal?.addEventListener('abort', abort, { once: true });
  let response, body, timer;
  try {
    // Bound the complete read, including a stalled JSON body. A failed read
    // releases the shared jobs promise so the existing retry can start fresh.
    const deadline = new Promise((_, reject) => {
      timer = setTimeout(() => {
        reject(new Error('Loading roles is taking too long. Please try again.'));
        controller.abort();
      }, 20000);
    });
    ({ response, body } = await Promise.race([
      (async () => {
        const response = await fetch(path, { ...options, signal: controller.signal });
        return { response, body: await response.json() };
      })(),
      deadline,
    ]));
  } catch (error) {
    if (error.name === 'AbortError') throw error;
    if (controller.signal.aborted && !options.signal?.aborted) throw error;
    throw new Error(fallback);
  } finally {
    clearTimeout(timer);
    options.signal?.removeEventListener('abort', abort);
  }
  if (!response.ok) throw new Error(typeof body?.error === 'string' ? body.error : fallback);
  return body;
}
let jobsPromise;
const jobs = () => jobsPromise ||= apiJson('/api/jobs').then(body => {
  if (!Array.isArray(body?.jobs)) throw new Error('We couldn’t load the open roles. Please try again.');
  return body.jobs;
}).catch(error => { jobsPromise = null; throw error; });
// Keep long, valid location lists readable without suggesting a single primary city.
export const getLiveJobs = jobs;
export const roleMetadata = job => {
  const cities = [...new Set(job.cities || [])];
  const place = cities.length > 3 ? `${cities.length} locations` : cities.join(', ');
  return [place, job.employmentType, job.remote ? 'Remote' : ''].filter(Boolean).join(' · ');
};
export function roleExperience(job) {
  const from = Number(job.experienceFrom), to = Number(job.experienceTo);
  if (!Number.isFinite(from) || !Number.isFinite(to) || to < from || to <= 0) return '';
  // A very broad source range is not a useful card-level qualification.
  // Preserve the complete source requirements in role details.
  if (to - from > 5) return 'Experience requirements in role details';
  return from === to ? `${to} ${to === 1 ? 'year' : 'years'} of experience` : `${from}–${to} years of experience`;
}

export function liveJobCard(job, listing = false) {
  const href = `/careers/roles/${encodeURIComponent(job.id)}/`;
  const title = escape(job.title), department = escape(job.department);
  const heading = listing ? 'h2' : 'h3';
  const actionLabel = listing ? 'View role details' : 'View problem';
  return `<a class="${listing ? 'careers-card' : 'problem-card'} role-card" href="${href}" data-transition-prevent aria-label="${actionLabel}: ${escape(roleProblem(job))}. ${title}" data-job-id="${escape(job.id)}" ${listing ? 'data-department' : 'data-problem-craft'}="${department}"><${heading} class="role-card__title" data-no-roll>${escape(roleProblem(job))}</${heading}>${listing ? `<p class="role-card__official-title">${title}</p>` : ''}<p class="role-card__summary">${escape(roleSummary(job))}</p><span class="role-card__link" aria-hidden="true"><span class="role-card__link-label">${actionLabel} <span>↗</span></span></span></a>`;
}

export function jobsEmptyStateHtml(listing = true) {
  return `<section class="jobs-empty" data-job-empty hidden aria-labelledby="jobs-empty-title">
    <h2 id="jobs-empty-title" data-job-empty-title data-no-roll>No matching roles</h2>
    <p data-job-empty-copy>${listing ? 'Try a different keyword, location or department. Your next role might be one filter away.' : 'Try another category, or view all open roles.'}</p>
    <button class="craft-button btn-bubble-arrow btn-bubble-arrow--black" type="button" data-job-reset><span class="craft-button-label">${listing ? 'View all open roles ↗' : 'View problems ↗'}</span></button>
  </section>`;
}

export function initializeLiveJobs() {
  document.querySelectorAll('[data-live-jobs]').forEach(root => {
    if (root.dataset.jobsReady) return;
    root.dataset.jobsReady = 'true';
    const listing = root.dataset.liveJobs === 'listing';
    const results = root.querySelector('[data-job-results]'), status = root.querySelector('[data-job-status]');
    const filters = root.querySelector('[data-job-filters]'), search = root.querySelector('[data-job-search]'), location = root.querySelector('[data-job-location]');
    const retry = root.querySelector('[data-job-retry]'), clear = root.querySelector('[data-job-clear]');
    results.insertAdjacentHTML('afterend', jobsEmptyStateHtml(listing));
    const empty = root.querySelector('[data-job-empty]');
    // IDs must remain unique if more than one role feed is mounted.
    const emptyTitle = `jobs-empty-title-${root.dataset.liveJobs}`;
    empty.setAttribute('aria-labelledby', emptyTitle);
    empty.querySelector('[data-job-empty-title]').id = emptyTitle;
    initializeCraftButtons(empty);
    let all = [], selected = 'All', carousel;
    const render = (updateUrl = false) => {
      const query = search?.value.trim().toLowerCase() || '', city = location?.value || '';
      const visible = all.filter(job => (selected === 'All' || roleCategory(job) === selected) && (!city || job.cities.includes(city)) && (!query || `${job.title} ${job.department} ${roleCategory(job)} ${job.cities.join(' ')}`.toLowerCase().includes(query)));
      [...results.children].forEach(card => { card.hidden = !visible.some(job => job.id === card.dataset.jobId); });
      status.textContent = visible.length ? `${visible.length} ${visible.length === 1 ? 'open role' : 'open roles'} · ${selected === 'All' ? 'All departments' : selected}` : all.length ? 'No open roles match these filters.' : 'There are no public openings right now. Please check back soon.';
      results.hidden = visible.length === 0;
      empty.hidden = visible.length > 0;
      empty.querySelector('[data-job-empty-title]').textContent = all.length ? 'No matching roles' : 'No open roles right now';
      empty.querySelector('[data-job-empty-copy]').textContent = all.length ? (listing ? 'Try a different keyword, location or department. Your next role might be one filter away.' : 'Try another category, or view all open roles.') : 'There are no open roles right now. Check back soon to find the work you’d like to own.';
      empty.querySelector('[data-job-reset]').hidden = !all.length;
      const controls = root.querySelector('.carousel-side-controls, .problem-carousel__controls');
      if (controls) controls.hidden = visible.length === 0;
      filters.querySelectorAll('button').forEach(button => button.setAttribute('aria-pressed', String(button.dataset.jobDepartment === selected)));
      clear.hidden = selected === 'All' && !query && !city;
      carousel?.reset();
      if (updateUrl && listing) {
        const url = new URL(window.location.href);
        for (const [name, value] of [['department', selected === 'All' ? '' : selected], ['q', search.value.trim()], ['location', city]]) value ? url.searchParams.set(name, value) : url.searchParams.delete(name);
        history.replaceState(history.state, '', url);
      }
      window.dispatchEvent(new Event('resize'));
    };
    const load = async () => {
      root.dataset.jobState='loading';
      empty.hidden = true; status.textContent = 'Loading open roles…'; retry.hidden = true; results.setAttribute('aria-busy', 'true');
      try {
        all = orderRoles(await jobs());
        root.dataset.jobState='ready';
        filters.hidden = false;
        const departments = ROLE_CATEGORIES;
        filters.innerHTML = ['All', ...departments].map(department => `<button type="button" class="careers-filter" data-job-department="${escape(department)}" aria-pressed="${department === 'All'}">${escape(department)}</button>`).join('');
        carousel?.destroy();carousel=undefined;
        results.innerHTML = all.map(job => liveJobCard(job, listing)).join('');
        initializeCraftButtons(results);
        if (location) {
          location.innerHTML = '<option value="">All locations</option>' + [...new Set(all.flatMap(job => job.cities))].sort().map(city => `<option value="${escape(city)}">${escape(city)}</option>`).join('');
          const params = new URLSearchParams(window.location.search);
          const requested = params.get('department');
          const legacyRole = all.find(job => job.department === requested);
          selected = departments.includes(requested) ? requested : legacyRole ? roleCategory(legacyRole) : 'All';
          search.value = params.get('q') || ''; location.value = params.get('location') || '';
        }
        if (!listing && !carousel) carousel = initializeProblemCarousel(root, [...results.children]);
        render();
      } catch (error) {
        root.dataset.jobState='error'; results.hidden = true; filters.hidden = true; clear.hidden = true;
        const controls = root.querySelector('.carousel-side-controls, .problem-carousel__controls');
        if (controls) controls.hidden = true;
        empty.hidden = false;
        empty.querySelector('[data-job-empty-title]').textContent = listing ? 'We couldn’t load the open roles' : 'We couldn’t load the problems';
        empty.querySelector('[data-job-empty-copy]').textContent = 'The recruitment service is temporarily unavailable. Please try again.';
        empty.querySelector('[data-job-reset]').hidden = true;
        status.textContent = error.message; retry.hidden = false;
      }
      finally { results.setAttribute('aria-busy', 'false'); }
    };
    filters.addEventListener('click', event => { const button = event.target.closest('[data-job-department]'); if (button) { selected = button.dataset.jobDepartment; render(true); } });
    search?.addEventListener('input', () => render(true)); location?.addEventListener('change', () => render(true));
    const reset = () => { selected = 'All'; if (search) search.value = ''; if (location) location.value = ''; render(true); (search || filters.querySelector('button'))?.focus(); };
    clear.addEventListener('click', reset);
    empty.querySelector('[data-job-reset]').addEventListener('click', reset);
    retry.addEventListener('click', load);
    load();
  });
}
