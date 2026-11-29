// Demo data for the two dashboards. Replace with database data when the backend is connected.

export const couple = {
  names: 'Vidhi and Darshan', email: 'vidhi.darshan@gmail.com', packageName: 'Complete Wedding Package',
  weddingDate: '10 March', daysToGo: 25, coordinator: 'Meera Sharma',
};

export const stages = [
  { title: 'Consultation and vision setting', desc: 'We understood your story, culture and hopes for the celebration.', when: 'Done in December' },
  { title: 'Concept development', desc: 'Your design idea was shaped, blending traditional craft with modern space design.', when: 'Done in January' },
  { title: 'Artisan collaboration', desc: 'We are matching skilled artisans to your design.', you: 'Nothing is needed from you right now.', when: 'In progress' },
  { title: 'Sampling and prototyping', desc: 'Samples of key pieces are made and checked.', you: 'You will see and approve samples before anything is made.', when: 'Coming up' },
  { title: 'Production and fabrication', desc: 'Approved pieces are made in full by the artisans.', when: 'Coming up' },
  { title: 'On-site installation', desc: 'Our team sets everything up at the venue.', you: 'You do a final walkthrough with us.', when: 'Coming up' },
];
export const currentStage = 2; // 0-based

export type Instalment = { id: number; title: string; amount: number; due: string; paidOn?: string };
export const instalments: Instalment[] = [
  { id: 1, title: 'Booking amount', amount: 180000, due: '5 December', paidOn: '5 December' },
  { id: 2, title: 'Second instalment', amount: 180000, due: '15 February' },
  { id: 3, title: 'Before installation', amount: 30000, due: '1 March' },
  { id: 4, title: 'On the wedding day', amount: 30000, due: '10 March' },
  { id: 5, title: 'After the wedding', amount: 30000, due: '20 March' },
];

export const updates = [
  { when: 'Today', from: 'Meera Sharma, Wedding Coordinator', text: 'Your rangoli design samples are final. Photos will reach your email within 24 hours.', cta: 'See samples' },
  { when: 'Yesterday', from: 'Chandni Textiles Team', text: 'The embroidered drapes are 80% done. A quality check is planned for 10 February.' },
  { when: '3 days ago', from: 'Kalārika Finance Team', text: 'Your second payment of ₹1,80,000 is due on 15 February.', cta: 'Make payment', href: '/dashboard/pay/' },
];

// Moodboard images from Figma, in board order (three columns); h is the tile height, crop is [h, l, t, w] in percent
export const moodboard: { img: string; h: number; crop?: [number, number, number, number] }[][] = [
  [{ img: 'mb-1', h: 260, crop: [108.77, -4.17, 0, 108.33] }, { img: 'mb-2', h: 340 }, { img: 'mb-3', h: 300 }],
  [{ img: 'mb-4', h: 340, crop: [121.94, 0, -15.96, 100] }, { img: 'mb-5', h: 300, crop: [218.44, -0.03, -114.88, 100.03] }, { img: 'mb-6', h: 260, crop: [104.25, 0, 0, 100] }],
  [{ img: 'mb-7', h: 300 }, { img: 'mb-8', h: 260 }, { img: 'mb-9', h: 340, crop: [124.65, 0, -11.87, 100] }],
];

// Artisan side
export const artisan = { name: 'Neeraj Jain', phone: '+91 96582 45876', coordinator: 'Riya Shah', coordinatorLangs: 'Hindi, Gujarati and English', bank: 'Bank of Baroda ••• 4521' };

export type Order = {
  id: string; code: string; name: string; items: { what: string; note: string }[]; date: string; deliver: string;
  status: 'making' | 'new' | 'done'; paid: number; total: number; stage: number;
};
export const orders: Order[] = [
  { id: 'patel', code: 'ORD-2026-002', name: "Patel's Wedding", items: [{ what: '20 gift boxes', note: 'Embroidered, maroon and gold' }, { what: '20 copper bells', note: 'Small, with thread tassels' }], date: '13 February 2026', deliver: 'Deliver by 13 Feb 2026', status: 'making', paid: 4000, total: 10000, stage: 1 },
  { id: 'shetty', code: 'ORD-2024-004', name: "Shetty's Wedding", items: [{ what: '100 gift boxes', note: 'Design to be confirmed' }, { what: '50 backdrops', note: 'Design to be confirmed' }], date: 'To be confirmed', deliver: 'Date to be confirmed', status: 'new', paid: 0, total: 0, stage: 0 },
  { id: 'kumar', code: 'ORD-2024-003', name: "Kumar's Wedding", items: [{ what: '25 gift boxes', note: '' }, { what: '15 backdrops', note: '' }], date: '25 January 2026', deliver: 'Delivered 25 Jan 2026', status: 'done', paid: 30000, total: 30000, stage: 4 },
  { id: 'sharma', code: 'ORD-2026-001', name: "Sharma's Wedding", items: [{ what: '17 gift boxes', note: '' }, { what: '5 backdrops', note: '' }], date: '5 January 2026', deliver: 'Delivered 5 Jan 2026', status: 'done', paid: 40000, total: 40000, stage: 4 },
];

export const languages = [
  ['हिन्दी', 'Hindi'], ['ગુજરાતી', 'Gujarati'], ['English', 'English'], ['मराठी', 'Marathi'], ['বাংলা', 'Bengali'], ['தமிழ்', 'Tamil'],
  ['తెలుగు', 'Telugu'], ['ಕನ್ನಡ', 'Kannada'], ['ଓଡ଼ିଆ', 'Odia'], ['ਪੰਜਾਬੀ', 'Punjabi'], ['മലയാളം', 'Malayalam'], ['اردو', 'Urdu'],
];

export const rupees = (n: number) => '₹' + n.toLocaleString('en-IN');
