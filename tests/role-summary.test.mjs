import assert from 'node:assert/strict';
import test from 'node:test';
import {roleSummary, roleProblem} from '../src/role-problems.js';

const liveRoles=[
  {id:'a6a425523b4d48',title:'Builder - Evaluation Engineer',department:'Home Inspection'},
  {id:'a6a477f915ac86',title:'Builder - Key Accounts',department:'Retail'},
  {id:'a6a47c209bbcf9',title:'Builder - Retail Associate',department:'Retail'},
  {id:'a6a4bc7c73c3f6',title:'Builder - Procurement Associate',department:'Sales'},
  {id:'a6a4cf2c585259',title:'Builder - Listing',department:'Listing'},
  {id:'a6a4d1873e3f74',title:'Builder - Closure',department:'Closure'},
  {id:'a6ad6faa9243f8',title:'Builder - Procurement',department:'Procurement'},
];

test('all seven reviewed openings have compact work summaries without card facts or invented deadlines',()=>{
  const summaries=liveRoles.map(roleSummary);
  assert.equal(new Set(summaries).size,liveRoles.length);
  for(const summary of summaries){
    assert.ok(summary.length>40&&summary.length<=200);
    assert.ok(summary.split(/\s+/).length<=28);
    assert.doesNotMatch(summary,/90 days|first month|years? of experience|Permanent|locations|₹|\$|<[^>]+>/i);
  }
});

test('dealer-auction procurement and technical procurement retain their different responsibilities',()=>{
  const associate=roleSummary(liveRoles[3]),technical=roleSummary(liveRoles[6]);
  assert.match(associate,/dealers.*auctions.*bids.*return/i);
  assert.doesNotMatch(associate,/service records|inspection reports/i);
  assert.match(technical,/inspection reports.*service records.*(?:damage|inconsistencies).*sourcing decisions/i);
  assert.doesNotMatch(technical,/auctions|dealer transactions/i);
  assert.equal(roleSummary({...liveRoles[3],department:'Procurement'}),associate,'a department label cannot replace the official-role scope');
});

test('roles sharing Retail remain distinct and reviewed title formatting is tolerant',()=>{
  assert.match(roleSummary(liveRoles[1]),/relationships.*dealers.*sourcing partners.*car leads/i);
  assert.match(roleSummary(liveRoles[2]),/prospective buyers.*follow up.*negotiations/i);
  assert.equal(roleSummary({title:'  BUILDER  –  KEY ACCOUNTS  '}),roleSummary(liveRoles[1]));
  assert.equal(roleSummary({title:'Builder-Procurement Associate'}),roleSummary(liveRoles[3]));
});

test('unreviewed titles get a factual next step rather than invented department responsibilities',()=>{
  const fallback=roleSummary({title:'New Procurement Lead',department:'Procurement'});
  assert.match(fallback,/full role description.*responsibilities and requirements/);
  assert.equal(roleSummary({id:liveRoles[3].id,title:'New Procurement Lead'}),fallback,'an old ID alone does not establish an unreviewed title’s scope');
  assert.equal(roleSummary({title:'<script>bad</script>'}),fallback);
  assert.equal(roleSummary(null),fallback);
  assert.equal(roleSummary({}),fallback);
});

test('reviewed headlines describe distinct problems even when role departments overlap',()=>{
  assert.equal(new Set(liveRoles.map(roleProblem)).size, liveRoles.length);
  for (const role of liveRoles) {
    assert.equal(roleProblem({...role, department: 'Changed department'}), roleProblem(role));
    assert.equal(roleProblem({...role, title: role.title.toUpperCase().replace(' - ', ' – ')}), roleProblem(role));
  }
  assert.equal(roleProblem(liveRoles[0]),'Improve the quality of cars through reliable inspections');
  assert.equal(roleProblem(liveRoles[1]),'Build dealer trust to bring more cars onto Cars24');
  assert.equal(roleProblem(liveRoles[3]),'Build auction trust so more dealers transact, more often');
  assert.equal(roleProblem(liveRoles[4]),'Make it easier for car sellers to find a buyer');
  assert.equal(roleProblem(liveRoles[5]),'Help buyers move from car enquiries to a purchase');
});
