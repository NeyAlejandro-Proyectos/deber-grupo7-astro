export interface NavItem {
  label: string;
  href: `#${string}`;
}

// Single source of truth for the project identity. Every value marked PENDING
// must be replaced before the delivery.
export const site = {
  name: 'Project Name', // PENDING
  title: 'Project Name | Group 7', // PENDING
  description: 'One-sentence description of the project, 120 to 160 characters.', // PENDING
  lang: 'en',
  locale: 'en_US',
  ogImage: '/og-image.png', // PENDING: replace public/og-image.png (1200x630)
  ogImageAlt: 'Project preview', // PENDING
  repoUrl: 'https://github.com/NeyAlejandro-Proyectos/deber-grupo7-astro',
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
