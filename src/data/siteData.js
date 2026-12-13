/**
 * Centralized Business Data & Pricing Configuration
 * Update RAM upgrade prices, service descriptions, or contact details here.
 */

export const BUSINESS_INFO = {
  name: 'Sri Bhoomika Computers',
  shortName: 'Sri Bhoomika',
  tagline: 'Smart Technology. Honest Pricing.',
  location: 'Medahalli, Bengaluru',
  homeServiceRadius: 'approx. 10 km',
  phoneDisplay: '9480692400',
  phoneRaw: '9480692400',
  whatsappCountryCode: '91',
  email: 'sri.bhoomika.computers@gmail.com',
  homeServiceNote:
    'Home service is available in and around Medahalli (approximately 10 km from our location), subject to availability and distance.',
};

export const NAV_LINKS = [
  { label: 'Services', href: '#services' },
  { label: 'RAM Pricing', href: '#ram-pricing' },
  { label: 'Home Service', href: '#home-service' },
  { label: 'How It Works', href: '#how-it-works' },
  { label: 'Contact', href: '#contact' },
];

export const SERVICES = [
  {
    id: 'new-laptops',
    code: 'SVC-01',
    title: 'New Laptops',
    shortLabel: 'Laptop Sales',
    icon: 'Laptop',
    summary:
      'Guidance and sales for new laptops tailored to everyday work, study, accounting, and business needs.',
    details:
      'Share your budget and software requirements — we help you choose the right configuration without unnecessary upsells.',
    highlights: [
      'Configurations matched to student, home, and office workloads',
      'Honest advice on processor, RAM, and SSD specifications',
      'Ready-to-use setup assistance available on request',
    ],
    serviceMode: 'Studio consultation & WhatsApp quote',
    whatsappMessage:
      'Hello Sri Bhoomika Computers, I am looking to buy a new laptop. Could you help me with options and pricing?',
  },
  {
    id: 'office-pc-builds',
    code: 'SVC-02',
    title: 'Custom PC Builds for Offices',
    shortLabel: 'Office PC Builds',
    icon: 'MonitorCog',
    summary:
      'Reliable desktop workstations assembled specifically for billing, office productivity, and multi-desk setups.',
    details:
      'Balanced, serviceable desktop builds configured for your office software, display setup, and budget.',
    highlights: [
      'Spec-matched parts for office, billing, and daily business tasks',
      'Clean assembly with neat internal cabling and airflow',
      'Single-unit or multi-system office enquiries supported',
    ],
    serviceMode: 'Custom configuration quote',
    whatsappMessage:
      'Hello Sri Bhoomika Computers, I would like to enquire about a Custom PC Build for our office.',
  },
  {
    id: 'ram-ssd-upgrades',
    code: 'SVC-03',
    title: 'RAM / SSD Upgrades',
    shortLabel: 'RAM & SSD Upgrades',
    icon: 'Cpu',
    summary:
      'Practical memory and solid-state storage upgrades to eliminate lag and speed up sluggish laptops and desktops.',
    details:
      'Transparent DDR3, DDR4, and DDR5 RAM upgrade pricing with compatibility verification before installation.',
    highlights: [
      'DDR3, DDR4, and DDR5 memory upgrades (see live pricing ledger below)',
      'SSD upgrades to reduce boot and application load times',
      'Compatibility check for your exact laptop or desktop model',
    ],
    serviceMode: 'Workshop or Home Service (subject to availability)',
    whatsappMessage:
      'Hello Sri Bhoomika Computers, I want to upgrade RAM / SSD on my system. Can you check compatibility and pricing?',
  },
  {
    id: 'windows-software',
    code: 'SVC-04',
    title: 'Windows & Software Installations',
    shortLabel: 'Windows & Software',
    icon: 'AppWindow',
    summary:
      'Clean Windows installation, essential drivers, and day-to-day software setup for smooth, stable operation.',
    details:
      'Proper OS installation and driver configuration for new machines, upgraded SSDs, or systems needing a fresh start.',
    highlights: [
      'Fresh Windows installation and system driver configuration',
      'Essential everyday software and utility setup',
      'Clean configuration without unnecessary bloatware',
    ],
    serviceMode: 'Workshop or Home Service (subject to availability)',
    whatsappMessage:
      'Hello Sri Bhoomika Computers, I need Windows and software installation for my laptop/PC.',
  },
  {
    id: 'system-cleanup',
    code: 'SVC-05',
    title: 'System Cleanup and Performance Boosting',
    shortLabel: 'Cleanup & Tune-Up',
    icon: 'Gauge',
    summary:
      'Thorough cleanup and tuning for slow, cluttered, or sluggish computers to restore responsive day-to-day speed.',
    details:
      'Ideal when your laptop or desktop takes too long to start, freezes during routine tasks, or feels weighed down by clutter.',
    highlights: [
      'Startup program review and background clutter cleanup',
      'Storage cleanup and system health check',
      'Practical upgrade recommendation if hardware bottlenecks exist',
    ],
    serviceMode: 'Workshop or Home Service (subject to availability)',
    whatsappMessage:
      'Hello Sri Bhoomika Computers, my computer is running slow and needs system cleanup and performance boosting.',
  },
];

