// The 12-question design questionnaire, in 4 steps, and the logic that turns answers into a design direction.

export type Option = { value: string; label: string; hint?: string; image?: string; swatch?: string[] };
export type Question = { id: string; title: string; short: string; hint?: string; multi?: boolean; kind?: 'cards' | 'pills' | 'list' | 'swatch' | 'rows'; options: Option[] };
export type Step = { title: string; short: string; intro: string; questions: Question[] };

const recommend = (hint: string): Option => ({ value: 'studio', label: 'Let the studio recommend', hint });

export const steps: Step[] = [
  { title: 'Your Aesthetic', short: 'Your aesthetic', intro: 'Start with the feeling you want. There are no wrong answers.', questions: [
    { id: 'feel', short: 'Feel', title: 'How do you want your wedding to feel?', hint: 'Choose one', kind: 'cards', options: [
      { value: 'royal', label: 'Grand and royal', hint: 'Opulent, regal and dramatic', image: 'q-royal' },
      { value: 'intimate', label: 'Warm and intimate', hint: 'Close, personal and cosy', image: 'q-intimate' },
      { value: 'modern', label: 'Modern and elegant', hint: 'Clean lines, refined details', image: 'q-modern' },
      { value: 'festive', label: 'Bright and festive', hint: 'Colourful and joyful', image: 'q-festive' },
      { value: 'traditional', label: 'Traditional and rooted', hint: 'Rituals and heritage first', image: 'q-traditional' },
      { value: 'artistic', label: 'Creative and artistic', hint: 'Unexpected and expressive', image: 'q-artistic' },
    ] },
    { id: 'detail', short: 'Décor detail', title: 'How detailed do you want the décor to be?', hint: 'Choose one', kind: 'list', options: [
      { value: 'rich', label: 'Very detailed and rich', hint: 'Layered textures and ornament everywhere' },
      { value: 'balanced', label: 'Balanced and elegant', hint: 'Detail in focal points, calm elsewhere' },
      { value: 'simple', label: 'Simple with subtle details', hint: 'Minimal, with a few crafted touches' },
    ] },
  ] },
  { title: 'Art & Craft Preferences', short: 'Art & craft', intro: 'Pick what you are drawn to. Not sure? Choose “Let the studio recommend” and we will suggest options that suit your theme.', questions: [
    { id: 'artLevel', short: 'Art forms in décor', title: 'How much do you want Indian art forms in your décor?', kind: 'list', options: [
      { value: 'accents', label: 'Small accents only', hint: 'A few touches in key details' },
      { value: 'key', label: 'Visible in key areas', hint: 'Stage, entrance and focal points' },
      { value: 'lead', label: 'The main highlight', hint: 'Art forms lead the whole look' },
    ] },
    { id: 'artForms', short: 'Art forms', title: 'Which art forms do you like most?', hint: 'Select all that apply', multi: true, kind: 'cards', options: [
      { value: 'zardosi', label: 'Zardosi embroidery', hint: 'Metal-thread embroidery on rich fabric', image: 'art-zardosi' },
      { value: 'meenakari', label: 'White metal / Meenakari', hint: 'Enamelled metalwork in bright colours', image: 'art-meenakari' },
      { value: 'warli', label: 'Warli painting', hint: 'White line art on earthy backgrounds', image: 'art-warli' },
      { value: 'rogan', label: 'Rogan painting', hint: 'Fine painted patterns from Kutch', image: 'art-rogan' },
      recommend('We suggest art forms for your theme'),
    ] },
    { id: 'materials', short: 'Materials', title: 'Which materials do you prefer?', hint: 'Select all that apply', multi: true, kind: 'cards', options: [
      { value: 'fabric', label: 'Rich fabrics', hint: 'Silk, velvet and embroidery', image: 'm-fabric' },
      { value: 'metal', label: 'Metallic finishes', hint: 'Gold, brass and white-metal accents', image: 'm-metal' },
      { value: 'painted', label: 'Hand-painted elements', hint: 'Painted panels, props and signage', image: 'm-painted' },
      { value: 'natural', label: 'Natural textures', hint: 'Wood, cane, jute and fresh florals', image: 'm-natural' },
      { value: 'mix', label: 'A mix of everything', hint: 'A layered blend of all four', image: 'm-mix' },
      recommend('We pick materials for your theme'),
    ] },
  ] },
  { title: 'Colour & Setting', short: 'Colour & setting', intro: 'Tell us about the palette, the place and the size of your celebration.', questions: [
    { id: 'palette', short: 'Colour palette', title: 'Which colour palette do you prefer?', hint: 'Choose one', kind: 'swatch', options: [
      { value: 'ivory', label: 'Ivory and gold', hint: 'Soft, timeless, luminous', swatch: ['#f0e9dd', '#fbe9d3', '#b49157'] },
      { value: 'jewel', label: 'Deep reds and jewel tones', hint: 'Rich and celebratory', swatch: ['#6b0204', '#0c174a', '#27301e'] },
      { value: 'pastel', label: 'Soft pastels', hint: 'Light and romantic', swatch: ['#fbe9d3', '#e1cccd', '#ced1db'] },
      { value: 'earthy', label: 'Earthy neutrals', hint: 'Warm and grounded', swatch: ['#e1d3bc', '#93978e', '#907446'] },
      { value: 'black', label: 'Black with metallic accents', hint: 'Bold and dramatic', swatch: ['#150001', '#b49157', '#02050f'] },
      { ...recommend('We suggest a palette for your theme'), swatch: [] },
    ] },
    { id: 'venue', short: 'Venue', title: 'What type of venue are you planning?', hint: 'Choose one', kind: 'cards', options: [
      { value: 'palace', label: 'Palace or heritage property', hint: 'Historic halls and courtyards', image: 'v-palace' },
      { value: 'ballroom', label: 'Luxury hotel ballroom', hint: 'Indoor, polished, large', image: 'v-ballroom' },
      { value: 'garden', label: 'Outdoor garden', hint: 'Lawns and open air', image: 'v-garden' },
      { value: 'beach', label: 'Beach', hint: 'Sand, sea and sunset', image: 'v-beach' },
      { value: 'destination', label: 'Destination venue', hint: 'Travel for the celebration', image: 'v-destination' },
      { value: 'estate', label: 'Private estate', hint: 'A home or farmhouse', image: 'v-estate' },
    ] },
    { id: 'guests', short: 'Guests', title: 'Expected number of guests', hint: 'Choose one', kind: 'pills', options: ['Under 150', '150–300', '300–600', '600–800', '800–1000', '1000+'].map((v) => ({ value: v, label: v })) },
  ] },
  { title: 'Experience', short: 'Experience', intro: 'A few last questions about what matters most to you.', questions: [
    { id: 'remember', short: 'Most memorable', title: 'What do you want guests to remember most?', hint: 'Choose one', kind: 'list', options: [
      { value: 'grandeur', label: 'The grandeur' }, { value: 'culture', label: 'The cultural elements' }, { value: 'aesthetic', label: 'The overall aesthetic' },
      { value: 'emotion', label: 'The emotional moments' }, { value: 'installations', label: 'The unique installations' },
    ] },
    { id: 'installation', short: 'Statement installation', title: 'Would you like a handcrafted statement installation?', hint: 'Choose one', kind: 'list', options: [
      { value: 'large', label: 'Yes, a large statement piece', hint: 'A centrepiece guests will talk about' },
      { value: 'subtle', label: 'Yes, something subtle', hint: 'A crafted touch in one key space' },
      { value: 'none', label: 'Not necessary', hint: 'Focus on the overall décor' },
    ] },
    { id: 'looking', short: 'Looking for', title: 'What are you looking for?', hint: 'Choose one', kind: 'rows', options: [
      { value: 'full', label: 'Full wedding design and complete execution' },
      { value: 'concept', label: 'A personalised design concept before deciding' },
      { value: 'exploring', label: 'I’m exploring ideas for now' },
    ] },
    { id: 'budget', short: 'Budget approach', title: 'How would you describe your wedding décor budget?', hint: 'Choose one. This only helps us suggest suitable options.', kind: 'rows', options: [
      { value: 'premium', label: 'I’m comfortable investing in premium, customised design' },
      { value: 'balanced', label: 'I prefer a balanced approach' },
      { value: 'options', label: 'I’d like to understand options first' },
    ] },
  ] },
];

