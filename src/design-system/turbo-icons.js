// Exact @cspl/theme glyph names/codepoints from the inspected local Turbo UI source.
// Legacy semantic HTML app: scoped font adapter until @cspl packages are adopted.
export const turboChevron = direction => `<span class="turbo-icon chevron-${direction === 'left' ? 'left-small' : 'small-right'}-outline" aria-hidden="true"></span>`;