export const RAM_UPGRADE_BANNER = {
  heading: 'RAM Upgrades',
  subheading: 'More Performance. Better Value.',
  urgencyText: 'Grab your upgrades before the prices go up!',
  compatibilityNote:
    'Share your laptop or desktop model number on WhatsApp so we can confirm the exact DDR generation and slot support before your visit.',
};

export const RAM_PRICING = [
  {
    id: 'ram-8gb-ddr3',
    capacity: '8GB',
    generation: 'DDR3',
    label: '8GB DDR3',
    price: 2250,
    priceFormatted: 'Rs. 2,250',
    mrp: 4100,
    mrpFormatted: 'Rs. 4,100',
    badgeType: 'mrp',
    badgeLabel: 'MRP: Rs. 4,100',
    useCase: 'For older laptops & desktops needing headroom',
    whatsappMessage:
      'Hello Sri Bhoomika Computers, I would like to enquire about the 8GB DDR3 RAM upgrade (Rs. 2,250).',
  },
  {
    id: 'ram-4gb-ddr3',
    capacity: '4GB',
    generation: 'DDR3',
    label: '4GB DDR3',
    price: 1550,
    priceFormatted: 'Rs. 1,550',
    mrp: null,
    mrpFormatted: null,
    badgeType: null,
    badgeLabel: null,
    useCase: 'Budget memory boost for basic DDR3 systems',
    whatsappMessage:
      'Hello Sri Bhoomika Computers, I would like to enquire about the 4GB DDR3 RAM upgrade (Rs. 1,550).',
  },
  {
    id: 'ram-8gb-ddr4',
    capacity: '8GB',
    generation: 'DDR4',
    label: '8GB DDR4',
    price: 6500,
    priceFormatted: 'Rs. 6,500',
    mrp: null,
    mrpFormatted: null,
    badgeType: 'percent',
    badgeLabel: '≈50% OFF on MRP!',
    useCase: 'Smooth everyday multitasking for DDR4 systems',
    whatsappMessage:
      'Hello Sri Bhoomika Computers, I would like to enquire about the 8GB DDR4 RAM upgrade (Rs. 6,500).',
  },
  {
    id: 'ram-16gb-ddr4',
    capacity: '16GB',
    generation: 'DDR4',
    label: '16GB DDR4',
    price: 13150,
    priceFormatted: 'Rs. 13,150',
    mrp: 25100,
    mrpFormatted: 'Rs. 25,100',
    badgeType: 'mrp',
    badgeLabel: 'MRP: Rs. 25,100',
    useCase: 'Heavy spreadsheets, office workloads & multitasking',
    whatsappMessage:
      'Hello Sri Bhoomika Computers, I would like to enquire about the 16GB DDR4 RAM upgrade (Rs. 13,150).',
  },
  {
    id: 'ram-8gb-ddr5',
    capacity: '8GB',
    generation: 'DDR5',
    label: '8GB DDR5',
    price: 16950,
    priceFormatted: 'Rs. 16,950',
    mrp: 22100,
    mrpFormatted: 'Rs. 22,100',
    badgeType: 'mrp',
    badgeLabel: 'MRP: Rs. 22,100',
    useCase: 'High-speed memory for newer DDR5 platforms',
    whatsappMessage:
      'Hello Sri Bhoomika Computers, I would like to enquire about the 8GB DDR5 RAM upgrade (Rs. 16,950).',
  },
];

export const HOME_SERVICE_HIGHLIGHTS = [
  {
    title: 'Medahalli & Nearby Areas',
    description:
      'Doorstep service coverage around Medahalli, Bengaluru within an approximate 10 km radius.',
  },
  {
    title: 'Availability & Distance Based',
    description:
      'Home visits are scheduled based on technician availability and exact distance from our Medahalli location.',
  },
  {
    title: 'Confirm Before Booking',
    description:
      'Message your area name and requirement on WhatsApp or call 9480692400 to check slot availability.',
  },
];

export const SERVICE_STEPS = [
  {
    step: '01',
    title: 'Share Your Requirement',
    description:
      'Call or message us on WhatsApp at 9480692400 with your laptop or desktop model, issue, or upgrade goal.',
  },
  {
    step: '02',
    title: 'Compatibility & Honest Quote',
    description:
      'We verify the right parts or service scope (such as DDR3, DDR4, or DDR5 compatibility) and share transparent pricing upfront.',
  },
  {
    step: '03',
    title: 'Home Visit or Drop-Off',
    description:
      'Choose a home service visit around Medahalli (within ~10 km, subject to availability) or drop off your system at our location.',
  },
  {
    step: '04',
    title: 'Installation & Verification',
    description:
      'We complete the upgrade, software setup, or system cleanup cleanly and verify everything works smoothly before handover.',
  },
];
