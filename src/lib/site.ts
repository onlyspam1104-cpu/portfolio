// Site-wide facts in one place. Change contact details here, not in components.

export const site = {
  name: 'Urja Morendha',
  url: 'https://know.urjamorendha.com',
  description:
    'Urja Morendha is a product designer and design researcher, studying B.Des at IIT Delhi. Research, product design and visual exploration.',
};

export const nav = [
  { label: 'Work', href: '/work' },
  { label: 'About', href: '/about' },
  { label: 'Resume', href: '/resume' },
  { label: 'Contact', href: '/contact' },
];

export const contact = {
  email: 'ukmorendha@gmail.com',
  phone: '',
  phoneHref: '',
  links: [
    { label: 'LinkedIn', href: 'https://www.linkedin.com/in/urja-morendha-10aa7a274/' },
    { label: 'Behance', href: 'https://www.behance.net/urjamorendha' },
    { label: 'Contra', href: 'https://contra.com/urja_morendha_6o00u4mb' },
  ],
};

// Public Web3Forms access key. Safe in client code by design: it only lets the form send mail to Urja.
export const web3formsKey = '457ad418-7a2f-4d5e-9af9-254abf228467';

export type ProjectStub = {
  slug: string;
  title: string;
  kind: string;
  year: string;
  locked?: boolean;
};

// Temporary list until the case-study MDX collection lands in stage 6.
export const projects: ProjectStub[] = [
  { slug: 'swiggy-multi-cart', title: 'Swiggy Multi-Cart', kind: 'UX research and usability', year: '2026' },
  { slug: 'bookmyshow-group-booking', title: 'BookMyShow group booking', kind: 'Product design', year: '2026' },
  { slug: 'nomm', title: 'nomm', kind: 'Service and app design', year: '2025' },
  { slug: 'sourcebook', title: 'Sourcebook', kind: 'AI research workspace', year: '2026', locked: true },
  { slug: 'signed-off', title: 'Signed Off', kind: 'AI quoting for sales teams', year: '2026', locked: true },
  { slug: 'novamart', title: 'NovaMart', kind: 'E-commerce, internship', year: '2026' },
  { slug: 'sweetsync-cafe', title: 'SweetSync Café', kind: 'Built with AI', year: '2026' },
  { slug: 'under-the-surface', title: 'Under the Surface of the Feed', kind: 'Design research, thesis', year: '2026' },
];
