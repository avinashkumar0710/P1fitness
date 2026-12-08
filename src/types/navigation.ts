export type PageId =
  | 'home'
  | 'programs'
  | 'plans'
  | 'trainers'
  | 'progress'
  | 'challenges'
  | 'timings'
  | 'reviews'
  | 'gallery'
  | 'location'
  | 'calculator'
  | 'faq'
  | 'vote';

export const PAGE_ROUTES: Record<PageId, string> = {
  home: '/',
  programs: '/programs',
  plans: '/plans',
  trainers: '/trainers',
  progress: '/progress',
  challenges: '/challenges',
  timings: '/timings',
  reviews: '/reviews',
  gallery: '/gallery',
  location: '/location',
  calculator: '/calculator',
  faq: '/faq',
  vote: '/vote',
};

export interface NavItem {
  page: PageId;
  /** Short label for the desktop bar. */
  label: string;
  /** Longer label for the mobile drawer and footer. */
  longLabel: string;
  /** Shown directly in the desktop bar; the rest go into the "More" menu. */
  primary?: boolean;
}

/** Single source of truth for navigation — add one entry here per new page. */
export const NAV_ITEMS: NavItem[] = [
  { page: 'home', label: 'Home', longLabel: 'Home', primary: true },
  { page: 'programs', label: 'Programs', longLabel: 'Programs & Pricing', primary: true },
  { page: 'plans', label: 'Plans', longLabel: 'Membership Plans', primary: true },
  { page: 'trainers', label: 'Trainers', longLabel: 'Trainers & Coaches', primary: true },
  { page: 'progress', label: 'Progress', longLabel: 'Progress & Before / After', primary: true },
  { page: 'challenges', label: 'Challenges', longLabel: 'Fitness Challenges', primary: true },
  { page: 'timings', label: 'Timings', longLabel: 'Timings & Live Status', primary: true },
  { page: 'reviews', label: 'Reviews', longLabel: 'Ratings & Reviews', primary: true },
  { page: 'gallery', label: 'Gallery', longLabel: 'Facility Gallery', primary: true },
  { page: 'calculator', label: 'BMI', longLabel: 'BMI & Calorie Calculator' },
  { page: 'vote', label: 'Vote', longLabel: 'Vote on Class Timings & Equipment' },
  { page: 'faq', label: 'FAQ', longLabel: 'FAQ & Membership Questions' },
  { page: 'location', label: 'Location', longLabel: 'Location & Free Trial', primary: true },
];

const PAGES = new Set<string>(Object.keys(PAGE_ROUTES));

export function parsePageFromPath(pathname: string): PageId {
  const normalized = pathname.replace(/^\/?/, '').split('/')[0].split('?')[0].toLowerCase();
  return normalized !== '' && normalized !== 'home' && PAGES.has(normalized)
    ? (normalized as PageId)
    : 'home';
}

/** Backwards-compatible alias (hash routing retired). */
export function parsePageFromHash(hash: string): PageId {
  return parsePageFromPath(hash);
}
