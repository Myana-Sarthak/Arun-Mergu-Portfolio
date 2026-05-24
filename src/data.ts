import { Project, TimelineItem, SkillItem, ServiceItem, TestimonialItem } from './types';

// Using actual generated asset paths for the primary images
export const PORTFOLIO_PROJECTS: Project[] = [
  {
    id: 'proj-1',
    category: 'Bike Designs',
    title: 'Aero Concept Racing Poster',
    client: 'HyperDrive Motorsports',
    year: '2024',
    role: 'Lead Graphic Designer',
    description: 'Futuristic aerodynamic high-performance sports motorcycle poster with customized industrial typography layout and bold lighting lines designed to capture velocity and power.',
    image: 'https://pasteimg.com/images/2026/05/24/251773.jpg',
    stats: { label: 'Behance Rating', value: '4.8k+' },
    keyDeliverables: ['Poster Layout', 'Retouching & Compositing', 'Graphic Accents', 'Custom Typography']
  },
  {
    id: 'proj-2',
    category: 'Real Estate Designs',
    title: 'Premium Real Estate Marketing Poster',
    client: 'Meet Owner Solutions',
    year: '2023',
    role: 'Creative Poster Designer',
    description: 'High-conversion real estate marketing poster showcasing premium property layouts, commercial banners, and luxurious villa catalog listings targeted at prospective buyers.',
    image: 'https://pasteimg.com/images/2026/05/24/251752.jpg',
    stats: { label: 'Investment Clicks', value: '+35%' },
    keyDeliverables: ['Print Format poster', 'Corporate Color Grading', 'Marketing Banner', 'Ad Visual Suites']
  },
  {
    id: 'proj-3',
    category: 'Tech Designs',
    title: 'Modern Tech UI/UX Showcase',
    client: 'Metrix Now Solutions (mntechs)',
    year: '2024',
    role: 'Senior Graphic Designer',
    description: 'High-fidelity technical vector illustrations, web dashboard banners, and modern corporate software layouts crafted for software solutions and enterprise SaaS clients.',
    image: 'https://pasteimg.com/images/2026/05/24/251746.jpg',
    stats: { label: 'UI Usability', value: '98%' },
    keyDeliverables: ['Web Banner Layouts', 'Dark Mode UI/UX Assets', 'Corporate Vector Assets', 'Interface Mockups']
  },
  {
    id: 'proj-4',
    category: 'Health & Fitness',
    title: 'Yoga & Fitness Exhibition Poster',
    client: 'Vinyasa Yoga Institute',
    year: '2024',
    role: 'Graphic Designer',
    description: 'A vibrant advertisement poster designed for health and meditation programs. Uses balanced minimalist geometry and graceful wellness silhouettes to inspire mindfulness and active lifestyle engagement.',
    image: 'https://pasteimg.com/images/2026/05/24/251779.jpg',
    stats: { label: 'Lead Generation', value: '2.5k+' },
    keyDeliverables: ['Fitness Creative Layout', 'Visual Balance Styling', 'Color Harmonies', 'Bespoke Illustration']
  },
  {
    id: 'proj-5',
    category: 'Interior Designs',
    title: 'UPVC Premium Interior Design Portfolio',
    client: 'DecoSpace Materials',
    year: '2023',
    role: 'Visual Concept Artist',
    description: 'Elegant product portfolio cards displaying UPVC sliding doors, luxury double-glazing frames, and modular window materials in modern residential interior settings.',
    image: 'https://pasteimg.com/images/2026/05/24/36131.jpg',
    stats: { label: 'Catalog Appeal', value: '92%' },
    keyDeliverables: ['Interior Product Framing', 'Digital Brochure Pages', 'Render Post-processing', 'Material Highlights']
  },
  {
    id: 'proj-6',
    category: 'Education Ads',
    title: 'Institute Admission Campaign Poster',
    client: 'Ayyappa Institutions',
    year: '2024',
    role: 'Academic Visualizer',
    description: 'Strategic enrollment poster and marketing creative designed for high schools and degree colleges. Features campus highlights, structural curriculum details, and corporate layouts.',
    image: 'https://pasteimg.com/images/2026/05/24/35717.jpg',
    stats: { label: 'Enrollment Uplift', value: '25%' },
    keyDeliverables: ['Print Flyer layouts', 'Academic Info-graphics', 'School Branding Alignment', 'Campaign Assets']
  },
  {
    id: 'proj-7',
    category: 'Digital Marketing',
    title: 'Digital Marketing Performance Flyer',
    client: 'Marketing Wings Agency',
    year: '2023',
    role: 'Marketing Content Creator',
    description: 'High-speed social ad banners and cohesive performance templates optimized to drive clicks and engagement across social channels for commercial brands and startups.',
    image: 'https://pasteimg.com/images/2026/05/24/35666.jpg',
    stats: { label: 'CTR Engagement', value: '+45%' },
    keyDeliverables: ['Engagement Layouts', 'Optimized Ad Ratios', 'Lead Capture Assets', 'Social Campaign Aesthetics']
  },
  {
    id: 'proj-8',
    category: 'Food Advertisement',
    title: 'Delicious Food & Restaurant Poster',
    client: 'The Gourmet Kitchen',
    year: '2024',
    role: 'Creative Food Illustrator',
    description: 'Delectable commercial food advertisement designs and social banner graphics displaying delicious menu culinary layouts with premium food styling and rich typography to drive high-density orders.',
    image: 'https://pasteimg.com/images/2026/05/24/36850.jpg',
    stats: { label: 'Customer Appetite', value: '+50%' },
    keyDeliverables: ['Appetizing Layouts', 'Gourmet Graphic Assets', 'Social Campaign Headers', 'Vibrant Color Styling']
  }
];

