// All site content lives here, so text can be changed without touching page layouts.
// Image names refer to files in /public/images (exported from Figma). Missing images show a cream placeholder.

export const contact = {
  phone: '+91 88894 44450',
  phoneHref: 'tel:+918889444450',
  whatsapp: '+91 88894 44460',
  whatsappHref: 'https://wa.me/918889444460',
  email: 'kalarika@gmail.com',
  hours: 'Available every day, 9 AM–6 PM',
};

export type Package = {
  slug: string; name: string; short: string; tagline: string; priceLabel: string; price: string;
  guests: string; coverLabel: string; cover: string; events: string; includes: string; image: string;
  bullets: string[];
  details: { title: string; items: string[] }[];
  intro: string;
  included: { title: string; items: string[]; image: string }[];
  budget: string; budgetNote: string;
};

const extras = [
  { title: 'Special Bride & Groom Entries', text: 'Memorable entry concepts tailored to your style.', image: 'extra-entries' },
  { title: 'Handcrafted Artisan Elements', text: 'Custom-crafted decor pieces designed to reflect your theme.', image: 'extra-artisan' },
  { title: 'Personalised Signage', text: 'Custom name boards and directional decor details for every function.', image: 'extra-signage' },
  { title: 'Return Gift Styling', text: 'Elegantly presented gifts styled to leave a lasting impression.', image: 'extra-gifts' },
  { title: 'Personalised Invitation Sets', text: 'Coordinated invitation designs aligned with your wedding aesthetic.', image: 'extra-invites' },
  { title: 'Guest Welcome Kits', text: 'Thoughtfully curated welcome hampers for your guests.', image: 'extra-welcome' },
];
export const packageExtras = extras;

const functionsIncluded = [
  { title: 'Haldi', image: 'pkg-haldi', items: ['Floral backdrop styled to match your chosen color palette', 'Themed seating arrangements for family and guests', 'Decorative props and traditional accent elements', 'Entrance decor styled to create a warm welcome', 'Custom signage reflecting the event theme', 'Coordinated styling details for a cohesive look'] },
  { title: 'Mehendi', image: 'pkg-mehendi', items: ['Theme-based decor concept tailored to your preference', 'Stage backdrop designed for performances and photos', 'Guest seating styled with coordinated fabrics and florals', 'Dedicated photo booth or Instagram-worthy corner', 'Table decor with matching centerpieces and accents', 'Floral and draped elements enhancing overall ambience'] },
  { title: 'Sangeet', image: 'pkg-sangeet', items: ['Statement stage backdrop with structured design elements', 'Ambient lighting concept to elevate the mood', 'Decorated dance floor area for performances', 'Lounge seating styled for comfort and elegance', 'Grand entrance decor for impactful guest arrival', 'Ceiling or overhead décor to enhance scale'] },
  { title: 'Wedding', image: 'pkg-wedding', items: ['Custom mandap structure suited to the venue', 'Floral detailing and draping aligned with theme', 'Aisle decor for a graceful bridal entry', 'Ritual area styling and ceremonial accents', 'Bride and groom seating design', 'Entrance installations and focal decor elements'] },
];

