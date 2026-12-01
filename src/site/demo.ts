// The demo: a complete fictional LIMNER, run entirely in the browser by the
// engine's Demo Engine (`npm run dev:demo`, `npm run build:demo`). It makes
// no Supabase or Resend request and is never indexed. Everything here is
// invented: the business, its contact details (a reserved .example domain and
// an Ofcom drama-range number) and the requests. The projects are EXAMPLES of
// how LIMNER presents its work, illustrated with real stock photographs
// (Pexels, PHOTOS.md): they describe only what each photograph shows — no
// client, place, date, "before" state or outcome is claimed.
import type { DemoOptions } from '@profitstudio/service-business-engine/demo';
import { niche } from './niche';
import { PHOTOS, type PhotoId } from './photos.generated';

const base = typeof import.meta.env === 'object' && import.meta.env.BASE_URL ? import.meta.env.BASE_URL : '/';
/** A bundled photo at its largest processed width (the website itself picks the right size). */
const photo = (id: PhotoId, extra: { role?: 'before' | 'after' | 'detail'; pairKey?: number } = {}) => ({
  src: `${base}photos/${id}-${Math.max(...PHOTOS[id].widths)}.webp`,
  alt: PHOTOS[id].alt,
  width: PHOTOS[id].width,
  height: PHOTOS[id].height,
  role: 'detail' as const,
  ...extra,
});

export const demo: DemoOptions = {
  niche,
  storageKey: 'limner-demo',
  // The demo business's own words (the schema's defaults name no business or town).
  content: {
    'home.eyebrow': 'Painting & decorating · Bristol',
    'home.intro': 'Interiors, exteriors and joinery for homes and workplaces across Bristol — surfaces prepared properly, colour applied by hand, rooms left clean.',
    'about.intro': 'LIMNER paints homes and workplaces across Bristol, from Georgian townhouses to new-build flats and offices. We work in small teams, one project at a time.',
    'areas.intro': 'Most of our work is in Bristol and the villages around it. If your street is not listed, ask anyway — we will tell you straight away whether we can help.',
    'footer.note': 'Painting and decorating in Bristol.',
    'seo.description': 'LIMNER paints homes and workplaces across Bristol: interiors, exteriors, kitchen cabinets, decorative finishes and careful surface preparation.',
  },
  business: {
    name: 'LIMNER',
    locale: 'en-GB',
    timezone: 'Europe/London',
    currency: 'GBP',
    units: 'metric',
    countryCode: 'GB',
    email: 'studio@limner.example',
    phone: '0117 496 0418',
  },
  prices: {
    'interior-painting': { startingPriceMinor: 45000 },
    'exterior-painting': { startingPriceMinor: 120000 },
    'cabinet-painting': { startingPriceMinor: 85000 },
    'commercial-painting': { startingPriceMinor: null },
    'decorative-finishes': { startingPriceMinor: 60000 },
    'surface-preparation': { startingPriceMinor: 25000 },
  },
  areas: [
    { name: 'Clifton', postcodePrefixes: ['BS8'] },
    { name: 'Redland', postcodePrefixes: ['BS6'] },
    { name: 'Cotham', postcodePrefixes: ['BS6'] },
    { name: 'Montpelier', postcodePrefixes: ['BS6'] },
    { name: 'Bishopston', postcodePrefixes: ['BS7'] },
    { name: 'Southville', postcodePrefixes: ['BS3'] },
    { name: 'Harbourside', postcodePrefixes: ['BS1'] },
  ],
  projects: [
    {
      slug: 'sage-walls-white-panelling',
      title: 'Sage walls over white panelling',
      summary: 'Example specification: sage in a flat matt above chalk-white panelling, with linen on the coffered ceiling.',
      story:
        'An example of how a finished room is presented here, illustrated with stock photographs of one house (credited in the starter). The specification describes what the photographs show.\n\nWalls: a sage green in a flat matt. Wall panelling and door casings: chalk white in eggshell and satin, hard-wearing where hands and chairs touch. Ceiling and cornice: a warm linen white in a flat matt.',
      services: ['interior-painting'],
      featured: true,
      images: [photo('room-dining'), photo('room-front')],
    },
    {
      slug: 'green-kitchen-cabinets',
      title: 'Kitchen cabinets in green',
      summary: 'Example specification: raised-panel doors in a deep green eggshell, brass handles refitted.',
      story:
        'An example illustrated with a stock photograph. Painted cabinets last when the preparation is right: doors and drawer fronts cleaned and degreased, keyed, primed with a bonding primer, then two coats of a hard-wearing eggshell.\n\nThe photograph shows green raised-panel doors with brass handles under a wooden worktop.',
      services: ['cabinet-painting'],
      featured: true,
      images: [photo('kitchen-cabinets')],
    },
    {
      slug: 'limewash-arch',
      title: 'A limewashed arch',
      summary: 'Example of a decorative finish: warm, cloudy limewash on curved plaster.',
      story:
        'An example illustrated with a stock photograph. Limewash is brushed on in loose, crossing strokes over several coats; it breathes on lime plaster and gives a wall the soft, uneven depth the photograph shows.',
      services: ['decorative-finishes'],
      featured: true,
      images: [photo('limewash-arch')],
    },
    {
      slug: 'townhouse-front',
      title: 'A townhouse front',
      summary: 'Example of an exterior: a dark green front door in a white stone surround on pink render.',
      story:
        'An example illustrated with a stock photograph. Exterior work starts with the condition of the surfaces: render cleaned and repaired, joinery scraped back, filled and primed, then paints made for the weather.\n\nThe photograph shows a pink-rendered front with white sash windows and a dark green panelled door.',
      services: ['exterior-painting', 'surface-preparation'],
      images: [photo('townhouse-front')],
    },
    {
      slug: 'green-dining-room',
      title: 'A dining room in mid green',
      summary: 'Example specification: mid-green walls with white trim, in a room full of daylight.',
      story:
        'An example illustrated with a stock photograph. A strong wall colour holds a plain room together; the white trim and ceiling keep it light.',
      services: ['interior-painting'],
      images: [photo('dining-green')],
    },
    {
      slug: 'cafe-in-deep-green',
      title: 'A café in deep green',
      summary: 'Example of a commercial interior: deep green walls, painted outside opening hours.',
      story:
        'An example illustrated with a stock photograph. Commercial work is planned around the business: rooms done in sections, out of hours, with fast-drying, low-odour paints and the floor protected throughout.',
      services: ['commercial-painting'],
      images: [photo('cafe-green')],
    },
  ],
  leads: [
    { name: 'Ada Fenwick', service: 'interior-painting', ageHours: 3, status: 'new', area: 'Redland', seen: false, note: 'Three bedrooms and the landing.' },
    { name: 'Tomasz Brightwell', service: 'exterior-painting', ageHours: 30, status: 'contacted', area: 'Bishopston' },
    { name: 'Priya Okafor', service: 'cabinet-painting', ageHours: 72, status: 'quote_sent', estimatedValueMinor: 240000, area: 'Southville' },
    { name: 'Harbour Lane Studio', service: 'commercial-painting', ageHours: 160, status: 'won', estimatedValueMinor: 410000, area: 'Harbourside' },
  ],
  owner: { email: 'owner@limner.example', password: 'limner-demo' },
};

export default demo;
