// All site content lives here. Edit this file to update the portfolio.

export const PROFILE = {
  firstName: 'Suchit',
  lastName: 'Rawat',
  role: 'Shopify Developer · Next.js & WordPress Engineer',
  // Two short lines shown beside the surname in the hero.
  tagline: ['shopify & next.js', 'engineer —'],
  photo: '/images/profile-portrait.jpg',
  photoFull: '/images/profile-full.jpg',
  location: 'Dehradun, India',
  workMode: 'Remote',
  timezone: 'Asia/Kolkata',
  email: 'amitrawat4532@gmail.com',
  phone: '+91 73512 25034',
  resume: '/Suchit_Rawat_Resume.pdf',
  availability: 'Open to remote roles',
  intro:
    'I build custom Shopify themes, WooCommerce stores and headless Next.js sites for agencies and direct clients — currently working remotely with a UK agency.',
  about:
    'I am a Shopify, WordPress and Next.js developer with 4+ years of experience building custom Liquid themes, WooCommerce stores and headless sites. I also make my own products: the Krevia themes for Shopify and WordPress, and tools like Rezyume. I work AI-assisted every day with Claude, ChatGPT, Codex and Antigravity, and I care about fast, accessible builds.',
};

export const SOCIALS = [
  { label: 'GitHub', href: 'https://github.com/Amitrawat4532' },
  { label: 'LinkedIn', href: 'https://www.linkedin.com/in/suchit-rawat/' },
  { label: 'Kreatrs', href: 'https://kreatrs.com/products' },
];

export const STATS = [
  { value: 4, suffix: '+', label: 'Years experience' },
  { value: 60, suffix: '+', label: 'Projects shipped' },
  { value: 6, suffix: '', label: 'Products built' },
];

export const STACK = [
  'Shopify',
  'Liquid',
  'Online Store 2.0',
  'Next.js',
  'React',
  'TypeScript',
  'WordPress',
  'WooCommerce',
  'Elementor',
  'Headless WP',
  'Tailwind CSS',
  'GraphQL',
  'Firebase',
  'Claude',
];

export const SKILLS = [
  { group: 'Shopify', items: 'Liquid, Online Store 2.0, custom sections & blocks, theme development, Shopify API integrations' },
  { group: 'Front end', items: 'JavaScript (ES6+), TypeScript, React, Next.js, Redux, HTML5, CSS3, Tailwind CSS, Chakra UI, Bootstrap, WCAG AA' },
  { group: 'CMS', items: 'WordPress, headless WordPress, WooCommerce, Elementor' },
  { group: 'AI-assisted', items: 'Claude, ChatGPT, OpenAI Codex, Google Antigravity' },
  { group: 'Back end & tools', items: 'REST APIs, GraphQL, Firebase, Git, SEO, Agile' },
];

export const SERVICES = [
  {
    title: 'Shopify Themes',
    desc: 'Online Store 2.0 themes written from scratch in Liquid — custom sections, AJAX filters, cart drawers and API integrations, without app bloat.',
    tags: ['Liquid', 'OS 2.0', 'Shopify API', 'WCAG AA'],
  },
  {
    title: 'WordPress & WooCommerce',
    desc: 'Elementor-first builds, custom widgets and WooCommerce stores that clients can manage themselves — fast and jQuery-free.',
    tags: ['WordPress', 'WooCommerce', 'Elementor', 'Headless WP'],
  },
  {
    title: 'Next.js & React',
    desc: 'Headless storefronts and web apps in Next.js and React, wired to REST and GraphQL APIs and built for performance.',
    tags: ['Next.js', 'React', 'TypeScript', 'GraphQL'],
  },
];

export const PRODUCTS = [
  {
    name: 'Krevia',
    kind: 'Shopify theme',
    status: 'In Theme Store review',
    url: 'https://krevia.kreatrs.com/',
    desc: 'Online Store 2.0 theme written from scratch in Liquid, no Dawn base.',
    points: ['55+ sections, no required apps', 'AJAX filters, quick-add, cart drawer', '60 KB JS budget enforced in CI', 'WCAG AA across every colour scheme'],
  },
  {
    name: 'Krevia WP',
    kind: 'WooCommerce theme',
    status: 'Live',
    url: 'https://kreatrs.com/products',
    desc: 'Elementor-first WordPress theme for WooCommerce, available for purchase.',
    points: ['22 custom Elementor widgets', 'Header/footer builder, one-click demo import', 'Swatches, quick view, wishlist, live search', 'Works with free Elementor, no jQuery'],
  },
  {
    name: 'Rezyume',
    kind: 'AI web app',
    status: 'Live',
    url: 'https://rezyume.com/',
    desc: 'AI resume, cover letter and portfolio builder with ATS-friendly export.',
    points: ['Resume & cover letter generation', 'Portfolio builder', 'ATS-friendly export'],
  },
];

export const MORE_PRODUCTS = ['Krio', 'MailOnChat', 'Kreatrs Flow'];