export const packages: Package[] = [
  {
    slug: 'complete-wedding', name: 'Complete Wedding Package', short: 'Complete Wedding', image: 'pkg-complete',
    tagline: 'A handcrafted celebration rooted in tradition and elevated with contemporary elegance.',
    priceLabel: 'Starting from', price: '₹4,50,000', guests: '300–500', coverLabel: 'Covers', cover: 'All 4 functions',
    events: 'Haldi · Mehendi · Sangeet · Wedding', includes: 'Design, décor, florals and on-site setup',
    bullets: ['Venue theme concept & design planning', 'Customised décor for all wedding functions', 'Floral styling & stage setup', 'On-site setup and end-to-end execution'],
    details: [
      { title: 'What You Can Customise', items: ['Theme, colour palette and florals', 'Stage and seating layout for your venue', 'Craft accents such as Zardosi or Warli', 'Signage, invitations and welcome kits'] },
      { title: 'Built for 300–500 Guests', items: ['Suits halls, lawns and resorts', 'Décor across multiple event spaces', 'One look across all functions', 'Larger events quoted separately'] },
      { title: 'What Each Event Includes', items: ['Haldi: floral backdrop and seating', 'Mehendi: stage and styled seating', 'Sangeet: stage, lighting, dance floor', 'Wedding: mandap and ceremony décor'] },
    ],
    intro: 'From Haldi to the wedding ceremony, every function is styled with cohesive design, elegance, and intentional detail. Each celebration flows seamlessly while maintaining its own distinct character.',
    included: functionsIncluded,
    budget: 'Starting from ₹4,50,000',
    budgetNote: 'Pricing varies based on guest count, venue scale, florals, and custom elements. We ensure transparent quotations with no hidden costs.',
  },
  {
    slug: 'artisan-experience', name: 'Artisan Experience Package', short: 'Artisan Experience', image: 'pkg-artisan',
    tagline: 'Décor made by hand, by the artisans who keep India’s crafts alive.',
    priceLabel: 'Starting from', price: '₹1,50,000', guests: '100–300', coverLabel: 'Best for', cover: 'Craft-led décor',
    events: 'Any one or two functions', includes: 'Handcrafted installations and live craft demos',
    bullets: ['Handcrafted décor installations', 'Collaboration with skilled local artisans', 'Live artisan demonstrations during events', 'Integration of traditional art forms'],
    details: [
      { title: 'What You Can Customise', items: ['Choice of craft: block print, Zardosi, Warli', 'Colour palette to match your theme', 'Size and placement of installations', 'A live demo at one of your functions'] },
      { title: 'Built for 100–300 Guests', items: ['Suits homes, courtyards and boutique venues', 'Installations sized for intimate spaces', 'Works alongside your own decorator', 'Larger events quoted separately'] },
      { title: 'What Artisans Bring', items: ['Handcrafted backdrops and hangings', 'Craft-led table and entry décor', 'A live artisan demonstration', 'Story cards about each craft'] },
    ],
    intro: 'Every piece is made by hand with skilled local artisans, so your celebration carries a real craft story that guests can see and touch.',
    included: [
      { title: 'Handcrafted Installations', image: 'pkg-haldi', items: ['Backdrops, hangings and entry pieces made by hand', 'Designed around your colours and venue', 'Delivered and installed by our team'] },
      { title: 'Artisan Collaboration', image: 'pkg-mehendi', items: ['Matched with skilled artisans from across India', 'You see samples before anything is made', 'Fair pay for every artisan involved'] },
      { title: 'Live Demonstrations', image: 'pkg-sangeet', items: ['An artisan demonstrates their craft at your event', 'Guests can try simple techniques', 'A memorable moment for photos'] },
      { title: 'Traditional Art Forms', image: 'pkg-wedding', items: ['Warli, Madhubani, Zardosi, block printing and more', 'Each craft explained on a small story card', 'Pieces you can keep after the wedding'] },
    ],
    budget: 'Starting from ₹1,50,000',
    budgetNote: 'Pricing depends on the crafts, the number of pieces and your venue. Every quote is clear, with no hidden costs.',
  },
  {
    slug: 'function-wise', name: 'Event / Function Wise Package', short: 'Event / Function Wise', image: 'pkg-function',
    tagline: 'Choose only the functions you need, each with its own theme.',
    priceLabel: 'From, per function', price: '₹75,000', guests: '50–300', coverLabel: 'Covers', cover: 'Any function',
    events: 'Pick any: Haldi, Mehendi, Sangeet, Wedding', includes: 'Theme, stage, florals and setup for each function',
    bullets: ['Custom theme for each function (Haldi, Mehendi, Sangeet, Wedding)', 'Function-specific stage & backdrop design', 'Coordinated floral and prop styling', 'Dedicated setup and on-site management'],
    details: [
      { title: 'What You Can Customise', items: ['A different theme for each function', 'Stage and backdrop for each event', 'Florals and props', 'Add more functions at any time'] },
      { title: 'Built for 50–300 Guests', items: ['Suits homes, halls and lawns', 'Sized to each function’s guest list', 'Quick setup and pack-up', 'Larger events quoted separately'] },
      { title: 'What Each Event Includes', items: ['Haldi: floral backdrop and seating', 'Mehendi: stage and styled seating', 'Sangeet: stage, lighting, dance floor', 'Wedding: mandap and ceremony décor'] },
    ],
    intro: 'Book one function or several. Each one gets its own theme, stage and on-site team, and they can still share one colour story.',
    included: functionsIncluded,
    budget: 'From ₹75,000 per function',
    budgetNote: 'Pricing depends on the function, guest count and venue. Every quote is clear, with no hidden costs.',
  },
  {
    slug: 'custom', name: 'Custom Package', short: 'Custom', image: 'pkg-custom',
    tagline: 'Your theme and your budget, designed with you from the first idea.',
    priceLabel: 'Price', price: 'On request', guests: 'Any size', coverLabel: 'Best for', cover: 'Your own theme',
    events: 'Any mix of functions', includes: 'Theme design, décor, artisans and full planning',
    bullets: ['Fully personalised theme development', 'Flexible décor elements based on budget', 'Unique colour palette & styling curation', 'End-to-end planning and execution support'],
    details: [
      { title: 'What You Can Customise', items: ['Everything: theme, palette, crafts, layout', 'Mix décor and artisan elements', 'Choose which functions we handle', 'Payments spread to suit your budget'] },
      { title: 'Built for Any Size', items: ['From 50-guest home functions', 'To 1,000-guest destination weddings', 'Multiple venues and cities', 'Quote shared after a first call'] },
      { title: 'How It Works', items: ['1. A free first call about your idea', '2. Concept and moodboard', '3. A clear, detailed quote', '4. Planning, making and setup'] },
    ],
    intro: 'A Custom Package starts with your story. We shape the theme, crafts and scale around it, and adjust as your plans change.',
    included: [
      { title: 'Theme Development', image: 'pkg-haldi', items: ['A theme built from your story and traditions', 'Moodboard and concept before any quote', 'Changes welcome until you approve'] },
      { title: 'Flexible Décor', image: 'pkg-mehendi', items: ['Pick the décor elements that matter most', 'Scale up or down to fit your budget', 'Mix with pieces you already own'] },
      { title: 'Colour and Styling', image: 'pkg-sangeet', items: ['A colour palette unique to you', 'Florals, fabrics and lighting that match', 'One look across every function'] },
      { title: 'End-to-End Support', image: 'pkg-wedding', items: ['A dedicated coordinator from day one', 'Artisans, vendors and setup handled for you', 'On-site team on every event day'] },
    ],
    budget: 'Price on request',
    budgetNote: 'Tell us your budget and we will shape the design around it. Every quote is clear, with no hidden costs.',
  },
];

