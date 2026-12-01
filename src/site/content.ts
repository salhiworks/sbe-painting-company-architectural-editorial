// The words, photos and choices the owner edits in the dashboard
// (/admin/ → Website). Every field has a default, so the website is complete
// before anything is edited — and every default is true of any painting
// company: no business name, no town, no claim (the demo's LIMNER-and-Bristol
// words are in demo.ts). Bounded on purpose: the owner changes content,
// never the layout. Field ids are permanent — rename a label, never an id.
// See CUSTOMIZE.md for what each section controls.
import { defineSiteContent } from '@profitstudio/service-business-engine';
import { ACCENTS, DEFAULT_ACCENT, PAINTS } from './palette';

export const siteContent = defineSiteContent({
  sections: [
    {
      id: 'brand',
      label: 'Brand',
      description: 'Your logo and the accent colour of buttons and links. The business name, phone and email are in Settings.',
      fields: [
        { id: 'brand.logo', type: 'image', label: 'Logo', default: null, aspect: 'wide, transparent background', help: 'Optional. A wide PNG or WebP on a transparent background, at least 400 px wide. Without one, the business name is set as the wordmark.' },
        { id: 'brand.accent', type: 'color', label: 'Accent colour', default: DEFAULT_ACCENT, options: [...ACCENTS], help: 'Buttons and links. Every choice keeps text readable.' },
        { id: 'brand.descriptor', type: 'text', label: 'What you do, in a few words', default: 'Painting & decorating', maxLength: 40, required: true, help: 'Shown beside your name in the header and at the top of the home page.' },
      ],
    },
    {
      id: 'home',
      label: 'Home page — top',
      fields: [
        { id: 'home.eyebrow', type: 'text', label: 'Line above the headline', default: 'Painting & decorating', maxLength: 60, help: 'For example your trade and your town.' },
        { id: 'home.headline', type: 'text', label: 'Headline', default: 'Colour, set down *precisely.*', maxLength: 70, required: true, help: 'Put a word or two between *asterisks* to set them in the italic accent.' },
        { id: 'home.intro', type: 'longText', label: 'Introduction', default: 'Interiors, exteriors and joinery for homes and workplaces — surfaces prepared properly, colour applied by hand, rooms left clean.', maxLength: 300 },
        { id: 'home.heroImage', type: 'image', label: 'Main photo', default: null, aspect: '16:9', help: 'Landscape, at least 2000 px wide: a finished room of your own. Without one, the bundled demonstration photograph is shown.' },
        { id: 'home.primaryCta', type: 'text', label: 'Main button', default: 'Request a quote', maxLength: 30, required: true, help: 'Opens the request form.' },
        { id: 'home.secondaryLabel', type: 'text', label: 'Second link', default: 'See the work', maxLength: 30 },
        { id: 'home.secondaryLink', type: 'link', label: 'Second link goes to', default: '/projects/', allow: ['path', 'anchor'] },
      ],
    },
    {
      id: 'schedule',
      label: 'Finish schedule (on the main photo)',
      description: 'The specification card over the main photo: which colour and finish went where. Numbered markers point into the bundled photograph only — with your own photo the card shows without markers.',
      fields: [
        { id: 'schedule.show', type: 'toggle', label: 'Show the finish schedule', default: true },
        { id: 'schedule.title', type: 'text', label: 'Title', default: 'Finish schedule', maxLength: 40 },
        {
          id: 'schedule.rows',
          type: 'list',
          label: 'Rows',
          itemLabel: 'Row',
          maxItems: 4,
          fields: [
            { id: 'surface', type: 'text', label: 'Surface', default: 'Walls', maxLength: 32, required: true },
            { id: 'colour', type: 'color', label: 'Colour', default: '#f5f2eb', options: [...PAINTS] },
            { id: 'finish', type: 'text', label: 'Finish', default: 'Flat matt', maxLength: 24 },
          ],
          default: [
            { surface: 'Walls', colour: '#777c68', finish: 'Flat matt' },
            { surface: 'Wall panelling', colour: '#f5f2eb', finish: 'Eggshell' },
            { surface: 'Ceiling & cornice', colour: '#d4c7b4', finish: 'Flat matt' },
            { surface: 'Door casings', colour: '#f5f2eb', finish: 'Satin' },
          ],
        },
      ],
    },
    {
      id: 'homeSections',
      label: 'Home page — sections',
      fields: [
        { id: 'home.approachTitle', type: 'text', label: 'Approach: title', default: 'Preparation is most of the job.', maxLength: 80 },
        { id: 'home.approachBody', type: 'longText', label: 'Approach: text', default: 'A finish that lasts is decided before the first coat: filling, sanding, priming, masking, protecting floors and furniture. We take the time that needs, paint with care, and explain plainly what each room needs before any work is agreed.', maxLength: 700 },
        { id: 'home.servicesIntro', type: 'longText', label: 'Services: introduction', default: 'Six kinds of work, from a single bedroom to a shopfront.', maxLength: 300 },
        { id: 'home.workTitle', type: 'text', label: 'Projects: title', default: 'Selected work', maxLength: 60 },
        { id: 'home.workIntro', type: 'longText', label: 'Projects: introduction', default: 'Rooms, kitchens, façades and finishes.', maxLength: 300 },
        { id: 'process.title', type: 'text', label: 'How a quote works: title', default: 'How a quote works', maxLength: 60 },
        {
          id: 'process.steps',
          type: 'list',
          label: 'How a quote works: steps',
          itemLabel: 'Step',
          maxItems: 5,
          fields: [
            { id: 'title', type: 'text', label: 'Step', default: '', maxLength: 60, required: true },
            { id: 'body', type: 'longText', label: 'Explanation', default: '', maxLength: 300 },
          ],
          default: [
            { title: 'You tell us about the work', body: 'The request form takes a few minutes: what needs painting, roughly how much, and how to reach you. It commits you to nothing.' },
            { title: 'We look at the surfaces', body: 'We reply to arrange a visit, or ask for a few photos by email, to see the condition and measure up.' },
            { title: 'You receive a written quotation', body: 'The scope, the preparation each surface needs, the finishes and the price — to read in your own time.' },
            { title: 'You decide', body: 'Work is booked only when you accept the quotation. Until then nothing is agreed and nothing is owed.' },
          ],
        },
        { id: 'home.closingTitle', type: 'text', label: 'Closing: title', default: 'Tell us about the rooms.', maxLength: 60 },
        { id: 'home.closingBody', type: 'longText', label: 'Closing: text', default: 'A request is not a booking. It starts the conversation, and you decide once you have the quotation.', maxLength: 300 },
      ],
    },
    {
      id: 'about',
      label: 'About page',
      fields: [
        { id: 'about.title', type: 'text', label: 'Title', default: 'A small studio for careful painting.', maxLength: 80, required: true },
        { id: 'about.intro', type: 'longText', label: 'Introduction', default: 'We paint homes and workplaces, from period townhouses to new-build flats and offices. We work in small teams, one project at a time.', maxLength: 400 },
        { id: 'about.body', type: 'longText', label: 'Text', default: 'Good decorating is mostly patience. We spend the first days of a job on the surfaces you will never see — filling, sanding, sealing — so the colour sits evenly and lasts.\n\nWe can help you choose that colour too: sample cards, test patches on your own walls, and an honest view of how north light or a dark hallway will change a shade.', maxLength: 2000 },
        { id: 'about.image', type: 'image', label: 'Photo', default: null, aspect: '4:3', help: 'Without one, the bundled demonstration photograph is shown.' },
        {
          id: 'about.principles',
          type: 'list',
          label: 'How we work',
          itemLabel: 'Principle',
          maxItems: 4,
          fields: [
            { id: 'title', type: 'text', label: 'Title', default: '', maxLength: 50, required: true },
            { id: 'body', type: 'longText', label: 'Text', default: '', maxLength: 300 },
          ],
          default: [
            { title: 'Surfaces first', body: 'Preparation is planned room by room and written into the quotation, so you can see what you are paying for.' },
            { title: 'Colour, considered', body: 'Samples in your own light before anything is decided, and finishes chosen for how a room is used.' },
            { title: 'Rooms left clean', body: 'Floors and furniture covered, dust kept down, and every room tidied at the end of each day.' },
          ],
        },
      ],
    },
    {
      id: 'areas',
      label: 'Service areas page',
      description: 'The list of areas itself is in Settings → Service areas.',
      fields: [
        { id: 'areas.title', type: 'text', label: 'Title', default: 'Where we work', maxLength: 60, required: true },
        { id: 'areas.intro', type: 'longText', label: 'Introduction', default: 'If your street is not listed, ask anyway — we will tell you straight away whether we can help.', maxLength: 400 },
        { id: 'areas.image', type: 'image', label: 'Photo', default: null, aspect: '16:9', help: 'Without one, the bundled demonstration photograph is shown.' },
      ],
    },
    {
      id: 'contact',
      label: 'Contact page',
      description: 'Your phone number, email and address are in Settings → Business details.',
      fields: [
        { id: 'contact.intro', type: 'longText', label: 'Introduction', default: 'The quickest way to a quotation is the request form. For anything else, call or email.', maxLength: 300 },
        { id: 'contact.hours', type: 'text', label: 'When you answer', default: '', maxLength: 80, help: 'Optional, e.g. “Monday to Friday, 8 am to 5 pm”. Leave empty to hide it.' },
      ],
    },
    {
      id: 'faq',
      label: 'Questions and answers',
      fields: [
        { id: 'faq.title', type: 'text', label: 'Title', default: 'Questions', maxLength: 60 },
        {
          id: 'faq.items',
          type: 'list',
          label: 'Questions',
          itemLabel: 'Question',
          maxItems: 8,
          fields: [
            { id: 'question', type: 'text', label: 'Question', default: '', maxLength: 120, required: true },
            { id: 'answer', type: 'longText', label: 'Answer', default: '', maxLength: 600 },
          ],
          default: [
            { question: 'Is sending a request the same as booking?', answer: 'No. The form asks for a quotation. Nothing is booked until you have read the written quotation and accepted it.' },
            { question: 'What happens after I send the form?', answer: 'We read every request ourselves and reply the way you asked — to arrange a visit, or to ask for a few photos first.' },
            { question: 'Can you help us choose colours?', answer: 'Yes. We can bring sample cards and paint test patches on your walls, so you see each colour in your own light before deciding.' },
            { question: 'Do we need to move out while you work?', answer: 'Rarely. We work room by room, protect floors and furniture, and keep a room usable where we can.' },
            { question: 'Do you work on older houses?', answer: 'Often. Lime plaster, old gloss and sash windows need the right preparation and, where it matters, breathable paints. We explain what we recommend and why.' },
          ],
        },
      ],
    },
    {
      id: 'privacy',
      label: 'Privacy page',
      description: 'Check this text against how you actually handle requests before you publish.',
      fields: [
        {
          id: 'privacy.body',
          type: 'longText',
          label: 'Text',
          maxLength: 5000,
          default:
            'When you send a request through this website, we receive what you enter: your name, your email address and/or phone number, the area (and postcode, if you give it), your answers about the work and any description. We use them only to reply to you and to prepare a quotation.\n\nYour request is stored in this website’s own database, which only the owners of the business can open after signing in. It is never sold or used for advertising.\n\nThis website does not use advertising or tracking cookies, and the request form does not save what you type in your browser.\n\nWe keep requests for as long as we need them to reply, to quote and to keep basic business records, then delete them. To see, correct or delete what we hold about you, contact us using the details on the Contact page.',
        },
      ],
    },
    {
      id: 'footer',
      label: 'Footer',
      fields: [
        { id: 'footer.note', type: 'text', label: 'Short line', default: 'Painting and decorating.', maxLength: 80 },
        { id: 'footer.legal', type: 'text', label: 'Legal line', default: '', maxLength: 160, help: 'Optional, e.g. your company name and registration number. Leave empty to hide it.' },
        { id: 'footer.instagram', type: 'link', label: 'Instagram address', default: '', allow: ['https'], help: 'Optional: https://www.instagram.com/…' },
        { id: 'footer.ownerLink', type: 'toggle', label: 'Show “Owner sign-in” in the footer', default: true },
      ],
    },
    {
      id: 'seo',
      label: 'Search engines',
      fields: [
        { id: 'seo.description', type: 'longText', label: 'Home page description', default: 'Painting and decorating for homes and workplaces: interiors, exteriors, kitchen cabinets, decorative finishes and careful surface preparation.', maxLength: 300, help: 'What search results show under your name: one or two plain sentences.' },
      ],
    },
  ],
});

export default siteContent;
