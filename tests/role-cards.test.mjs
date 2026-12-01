import assert from 'node:assert/strict';
import test from 'node:test';
import { liveJobCard, apiJson, roleMetadata, roleExperience } from '../src/runtime/live-jobs.js';
import { roleProblem, roleSummary } from '../src/role-problems.js';

const roles = [
  { id: 'a6a477f915ac86', title: 'Builder - Key Accounts', department: 'Retail', country: 'India', cities: ['Delhi'], employmentType: 'Permanent', experienceFrom: '0', experienceTo: '12' },
  { id: 'a6a4cf2c585259', title: 'Builder <Listing> & "Support"', department: 'Listing', country: 'India', cities: ['Gurgaon'], employmentType: 'Permanent', experienceFrom: '0', experienceTo: '14' },
];

test('landing and listing cards are a single native link covering the entire card with no nested interactive controls', () => {
  for (const listing of [false, true]) for (const job of roles) {
    const html = liveJobCard(job, listing);
    assert.match(html, /^<a class="(?:careers-card|problem-card) role-card"/);
    assert.match(html, new RegExp(`href="/careers/roles/${job.id}/"`));
    assert.ok(html.endsWith('</a>'));
    assert.equal((html.match(/<a\b/g) || []).length, 1);
    assert.doesNotMatch(html, /<button|tabindex=|onclick=|role="button"/);
    assert.ok(html.includes(`role-card__link-label">${listing ? 'View role details' : 'View problem'}`));
    assert.ok(html.includes(`data-job-id="${job.id}"`));
    assert.match(html, listing ? /<h2 class="role-card__title"/ : /<h3 class="role-card__title"/);
  }
  assert.match(liveJobCard(roles[1]), /Builder &lt;Listing&gt; &amp; &quot;Support&quot;/);
});

test('landing keeps work and destination while listing also retains the official designation', () => {
  const normalize = html => html.replace('careers-card', 'problem-card').replace('data-department', 'data-problem-craft').replaceAll('h2', 'h3').replace(/<p class="role-card__official-title">.*?<\/p>/,'').replaceAll('View role details','View problem');
  for (const job of roles) assert.equal(normalize(liveJobCard(job, true)), liveJobCard(job));
});

test('role API failures produce recoverable visitor-facing messages and preserve abort behavior', async t => {
  const previous = globalThis.fetch;
  t.after(() => { globalThis.fetch = previous; });
  globalThis.fetch = async () => { throw new TypeError('Internal network detail'); };
  await assert.rejects(apiJson('/api/jobs'), /We couldn’t load the open roles/);
  globalThis.fetch = async () => ({ json: async () => { throw new SyntaxError('Internal HTML'); } });
  await assert.rejects(apiJson('/api/jobs'), /We couldn’t load the open roles/);
  globalThis.fetch = async () => ({ ok: false, json: async () => ({ error: 'This role is no longer available.' }) });
  await assert.rejects(apiJson('/api/jobs/closed'), /This role is no longer available/);
  const aborted = Object.assign(new Error('aborted'), { name: 'AbortError' });
  globalThis.fetch = async () => { throw aborted; };
  await assert.rejects(apiJson('/api/jobs'), error => error === aborted);
});


test('problem statements use role focus and official titles remain in accessible names',()=>{
  assert.equal(roleProblem({title:'Builder - Evaluation Engineer',department:'Home Inspection'}),'Improve the quality of cars through reliable inspections');
  assert.equal(roleProblem(roles[0]),'Build dealer trust to bring more cars onto Cars24');
  assert.equal(roleProblem({title:'New role',department:'New team'}),'Solve problems in New team');
  assert.equal(roleProblem({title:'New role'}),'Solve the next challenge at Cars24');
  const html=liveJobCard(roles[0]);
  assert.match(html,/aria-label="View problem: Build dealer trust to bring more cars onto Cars24. Builder - Key Accounts"/);
  assert.match(html,/data-no-roll>Build dealer trust to bring more cars onto Cars24</);
  assert.doesNotMatch(html,/class="role-card__official-title"/);
  assert.ok(html.includes(roleSummary(roles[0])));
  assert.doesNotMatch(html,/role-card__(?:metadata|experience|context)|Permanent|Delhi/);
  assert.doesNotMatch(html,/craft-experiments__tags|craft-tag--/);
  const escaped=liveJobCard({...roles[0],title:'Unknown',department:'<script>bad</script>',country:'<b>India</b>'});
  assert.doesNotMatch(escaped,/<script>|<b>/);
});


test('role details retain location and experience helpers while cards show work summaries', () => {
  const job = {...roles[0], cities:Array.from({length:140}, (_,i)=>`City ${i}`), experienceFrom:'0', experienceTo:'14'};
  assert.equal(roleMetadata(job), '140 locations · Permanent');
  assert.equal(roleExperience(job), 'Experience requirements in role details');
  assert.equal(job.cities.length,140);
  assert.equal(job.experienceTo,'14');
  assert.equal(roleMetadata({...job,cities:['Delhi','Gurgaon']}),'Delhi, Gurgaon · Permanent');
  assert.equal(roleExperience({...job,experienceFrom:'2',experienceTo:'5'}),'2–5 years of experience');
  assert.equal(roleExperience({...job,experienceFrom:'1',experienceTo:'1'}),'1 year of experience');
  assert.equal(roleExperience({...job,experienceFrom:'bad'}),'');
  const html=liveJobCard(job);
  assert.doesNotMatch(html,/class="role-card__official-title"/);
  assert.match(liveJobCard(job,true),/<p class="role-card__official-title">Builder - Key Accounts<\/p>/);
  assert.doesNotMatch(html,/City 0|0–14|140 locations|Experience requirements|Permanent/);
  assert.ok(html.includes(roleSummary(job)));
});


test('all reviewed roles keep text-only cards and a single detail action on both surfaces', () => {
  for (const title of ['Evaluation Engineer', 'Key Accounts', 'Retail Associate', 'Procurement Associate', 'Listing', 'Closure', 'Procurement']) {
    const job = {id: 'reviewed-role', title: `Builder - ${title}`, department: 'Retail'};
    for (const listing of [false, true]) {
      const html = liveJobCard(job, listing);
      assert.doesNotMatch(html, /<img\b|<svg\b|role-card__sticker/);
      assert.ok(html.includes(roleSummary(job)));
      assert.ok(html.includes(job.title));
      assert.match(html, /href="\/careers\/roles\/reviewed-role\/"/);
      const actionLabel = listing ? 'View role details' : 'View problem';
      assert.equal((html.match(/class="role-card__link-label"/g) || []).length, 1);
      assert.ok(html.includes(`aria-label="${actionLabel}: `), 'accessible name begins with the visible action');
      assert.equal((html.match(/<a\b/g) || []).length, 1);
    }
  }
});