export const packageFaqs = [
  { q: 'Can packages be customised?', a: 'Yes. Every package is a starting point. We adjust the theme, crafts, scale and functions to fit your plans.' },
  { q: 'How is pricing determined?', a: 'By guest count, venue size, the number of functions, florals and any custom craft pieces. You get a clear written quote with no hidden costs.' },
  { q: 'How long in advance should we book?', a: 'Ideally four to six months before the wedding, so artisans have time to make and sample each piece. Shorter timelines are possible for smaller events.' },
];

export const processSteps = [
  { title: 'Consultation & Vision Setting', text: 'We begin by understanding the couple’s story, cultural context and expectations to define a clear and meaningful direction for the celebration.' },
  { title: 'Concept Development', text: 'Our team translates insights into a cohesive design narrative, blending traditional craft with contemporary spatial design.' },
  { title: 'Artisan Collaboration', text: 'We identify and collaborate with skilled artisans, aligning craft techniques with the design intent and project requirements.' },
  { title: 'Sampling & Prototyping', text: 'Select elements are developed and tested through samples to ensure quality, material integrity and visual alignment.' },
  { title: 'Production & Fabrication', text: 'Once approved, all design elements move into full-scale production, managed with precision and clear coordination.' },
  { title: 'On-Site Installation', text: 'Our team oversees installation at the venue, ensuring every detail is executed seamlessly and as envisioned.' },
];

