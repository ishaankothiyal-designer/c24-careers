// Editorial titles describe the role's focus. Official titles remain in the API,
// accessible link names and role details; no external AI service is needed.
export function roleProblem(job) {
  const title=String(job.title||'');
  const reviewed = roleHeadlines[normalizeRoleTitle(title)];
  if (reviewed) return reviewed;
  const focus=String(job.department||'').trim();
  const statements={
    'home inspection':'Make every car inspection count',
    retail:'Help people find the right car',
    listing:'Make the right cars easier to discover',
    procurement:'Find the right cars at the right value',
    closure:'Help buyers complete a purchase',
    sales:'Help more people find their next car',
    finance:'Make the numbers work for the business',
    legal:'Help the business navigate legal complexity',
    technology:'Build technology that moves the business forward',
    engineering:'Build systems that solve real problems',
    operations:'Make everyday operations run better',
    marketing:'Connect more people with what we build',
    'human resources':'Help people do their best work',
  };
  return statements[focus.toLowerCase()] || (focus ? `Solve problems in ${focus}` : 'Solve the next challenge at Cars24');
}

// Reviewed against the public Darwinbox openings on 30 November 2026.
// See docs/roles-skill-2026-11-30.md for the original/proposed mapping.
// Complete titles keep Procurement Associate (auctions) separate from
// Procurement (inspection review), even when departments change.
const normalizeRoleTitle = title => String(title || '').trim().replace(/\s+/g, ' ').replace(/\s*[-–—]\s*/g, ' - ').toLowerCase();

const roleHeadlines = {
  'builder - evaluation engineer': 'Improve the quality of cars through reliable inspections',
  'builder - key accounts': 'Build dealer trust to bring more cars onto Cars24',
  'builder - retail associate': 'Turn buyer interest into a car purchase',
  'builder - procurement associate': 'Build auction trust so more dealers transact, more often',
  'builder - listing': 'Make it easier for car sellers to find a buyer',
  'builder - closure': 'Help buyers move from car enquiries to a purchase',
  'builder - procurement': 'Spot car-condition risks before sourcing decisions are made',
};

const roleSummaries = {
  'builder - evaluation engineer': 'Identify issues and document each car’s condition clearly, so the team can make better sourcing decisions.',
  'builder - key accounts': 'Build relationships with dealers and sourcing partners, turning their car leads into opportunities to grow our supply.',
  'builder - retail associate': 'Call prospective buyers, follow up on leads and support negotiations to help them choose their next car.',
  'builder - procurement associate': 'Help dealers participate confidently in our auctions, place bids and return for their next purchase.',
  'builder - listing': 'Help sellers list their cars and connect with buyers, keeping enquiries and negotiations moving towards a sale.',
  'builder - closure': 'Guide buyers through listed cars, clarify the details and support negotiations so they can move ahead with confidence.',
  'builder - procurement': 'Review inspection reports, photos, videos and service records to uncover damage or inconsistencies before sourcing decisions are made.',
};

export function roleSummary(job) {
  return roleSummaries[normalizeRoleTitle(job?.title)] || 'Read the full role description to understand the responsibilities and requirements.';
}
