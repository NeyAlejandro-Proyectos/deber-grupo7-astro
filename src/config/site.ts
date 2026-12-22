export interface NavItem {
  label: string;
  href: `#${string}`;
}

// Single source of truth for the project identity.
export const site = {
  name: 'UCE Trade',
  title: 'UCE Trade | The marketplace for UCE student ventures',
  description:
    'UCE Trade is the community marketplace of the Universidad Central del Ecuador, where student entrepreneurs publish their ventures and services.',
  lang: 'en',
  locale: 'en_US',
  ogImage: '/og-image.png',
  ogImageAlt: 'UCE Trade, the marketplace for UCE student ventures',
  repoUrl: 'https://github.com/NeyAlejandro-Proyectos/deber-grupo7-astro',
  projectRepoUrl: 'https://github.com/NeyAlejandro-Proyectos/uce-trade_Org',
} as const;

// Each href matches the id of a section in src/pages/index.astro.
export const navigation: NavItem[] = [
  { label: 'About', href: '#about' },
  { label: 'Features', href: '#features' },
  { label: 'Benefits', href: '#benefits' },
  { label: 'Technologies', href: '#technologies' },
  { label: 'Demo', href: '#demo' },
  { label: 'Team', href: '#team' },
];