export const values = [
  { title: 'Cultural Integrity', text: 'We honour regional traditions and art forms by representing them with authenticity, respect and contextual accuracy.' },
  { title: 'Craftsmanship', text: 'We value skilled making, paying close attention to materials, processes and the hands behind every crafted detail.' },
  { title: 'Emotional Meaning', text: 'We design experiences and objects that hold personal significance and become lasting memories beyond the moment.' },
  { title: 'Community Empowerment', text: 'We work closely with artisans and cultural practitioners to create fair opportunities, visibility and sustainable livelihoods.' },
  { title: 'Trust & Transparency', text: 'We believe in honest communication, fair pricing and clarity across every stage of collaboration and delivery.' },
];

export const artForms = [
  { name: 'Zardosi', text: 'Metal-thread embroidery on rich fabric', image: 'art-zardosi' },
  { name: 'White Metal & Meenakari', text: 'Enamelled metalwork in bright colours', image: 'art-meenakari' },
  { name: 'Warli', text: 'White line art on earthy backgrounds', image: 'art-warli' },
  { name: 'Rogan', text: 'Fine painted patterns from Kutch', image: 'art-rogan' },
];

export type Wedding = { slug: string; title: string; couple: string; location: string; artForms: string; text: string; image: string; };
export const weddings: Wedding[] = [
  { slug: 'echoes-of-rajasthani-heritage', title: 'Echoes of Rajasthani Heritage', couple: 'Vidhi & Darshan', location: 'Udaipur, Rajasthan', artForms: 'Zardosi & Meenakari Craft', image: 'wedding-udaipur',
    text: 'A three-day destination wedding rooted in Rajasthani craft traditions. Designed around regal tones, intricate metal detailing, and layered textile artistry, this celebration brought heritage craftsmanship into a contemporary luxury setting.' },
  { slug: 'woven-in-ritual-and-simplicity', title: 'Woven in Ritual & Simplicity', couple: 'Samya & Arjun', location: 'Ahmedabad, Gujarat', artForms: 'Textile Craft, Warli Interpretation', image: 'wedding-ahmedabad',
    text: 'An intimate Ahmedabad wedding centred around family and meaningful rituals. Soft textile detailing and subtle folk art elements created warmth. Every space reflected simplicity with thoughtful craftsmanship.' },
  { slug: 'tradition-in-a-contemporary-frame', title: 'Tradition in a Contemporary Frame', couple: 'Megha & Kunal', location: 'Bengaluru, Karnataka', artForms: 'Modular Metal Craft, Contemporary Textile Integration', image: 'wedding-bengaluru',
    text: 'A Bengaluru celebration blending clean modern structures with heritage art forms. Modular craft installations added texture without overwhelming the space. A balanced expression of tradition within a contemporary setting.' },
  { slug: 'threads-of-gold-and-earth', title: 'Threads of Gold & Earth', couple: 'Rhea & Dev', location: 'Jaipur, Rajasthan', artForms: 'Zardosi, White Metal Craft', image: 'wedding-jaipur',
    text: 'A Jaipur celebration inspired by warm earthy tones and intricate gold detailing. Zardosi embroidery and handcrafted metal accents defined the ceremony space. A vibrant yet balanced wedding that honoured tradition with refined execution.' },
];

