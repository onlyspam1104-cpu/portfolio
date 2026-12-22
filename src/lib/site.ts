// Site-wide facts in one place. Change contact details here, not in components.

export const site = {
  name: 'Urja Morendha',
  url: 'https://knowurjamorendha.vercel.app',
  description:
    'Urja Morendha is a product designer and design researcher, studying B.Des at IIT Delhi. Research, product design and visual exploration.',
};

export const nav = [
  { label: 'Work', href: '/work' },
  { label: 'About', href: '/about' },
  { label: 'Resume', href: '/files/Urja_Morendha_Resume.pdf', external: true },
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
// Anything in this file ends up in the browser, so never put a private key or password here.
export const web3formsKey = '457ad418-7a2f-4d5e-9af9-254abf228467';

export type ProjectTag = 'research' | 'product' | 'ai';

export const projectFilters: { id: ProjectTag; label: string }[] = [
  { id: 'research', label: 'Research' },
  { id: 'product', label: 'Product design' },
  { id: 'ai', label: 'AI products' },
];

export type ProjectStub = {
  slug: string;
  title: string;
  kind: string;
  year: string;
  locked?: boolean;
  tone: 'butter' | 'rose' | 'mint' | 'coral' | 'cobalt';
  tags: ProjectTag[];
  cover?: { src: string; alt: string; w: number; h: number };
};

// The project index. Case-study pages arrive with the MDX collection in stage 6.
export const projects: ProjectStub[] = [
  { slug: 'swiggy-multi-cart', tags: ['research', 'product'], title: 'Swiggy Multi-Cart', kind: 'UX research and usability', year: '2026', tone: 'coral',
    cover: { src: '/images/work/swiggy-cover.jpg', alt: 'Swiggy Multi-Cart cover: a hand holding a phone with the Swiggy app.', w: 1400, h: 962 } },
  { slug: 'bookmyshow-group-booking', tags: ['product'], title: 'BookMyShow group booking', kind: 'Product design', year: '2026', tone: 'rose',
    cover: { src: '/images/work/bookmyshow-cover.jpg', alt: 'BookMyShow group booking cover: phone screens of the group booking flow.', w: 1400, h: 665 } },
  { slug: 'nomm', tags: ['research', 'product'], title: 'nomm', kind: 'Service and app design', year: '2025', tone: 'mint',
    cover: { src: '/images/work/nomm-cover.jpg', alt: 'nomm cover: the redesigned app screens on a green ground.', w: 1400, h: 1095 } },
  { slug: 'signed-off', tags: ['product', 'ai'], title: 'Signed Off', kind: 'AI quoting for sales teams', year: '2026', locked: true, tone: 'cobalt',
    cover: { src: '/images/work/signed-off-cover.jpg', alt: 'Signed Off cover: "The AI drafts. A person signs off." beside a cut-paper illustration of a signed quote linked to a phone showing an approval tick.', w: 1400, h: 1050 } },
  { slug: 'novamart', tags: ['research', 'product'], title: 'NovaMart', kind: 'E-commerce, internship', year: '2026', tone: 'butter',
    cover: { src: '/images/work/novamart-cover.jpg', alt: 'NovaMart cover: the marketplace home page on desktop and a product page on a phone, under the NovaMart wordmark.', w: 1200, h: 1090 } },
  { slug: 'sweetsync-cafe', tags: ['product', 'ai'], title: 'SweetSync Café', kind: 'Built with AI', year: '2026', tone: 'rose',
    cover: { src: '/images/work/sweetsync-cover.jpg', alt: 'SweetSync Café cover: "A café table for friends far away" beside two screens, the café menu and the cookie plate decorated together.', w: 1400, h: 1050 } },
  { slug: 'under-the-surface', tags: ['research'], title: 'Under the Surface of the Feed', kind: 'Design research, thesis', year: '2026', tone: 'mint',
    cover: { src: '/images/work/thesis-cover.jpg', alt: 'Thesis cover: "Under the surface of the feed" beside the game\'s creature in six moods, from happy to overwhelmed.', w: 1400, h: 1050 } },
];

export const playground = [
  { title: 'DviRekh', kind: 'Typeface, advanced typography', line: 'A contemporary Gujarati display typeface on a dual-line structure.', img: '/images/play/dvirekh-poster.jpg', w: 847, h: 1200, alt: 'DviRekh specimen poster: the typeface name above a grid of Gujarati consonants and vowels.', href: 'https://www.behance.net/gallery/249923561/DviRekh-A-Gujarati-Display-Typeface' },
  { title: 'Cravings Delivered', kind: 'Data poster, A2', line: 'Four months of orders on two delivery platforms, across six food categories.', img: '/images/play/cravings-calendar.jpg', w: 1200, h: 995, alt: 'A calendar from the Cravings Delivered poster with illustrated foods on the days they were ordered.' },
  { title: 'DviRekh, second specimen', kind: 'Poster', line: 'The same letters, set on a tilt with the Swar and Vyanajan sets split.', img: '/images/play/dvirekh-poster-2.jpg', w: 847, h: 1200, alt: 'Second DviRekh poster: the letters set diagonally with large grey outlines behind.', href: 'https://www.behance.net/gallery/249923561/DviRekh-A-Gujarati-Display-Typeface' },
  { title: 'The Nurture Track', kind: 'Kit, SDG 2', line: 'Visual food cards and planners for pregnant women in displaced persons camps, made for low literacy.', tone: 'mint' },
  { title: 'Gym, misplaced', kind: 'Behaviour study, team of four', line: '48 misplaced items logged, then 12+ interventions weighed with APEASE.', tone: 'coral' },
];

// Homepage: the four featured case studies. Outcomes use only facts from the handoff.
export type Featured = {
  slug: string;
  num: string;
  title: string;
  kind: string;
  year: string;
  role: string;
  outcome: string;
  accent: string; // a token name from tokens.css
  inkOnAccent: 'ink' | 'paper';
  cover?: { src: string; alt: string; w: number; h: number };
  locked?: boolean;
};

export const featured: Featured[] = [
  {
    slug: 'swiggy-multi-cart',
    num: '01',
    title: 'Swiggy Multi-Cart',
    kind: 'UX research and usability',
    year: '2026',
    role: 'Research, IA, prototype, testing',
    outcome: 'Saved carts and side-by-side compare scored a SUS of 90 against a benchmark of 68.',
    accent: '--accent-swiggy',
    inkOnAccent: 'ink',
    cover: { src: '/images/work/swiggy-cover.jpg', alt: 'Swiggy Multi-Cart case study cover: a hand holding a phone with the Swiggy app, under the line "Explore another restaurant without losing your cart."', w: 1400, h: 962 },
  },
  {
    slug: 'bookmyshow-group-booking',
    num: '02',
    title: 'BookMyShow group booking',
    kind: 'Product design',
    year: '2026',
    role: 'Concept, flows, prototype',
    outcome: 'An organiser holds seats with a small deposit; each friend pays their own share from a link.',
    accent: '--accent-bookmyshow',
    inkOnAccent: 'ink',
    cover: { src: '/images/work/bookmyshow-cover.jpg', alt: 'BookMyShow group booking cover: "Good seats, booked together." beside a phone showing a seat map with four seats held.', w: 1400, h: 665 },
  },
  {
    slug: 'nomm',
    num: '03',
    title: 'nomm',
    kind: 'Service and app design',
    year: '2025',
    role: 'Research, service design, UI',
    outcome: 'Reframed hostel mess feedback from food quality to trust, across students, staff and the secretary.',
    accent: '--accent-nomm',
    inkOnAccent: 'ink',
    cover: { src: '/images/work/nomm-cover.jpg', alt: 'nomm case study cover: "The hostel mess, finally listening." with three phone screens for the menu, a dish and the rating form.', w: 1400, h: 1095 },
  },
  {
    slug: 'signed-off',
    num: '04',
    title: 'Signed Off',
    kind: 'AI quoting for sales teams',
    year: '2026',
    role: 'Product design',
    outcome: 'Under NDA. Every number the AI fills in shows its source, and a person always has the final say.',
    accent: '--accent-locked',
    inkOnAccent: 'paper',
    locked: true,
    cover: { src: '/images/work/signed-off-cover.jpg', alt: 'Signed Off cover: "The AI drafts. A person signs off." beside a cut-paper illustration of a signed quote linked to a phone showing an approval tick.', w: 1400, h: 1050 },
  },
];

// Beyond design: Urja's own photographs. Captions are drafts that describe the picture; Urja to rewrite.
export const beyond = [
  { src: '/images/beyond/hot-chocolate.jpg', caption: 'hot chocolate, window seat', alt: 'A mint-green cup of hot chocolate on a sunlit wooden café table, a tan bag beside it.' },
  { src: '/images/beyond/lotus-pond.jpg', caption: 'one pink lotus', alt: 'A pond covered in lily pads with a single pink lotus, palms and a red-roofed house behind.' },
  { src: '/images/beyond/kathakali-canvas.jpg', caption: 'Kathakali, painted loud', alt: 'A bright painted canvas of two Kathakali faces above large patterned letters, hung on a white wall.' },
  { src: '/images/beyond/lava-cake.jpg', caption: 'dessert first', alt: 'A chocolate lava cake topped with ice cream and a chocolate drizzle on a white plate.' },
  { src: '/images/beyond/red-sandstone.jpg', caption: 'red sandstone, blue sky', alt: 'Looking up at a carved red sandstone gateway against a clear blue sky.' },
  { src: '/images/beyond/gallery-stairs.jpg', caption: 'a staircase of portraits', alt: 'Urja on a staircase beneath a wall of framed old portraits.' },
  { src: '/images/beyond/cafe-table.jpg', caption: 'pizza and cocoa', alt: 'A flatbread pizza and a cup of hot cocoa on a dark café table.' },
  { src: '/images/beyond/tiled-table.jpg', caption: 'patterned tiles, pasta', alt: 'Pasta and a loaded plate of rice and beans on a red patterned tile table.' },
];

// Playground teaser: three smaller pieces, facts only.
export const playgroundTeaser = [
  { title: 'DviRekh', line: 'A contemporary Gujarati display typeface built on a dual-line structure, inspired by geometric Latin lettering.', href: 'https://www.behance.net/gallery/249923561/DviRekh-A-Gujarati-Display-Typeface', img: '/images/play/dvirekh-poster.jpg', alt: 'DviRekh specimen poster: the typeface name in dual-line Gujarati letters above a grid of consonants and vowels, with concentric grey arcs.' },
  { title: 'Cravings Delivered', line: 'An A2 data poster from four months of orders on two delivery platforms, across six food categories.', img: '/images/play/cravings-calendar.jpg', alt: 'A month calendar from the Cravings Delivered poster, with illustrated burgers, coffees, sandwiches and pasta placed on the days they were ordered.' },
  { title: 'The Nurture Track', line: 'A low-literacy nutrition kit of visual food cards and planners for pregnant women in displaced persons camps, under SDG 2.' },
];

// Words for the threshold tunnel. Drafted from Urja's own brief and intro; she has to approve them (open item).
export const tunnelWords = [
  'observant', 'researcher by instinct', 'analytical', 'empathetic', 'detail-oriented',
  'chronic overthinker by choice', 'expressive', 'experimental', 'thoughtful', 'approachable', 'understated', 'designer by degree',
];
