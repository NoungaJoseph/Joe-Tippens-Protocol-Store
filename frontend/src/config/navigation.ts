export const NAV_LINKS = [
  { label: 'Home', path: '/' },
  { label: 'Shop', path: '/all-pills' },
  { label: 'About Us', path: '/about' },
  { label: 'Contact', path: '/contact' },
  { label: 'Blog', path: '/blog' },
];

export const CATALOG_CATEGORIES = [
  'Anti Cancer', 'Anti Fungal', 'Anti-Parasites', 'Cardiac Care', 'CBD', 'Colon Care',
  'Erectile Dysfunction', 'HIV-AIDS', 'Injections', 'Ivermectin', 'Oncology',
  'Protocols', 'Semaglutide', 'Supplements',
].map((label) => ({ label, path: `/all-pills?category=${encodeURIComponent(label)}` }));