export type Blog = { slug: string; title: string; excerpt: string; category: string; image: string; dek?: string; short?: string; hero?: string; body?: { h?: string; p?: string; quote?: string; imgs?: boolean; caption?: string }[] };
export const blogCategories = ['All', 'Craft Chronicles', 'Artisan Personal Journeys', 'Living Traditions', 'Weddings by Kalārika'];
export const blogs: Blog[] = [
  { slug: 'rituals-in-art', title: 'Rituals in Art', category: 'Living Traditions', image: 'blog-rituals', hero: 'ba-hero',
    dek: 'How Indian wedding rituals are told through craft, from embroidered symbols to painted stories.',
    excerpt: 'Where craftsmanship meets customs and community traditions. Exploring art forms that shape ceremonies and celebrations.',
    body: [
      { p: 'Every Indian wedding is a sequence of rituals, and almost every ritual has a craft attached to it. The turmeric of the Haldi, the patterns of the Mehendi, the sacred fire beneath the mandap: each moment has been shaped for centuries by the hands of artisans.' },
      { h: 'Symbols you can touch' },
      { p: 'Embroidery has always carried meaning. A peacock stands for love and beauty, a lotus for purity, a mango motif for fertility and abundance. When these symbols are stitched into a canopy or a bridal dupatta, they turn a blessing into something the couple can hold and keep.' },
      { quote: 'A wedding is a ritual first and a celebration second. Craft is how the ritual becomes something you can see and keep.' },
      { h: 'Painted stories' },
      { p: 'Folk painting traditions such as Warli, Madhubani and Pichwai began on the walls of homes, often painted by women for weddings and festivals. Today, the same stories of harvests, gods and marriage processions appear on backdrops, invitations and welcome boards.' },
      { imgs: true, caption: 'Left: guests celebrating at a Sangeet. Right: a weaver at the loom, where many wedding textiles begin.' },
      { h: 'Keeping the craft alive' },
      { p: 'When a wedding uses real handcraft, it does more than look beautiful. It gives artisans fair, steady work and keeps skills alive that might otherwise fade. At Kalārika, every couple meets the story of the craft behind their décor, so the meaning travels with the piece long after the celebration ends.' },
    ] },
  { slug: 'threads-that-tell-stories', short: 'Centuries-old crafts that carry stories in every motif.', title: 'Threads That Tell Stories', category: 'Craft Chronicles', image: 'blog-threads', excerpt: 'Centuries-old crafts that carry stories in every motif and material. Exploring their origins, symbolism, and evolving design language.' },
  { slug: 'crafting-cultural-memory', title: 'Crafting Cultural Memory', category: 'Craft Chronicles', image: 'blog-memory', excerpt: 'How traditional art forms preserve regional identity and heritage. A closer look at the techniques that define India’s living crafts.' },
  { slug: 'echoes-in-embroidery', short: 'From royal ateliers to modern installations.', title: 'Echoes in Embroidery', category: 'Craft Chronicles', image: 'blog-embroidery', excerpt: 'From royal ateliers to contemporary installations. Tracing the journey of intricate handcraft traditions.' },
  { slug: 'hands-of-heritage', title: 'Hands of Heritage', category: 'Artisan Personal Journeys', image: 'blog-hands', excerpt: 'Meet the artisans whose skill is shaped by generations of learning. Their craft is not just work it is legacy.' },
  { slug: 'stories-behind-skill', title: 'Stories Behind Skill', category: 'Artisan Personal Journeys', image: 'blog-skill', excerpt: 'A glimpse into the lives, struggles, and quiet dedication of master craftsmen. Celebrating resilience, pride, and passion.' },
  { slug: 'from-workshop-to-wedding', title: 'From Workshop to Wedding', category: 'Artisan Personal Journeys', image: 'blog-workshop', excerpt: 'How artisans transition from local practice to grand celebrations. A journey of growth, visibility, and recognition.' },
  { slug: 'traditions-that-breathe', short: 'Art forms that evolve while staying rooted in culture.', title: 'Traditions That Breathe', category: 'Living Traditions', image: 'blog-traditions', excerpt: 'Art forms that continue to evolve while staying rooted in culture. Discover how heritage remains relevant in modern spaces.' },
  { slug: 'preserving-living-legacies', title: 'Preserving Living Legacies', category: 'Living Traditions', image: 'blog-legacies', excerpt: 'The importance of sustaining traditional skills for future generations. A dialogue between preservation and innovation.' },
  { slug: 'crafted-celebrations', title: 'Crafted Celebrations', category: 'Weddings by Kalārika', image: 'blog-celebrations', excerpt: 'Weddings designed through storytelling and artisanal excellence. Where heritage becomes an immersive experience.' },
  { slug: 'artful-wedding-experiences', title: 'Artful Wedding Experiences', category: 'Weddings by Kalārika', image: 'blog-artful', excerpt: 'Handcrafted décor transforming venues into cultural narratives. Celebrations rooted in meaning and design.' },
  { slug: 'heritage-in-every-detail', title: 'Heritage in Every Detail', category: 'Weddings by Kalārika', image: 'blog-heritage', excerpt: 'From installations to rituals, every element is thoughtfully curated. A wedding that reflects tradition, artistry, and soul.' },
];

