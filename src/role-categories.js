// Editorial navigation only. Official Darwinbox titles, departments and IDs
// remain untouched in role details and application requests.
export const ROLE_CATEGORIES = ['Engineering', 'Design', 'Product', 'Data Science/AI', 'Others'];

export function roleCategory(job) {
  const department = String(job.department || '').toLowerCase().replace(/[_/–-]+/g, ' ');
  const title = String(job.title || '').toLowerCase();
  if (/\b(sales|procurement|operations|listing|retail|inspection)\b/.test(department)) return 'Others';
  // Broad source departments can contain several specialist disciplines.
  if (/\b(product designer|ux designer|ui designer|design engineer)\b/.test(title)) return 'Design';
  if (/\b(data scientist|data engineer|data analyst|machine learning|artificial intelligence|ai engineer|ml engineer)\b/.test(title)) return 'Data Science/AI';
  if (/\bproduct (manager|management|owner)\b/.test(title)) return 'Product';
  if (/\b(data science|data scientist|machine learning|artificial intelligence|ai|analytics|data engineering)\b/.test(department) || department.trim() === 'data') return 'Data Science/AI';
  if (/\b(design|ux|ui)\b/.test(department)) return 'Design';
  if (/\b(engineering|technology|tech|software)\b/.test(department)) return 'Engineering';
  if (/^product(?: management)?$/.test(department.trim())) return 'Product';
  if (/\b(software engineer|software developer|frontend|backend|full stack|devops|sde)\b/.test(title)) return 'Engineering';
  return 'Others';
}

export function orderRoles(jobs) {
  return [...jobs].sort((a, b) => ROLE_CATEGORIES.indexOf(roleCategory(a)) - ROLE_CATEGORIES.indexOf(roleCategory(b)));
}