// `featured` projects appear in the horizontal gallery; every project is listed in the index below it.
export const PROJECTS = [
  {
    name: 'Sexy London',
    url: 'https://www.sexylondonfashion.co.uk/',
    image: '/projects/sexylondon.jpg',
    category: 'Luxury sneaker label',
    region: 'UK',
    tech: ['Shopify', 'Liquid'],
    featured: true,
  },
  {
    name: 'Finecraft Jewellery',
    url: 'https://finecraft-jewellery.com/',
    image: '/projects/finecraft.jpg',
    category: 'Fine jewellery store',
    region: 'UK',
    tech: ['Shopify', 'Liquid'],
    featured: true,
  },
  {
    name: 'Liri',
    url: 'https://yourliri.com/',
    image: '/projects/yourliri.jpg',
    category: 'Sculptural gold jewellery',
    region: 'International',
    tech: ['WordPress', 'WooCommerce'],
    featured: true,
  },
  {
    name: 'Krevia',
    url: 'https://krevia.kreatrs.com/',
    image: '/projects/krevia.jpg',
    category: 'Web development agency',
    region: 'International',
    tech: ['Next.js', 'React'],
    featured: true,
  },
  {
    name: 'Jasmine Manchester',
    url: 'https://jasminemanchester.com/',
    image: '/projects/jasmine.jpg',
    category: 'Lebanese restaurant & ordering',
    region: 'UK',
    tech: ['WordPress', 'WooCommerce', 'Elementor'],
    featured: true,
  },
  {
    name: 'LuvPress',
    url: 'https://luvpress.in/',
    image: '/projects/luvpressdesktop.png',
    category: 'E-commerce',
    region: 'India',
    tech: ['Next.js', 'Headless WordPress', 'Tailwind'],
    featured: true,
  },
  {
    name: 'Diamonds Hatton Garden',
    url: 'https://diamondshattongarden.co.uk/',
    image: '/projects/diamonds-hatton-garden.jpg',
    category: 'Bespoke diamond jeweller',
    region: 'UK',
    tech: ['WordPress', 'WooCommerce', 'Elementor'],
    featured: true,
  },
  {
    name: 'Earpods Pro',
    url: 'https://applegsap.vercel.app/',
    image: '/projects/earpods.png',
    category: 'Scroll animation',
    region: 'Concept',
    tech: ['Next.js', 'GSAP', 'Tailwind'],
    featured: true,
  },
  {
    name: 'Coco Asia',
    url: 'https://www.coco-restaurants.com/asia/',
    image: '/projects/coco-asia.jpg',
    category: 'Pan-Asian restaurant',
    region: 'UK',
    tech: ['WordPress', 'Elementor'],
  },
  {
    name: 'Parma Academy',
    url: 'https://parmaacademy.com/',
    image: '/projects/parma.png',
    category: 'Education platform',
    region: 'India',
    tech: ['Next.js', 'REST APIs', 'Tailwind'],
  },
  {
    name: 'Rafa India',
    url: 'https://www.rafaindia.in/',
    image: '/projects/rafaindia.png',
    category: 'Football academy',
    region: 'India',
    tech: ['Next.js', 'Tailwind'],
  },
  {
    name: 'SimplyInked',
    url: 'https://simplyinked.com/',
    image: '/projects/simplyink.png',
    category: 'Tattoo studio store',
    region: 'International',
    tech: ['Shopify'],
  },
  {
    name: 'Baith RGN',
    url: 'https://www.baithrgn.com/',
    image: '/projects/baith.png',
    category: 'Swimbait store',
    region: 'International',
    tech: ['Shopify'],
  },
  {
    name: 'NRP Ayurveda',
    url: 'https://nrpayurveda.com/',
    image: '/projects/nrp.png',
    category: 'Ayurveda store',
    region: 'India',
    tech: ['WordPress'],
  },
  {
    name: 'ADWSO',
    url: 'https://adwso.org/',
    image: '/projects/adwso.png',
    category: 'Non-profit',
    region: 'India',
    tech: ['WordPress'],
  },
];

export const EXPERIENCE = [
  {
    company: 'The Social Angles',
    role: 'Senior Software Engineer',
    period: 'Jan 2026 — Present',
    location: 'Manchester, UK · Remote',
    desc: 'Custom Shopify and WordPress development, theme customisation and maintenance for agency clients — responsive, performance-focused e-commerce and CMS builds.',
  },
  {
    company: 'Ebizon Digital',
    url: 'https://www.ebizondigital.com/',
    role: 'Analyst Programmer',
    period: 'Aug 2024 — Dec 2025',
    location: 'Dehradun',
    desc: 'Built web solutions with React, Next.js, headless WordPress and Shopify, focused on performance.',
  },
  {
    company: 'PEARL Organisation',
    url: 'https://www.pearlorganisation.com',
    role: 'Software Engineer',
    period: 'Feb 2024 — Aug 2024',
    location: 'Dehradun',
    desc: 'Built and maintained React and JavaScript web applications, shipping features with design and backend teams.',
  },
  {
    company: 'Rovae Incorporation',
    url: 'https://www.rovae.in/',
    role: 'Software Engineer',
    period: 'Nov 2022 — Nov 2023',
    location: 'Bangalore · Remote',
    desc: 'Built responsive user interfaces and integrated front-end components with backend services.',
  },
];

export const EDUCATION = [
  {
    school: 'DevBhoomi Uttarakhand University',
    degree: 'B.Sc. Information Technology',
    period: '2019 — 2022',
  },
];