export const TIMELINE_ITEMS: TimelineItem[] = [
  // Education (Chronological: newer first)
  {
    id: 'edu-4',
    type: 'education',
    title: 'Advanced Diploma in Animation',
    subtitle: 'Arena Animation',
    period: '2022 - 2024',
    details: [
      'Rigorous professional training in advanced 2D & 3D compositing, video editing, lighting, and layout design',
      'Specialized in Autodesk Maya, Adobe After Effects, Premiere Pro, and Photoshop',
      'Gained deep competencies in motion typography, special effects, and cinematic video editing'
    ],
    iconName: 'Clapperboard'
  },
  {
    id: 'edu-3',
    type: 'education',
    title: 'Bachelor of Arts (Degree)',
    subtitle: 'Ayyappa Degree Collage',
    period: '2020 - 2023',
    details: [
      'Built a strong theoretical foundation in visual aesthetics, composition, and communicative media',
      'Integrated research methods with graphic arts to form cohesive advertising strategies',
      'Conducted projects analyzing corporate branding patterns and consumer engagement models'
    ],
    iconName: 'GraduationCap'
  },
  {
    id: 'edu-2',
    type: 'education',
    title: 'Intermediate',
    subtitle: 'SR Junior Collage',
    period: '2018 - 2020',
    details: [
      'Focused on analytical reasoning, structured design layouts, and initial multimedia concepts',
      'Cultivated specialized visual layout patterns and creative presentation standards',
      'Participated in regional drawing, painting, and design symposiums with honors'
    ],
    iconName: 'BookOpen'
  },
  {
    id: 'edu-1',
    type: 'education',
    title: 'Secondary Education (SSC)',
    subtitle: 'Vignan High School',
    period: '2017 - 2018',
    details: [
      'Acquired early academic fundamentals with introductory computer graphics and painting tools',
      'Ranked highly in visual arts contests, science poster designs, and local design events',
      'Pioneered initial artistic projects that led directly to a dedicated career in graphic design'
    ],
    iconName: 'Award'
  },

  // Experience (Newer first)
  {
    id: 'exp-3',
    type: 'experience',
    title: 'Graphic Designer',
    subtitle: 'Metrix Now Solutions Private Limited (mntechs)',
    period: '2024 - Present',
    location: 'Siricilla / Remote',
    details: [
      'Worked as a Graphic Designer in a software Company delivering pixel-perfect tech assets',
      'Crafts creative layouts, promotional materials, tech portfolios, and dark UI concept layouts',
      'Collaborates on visual identity suites and interactive design cards for product catalogs'
    ],
    iconName: 'Cpu',
    current: true
  },
  {
    id: 'exp-2',
    type: 'experience',
    title: 'Junior Graphic Designer',
    subtitle: 'Meet Owner Solutions Private Limited',
    period: '2023',
    location: 'Remote',
    details: [
      'Worked as a Jr. Graphic Designer in a realestate Platform focusing on plot/villa poster concepts',
      'Created high-conversion estate templates, neighborhood leaflets, and promotional site boards',
      'Ensured crisp typography and high-impact layout scaling for both digital and print media'
    ],
    iconName: 'Briefcase'
  },
  {
    id: 'exp-1',
    type: 'experience',
    title: 'Junior Graphic Designer',
    subtitle: 'Marketing Wings Agency',
    period: '2022',
    location: 'Remote',
    details: [
      'Worked as a Jr. Graphic Designer in a Digital Marketing Company producing social ad banners',
      'Developed creative layouts for active multi-platform social media marketing campaigns',
      'Acquired expert proficiency with rapid Adobe design suites, Canva, and corporate presentations'
    ],
    iconName: 'Megaphone'
  }
];