export type Job = { slug: string; title: string; meta: string; text: string; overview?: string; salary?: string; qualifications?: string[]; responsibilities?: string[]; skills?: string; coreSkills?: string };
export const jobs: Job[] = [
  { slug: 'junior-design-associate', title: 'Junior Design Associate', meta: 'Gujarat, India   •   Full-time   •   On-site',
    text: 'Support the design team in research, concept development, mood boards, and on-site execution. This role is ideal for someone eager to gain hands-on experience in wedding design, material exploration, and artisan collaboration.',
    overview: 'As a Junior Design Associate at Kalārika, you will be involved in the complete design journey—from research and concept development to on-site installation. This role is ideal for individuals eager to work hands-on with materials, collaborate with artisan communities, and contribute to meaningful wedding experiences.',
    salary: 'Salary : ₹3.2 – ₹4.5 LPA (based on experience, portfolio strength, and selection performance)',
    qualifications: ['Bachelor’s degree in Architecture, Interior Design, or related field', '0–2 years of relevant experience (internships accepted)', 'Strong interest in craft, culture, and spatial design', 'Willingness to work on-site during wedding events', 'Basic proficiency in design tools such as AutoCAD, SketchUp etc.', 'Ability to create clear visual presentations and mood boards', 'Strong organisational skills with attention to timelines and details'],
    responsibilities: ['Assist in concept development and mood board preparation', 'Coordinate with artisan partners during sampling and production', 'Support material sourcing and design detailing', 'Participate in on-site setup and installation', 'Document project processes and design outputs', 'Assist in preparing design presentations and client review materials', 'Support coordination with vendors and venue teams during execution'],
    skills: 'A strong understanding of design fundamentals combined with the ability to translate ideas into practical, executable outcomes. The role requires balancing creative thinking with coordination skills to ensure concepts are developed thoughtfully and implemented effectively.',
    coreSkills: 'Design Research • Spatial Planning • Material Awareness • Visual Presentation • Attention to Detail • Communication • Adaptability' },
  { slug: 'project-execution-coordinator', title: 'Project & Execution Coordinator', meta: 'Gujarat, India   •   Full-time   •   Hybrid',
    text: 'Coordinate between designers, artisan partners, vendors, and venues to ensure smooth project execution. This role focuses on timelines, logistics, and on-ground supervision during wedding setups.' },
  { slug: 'content-media-associate', title: 'Content & Media Associate', meta: 'Gujarat, India   •   Part-Time   •   Hybrid',
    text: 'Manage visual documentation, social media content, and storytelling around projects and artisan journeys. This role supports brand communication across digital platforms.' },
  { slug: 'craft-research-intern', title: 'Craft Research Intern', meta: 'Internship   •   Remote',
    text: 'Manage visual documentation, social media content, and storytelling around projects and artisan journeys. This role supports brand communication across digital platforms.' },
];

export const testimonials = [
  { quote: 'Kalārika transformed our ideas into a celebration that felt personal, elegant and rooted in tradition. Every detail was thoughtfully crafted.', who: 'Vidhi & Darshan, Udaipur' },
  { quote: 'The artisans’ work made our wedding unforgettable. Our guests still talk about the hand-painted Warli backdrop.', who: 'Samya & Arjun, Ahmedabad' },
  { quote: 'Clear pricing, constant updates and a team that genuinely cared. We always knew what was happening.', who: 'Megha & Kunal, Bengaluru' },
];

export const galleryImages = Array.from({ length: 12 }, (_, i) => `gallery-${i + 1}`);
