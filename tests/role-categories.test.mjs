import test from 'node:test';
import assert from 'node:assert/strict';
import { ROLE_CATEGORIES, roleCategory, orderRoles } from '../src/role-categories.js';

test('role navigation leads with four builder disciplines, retaining operational openings in Others', () => {
  assert.deepEqual(ROLE_CATEGORIES, ['Engineering', 'Design', 'Product', 'Data Science/AI', 'Others']);
  const cases = [
    [{ department: 'Technology', title: 'SDE II' }, 'Engineering'],
    [{ department: 'Design' }, 'Design'],
    [{ department: 'Product Management' }, 'Product'],
    [{ department: 'Engineering', title: 'Machine Learning Engineer' }, 'Data Science/AI'],
    [{ department: 'Technology', title: 'Senior Product Designer' }, 'Design'],
    [{ department: 'Product', title: 'UX Designer' }, 'Design'],
    [{ department: 'Technology', title: 'Product Manager' }, 'Product'],
    [{ department: 'Data Science / AI' }, 'Data Science/AI'],
    [{ department: 'Data' }, 'Data Science/AI'],
    [{ department: 'Procurement', title: 'Technical inspection' }, 'Others'],
    [{ department: 'Product Sales' }, 'Others'],
    [{ department: 'Operations', title: 'AI Engineer, Sales Operations' }, 'Others'],
    [{ department: 'Listing' }, 'Others'],
    [{ title: 'Senior Product Designer' }, 'Design'],
    [{ title: 'Data Engineer' }, 'Data Science/AI'],
    [{ title: 'Product Manager' }, 'Product'],
    [{ title: 'Unreviewed role' }, 'Others'],
    [{}, 'Others'],
  ];
  for (const [job, expected] of cases) assert.equal(roleCategory(job), expected, JSON.stringify(job));
});

test('editorial ordering preserves every opening, official source data and within-team order', () => {
  const jobs = [
    { id: 'sales', department: 'Retail' },
    { id: 'data', department: 'Analytics' },
    { id: 'eng-a', department: 'Technology' },
    { id: 'design', department: 'Design' },
    { id: 'eng-b', department: 'Engineering' },
    { id: 'product', department: 'Product' },
  ];
  const before = structuredClone(jobs);
  const ordered = orderRoles(jobs);
  assert.deepEqual(ordered.map(job => job.id), ['eng-a', 'eng-b', 'design', 'product', 'data', 'sales']);
  assert.deepEqual(jobs, before);
  assert.equal(ordered.length, jobs.length);
  assert.ok(ordered.every(job => jobs.includes(job)));
});