export const allQuestions = steps.flatMap((s) => s.questions);
export type Answers = Record<string, string | string[]>;

export function labelFor(qid: string, value: string | string[] | undefined) {
  const q = allQuestions.find((x) => x.id === qid);
  if (!q || value === undefined || (Array.isArray(value) && !value.length)) return 'Not answered';
  const vals = Array.isArray(value) ? value : [value];
  return vals.map((v) => q.options.find((o) => o.value === v)?.label ?? v).join(', ');
}

export type Direction = {
  name: string; summary: string; visual: string; primary: { title: string; text: string }; supporting: { title: string; text: string };
  installation: string; palette: string[]; packageSlug: string; image: string;
};

const directions: Record<string, Direction> = {
  regal: { name: 'Regal Meenakari Radiance', image: 'result-regal', packageSlug: 'complete-wedding', palette: ['#6b0204', '#842c2e', '#f6c892', '#b49157'],
    summary: 'A grand, craft-led celebration defined by rich jewel tones, intricate Zardosi detailing, and statement white metal accents. Designed to create visual depth, cultural richness, and a lasting impression.',
    visual: 'Your wedding aesthetic leans toward layered textures, detailed craftsmanship, and bold cultural accents. The colour palette and material selections support a regal atmosphere while maintaining refined balance.',
    primary: { title: 'Zardosi Embroidery Installations', text: 'Design direction featuring Zardosi detailing, white metal accents, and Warli-inspired installations' },
    supporting: { title: 'White Metal & Meenakari Accents', text: 'Decorative stage elements, table installations, and entrance features.' },
    installation: 'A Meenakari-inspired metal arch at the entrance, lit to glow at dusk, framing every guest’s arrival.' },
  folk: { name: 'Earthbound Folk Warmth', image: 'result-folk', packageSlug: 'artisan-experience', palette: ['#e1d3bc', '#b49157', '#fdf4e9', '#4b5243'],
    summary: 'A warm, intimate celebration told through hand-painted Warli stories, natural textures and soft earthy tones.',
    visual: 'Your choices point to a personal, story-led wedding where hand-painted art and natural materials create warmth rather than spectacle.',
    primary: { title: 'Warli Story Walls', text: 'Hand-painted panels that tell the couple’s story in Warli’s white line art.' },
    supporting: { title: 'Natural Craft Textures', text: 'Cane, jute and wood accents with fresh florals in seating and entry spaces.' },
    installation: 'A painted Warli backdrop behind the mandap, made live by an artisan during the Mehendi.' },
  modern: { name: 'Contemporary Craft Elegance', image: 'result-modern', packageSlug: 'function-wise', palette: ['#fdf4e9', '#ced1db', '#c3a779', '#02050f'],
    summary: 'Clean lines and calm spaces with a few precise handcrafted details that feel modern and timeless.',
    visual: 'You prefer clarity over ornament. Craft appears in focused moments, such as a stage panel or table details, against a calm palette.',
    primary: { title: 'Modular Metal Craft', text: 'Light, geometric white-metal structures that frame the stage and entry.' },
    supporting: { title: 'Rogan Painted Details', text: 'Fine Rogan patterns on signage, invitations and table cards.' },
    installation: 'A suspended modular metal canopy over the stage, with Rogan-painted panels at eye level.' },
  festive: { name: 'Jubilant Colour Festival', image: 'result-festive', packageSlug: 'function-wise', palette: ['#f6c892', '#842c2e', '#e1cccd', '#b49157'],
    summary: 'A joyful, colourful celebration full of movement, florals and playful craft details for every function.',
    visual: 'Your answers suggest energy and colour. Each function can have its own look, connected by florals and festive craft accents.',
    primary: { title: 'Festive Floral Installations', text: 'Layered marigold and rose installations for stages and photo spots.' },
    supporting: { title: 'Painted Props & Signage', text: 'Hand-painted props, name boards and photo booths for the Sangeet.' },
    installation: 'A floral-and-fabric tunnel for the Haldi entry, in sunshine yellows and soft pinks.' },
};

export function computeDirection(a: Answers): Direction {
  const feel = a.feel as string | undefined;
  const palette = a.palette as string | undefined;
  const arts = (a.artForms as string[] | undefined) ?? [];
  if (feel === 'festive') return directions.festive;
  if (feel === 'modern' || palette === 'black' || a.detail === 'simple') return directions.modern;
  if (feel === 'intimate' || arts.includes('warli') || palette === 'earthy') return directions.folk;
  return directions.regal;
}

export const resultImages = ['result-1', 'result-2', 'result-3', 'result-4'];