export const SKILLS: SkillItem[] = [
  { name: 'Adobe Photoshop', category: 'software', level: 95, iconName: 'Layers', color: 'from-blue-600 to-indigo-500' },
  { name: 'Adobe Illustrator', category: 'software', level: 92, iconName: 'PenTool', color: 'from-amber-500 to-orange-500' },
  { name: 'Adobe After Effects', category: 'software', level: 88, iconName: 'Cpu', color: 'from-purple-700 to-violet-500' },
  { name: 'Adobe Premiere Pro', category: 'software', level: 90, iconName: 'Play', color: 'from-fuchsia-600 to-purple-600' },
  { name: 'Autodesk Maya', category: 'software', level: 80, iconName: 'Globe', color: 'from-cyan-600 to-sky-500' },
  { name: 'Canva Design', category: 'software', level: 95, iconName: 'Layout', color: 'from-teal-400 to-emerald-500' },
  { name: 'UI/UX Design', category: 'ui-ux', level: 85, iconName: 'LayoutGrid', color: 'from-cyan-400 to-violet-400' },
  { name: 'Motion Graphics', category: 'core', level: 88, iconName: 'Sparkles', color: 'from-pink-500 to-rose-500' },
  { name: 'Poster Design', category: 'core', level: 95, iconName: 'FileImage', color: 'from-purple-500 to-pink-500' },
  { name: 'Branding Design', category: 'core', level: 92, iconName: 'Activity', color: 'from-orange-500 to-red-500' },
  { name: 'Video Editing', category: 'core', level: 94, iconName: 'Video', color: 'from-red-500 to-pink-600' }
];

export const SERVICES: ServiceItem[] = [
  {
    id: 'serv-1',
    title: 'UI/UX Design',
    description: 'Crafting responsive, high-fidelity user interfaces and intuitive mobile screens & mockups.',
    items: ['App UI Design', 'Website UI Design', 'User Experience Design', 'Wireframing & Prototyping'],
    iconName: 'LayoutGrid',
    accentClass: 'text-cyan-400 group-hover:text-cyan-300'
  },
  {
    id: 'serv-2',
    title: 'Graphic Design',
    description: 'Transforming complex branding ideas into high-visibility, professional marketing masterpieces.',
    items: ['Branding & Logos', 'Poster Design', 'Social Media Creatives', 'Real Estate Collateral'],
    iconName: 'Paintbrush',
    accentClass: 'text-purple-400 group-hover:text-purple-300'
  },
  {
    id: 'serv-3',
    title: 'Video Editing & Motion Graphics',
    description: 'Syncing dynamic transitions, custom text layers, and special effects with modern brand soundtracks.',
    items: ['Social Media Reel Editing', 'Promotional Videos', 'Motion Graphics Intros', 'Cinematic Clips'],
    iconName: 'Tv',
    accentClass: 'text-red-400 group-hover:text-red-300'
  },
  {
    id: 'serv-4',
    title: 'Content & Research',
    description: 'Fusing strategic visual designs with compelling copy research that elevates your corporate voice.',
    items: ['Visual Concept Development', 'Brand Copy Integration', 'Audience-Specific Messaging', 'Strategic Layouts'],
    iconName: 'Compass',
    accentClass: 'text-amber-400 group-hover:text-amber-300'
  }
];

export const TESTIMONIALS: TestimonialItem[] = [
  {
    id: 'test-1',
    author: 'Sajidha',
    role: 'Founder',
    company: 'Startup Brand',
    quote: 'I had an excellent experience working with Arun! He designed logos and creative materials for my startup company, and his work truly exceeded expectations. His creativity, professionalism, and eye for detail are impressive. Arun perfectly understands client needs and delivers high-quality designs on time. Highly recommended for anyone looking for a skilled and reliable graphic designer!',
    rating: 5,
    avatarSeed: 'sajidha'
  },
  {
    id: 'test-2',
    author: 'Rishitha Ragana',
    role: 'Founder & Owner',
    company: 'Restaurant Brand',
    quote: 'I run a restaurant, and the graphic designer created a wonderful poster for me! I really loved the creativity and unique style. The design was eye-catching and perfectly suited my brand. Truly amazing work!',
    rating: 5,
    avatarSeed: 'rishitha'
  },
  {
    id: 'test-3',
    author: 'Muthyala Nayudu',
    role: 'Founder',
    company: 'Digital Solutions Startup',
    quote: 'I had an excellent experience working with Arun. He designed logos, posters, mockups, and mobile screens for my startup, and the results exceeded my expectations. His creativity, attention to detail, and strong design sense are truly commendable. Arun has a remarkable ability to understand the client\'s vision and translate it into professional, visually compelling designs. I highly recommend Arun to anyone looking for a skilled and dependable graphic designer.',
    rating: 5,
    avatarSeed: 'muthyala'
  },
  {
    id: 'test-4',
    author: 'Bhavani Prasad',
    role: 'Agency Founder',
    company: 'Digital Marketing Wings',
    quote: 'As a small digital marketing agency owner, I appreciate how our Freelance designer goes beyond design — they focus on improving engagement and brand impact. Our clients love the results every time!',
    rating: 5,
    avatarSeed: 'bhavani'
  }
];
