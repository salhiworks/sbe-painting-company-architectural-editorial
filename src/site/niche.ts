// LIMNER's services and the questions the request form asks for each.
// `service-business-engine setup` installs them in a new Supabase project;
// after that the owner changes them in the dashboard (Services, Request form)
// and this file is only used for the development preview and the demo.
// Option ids and question keys are permanent: change a label freely, never
// reuse an id for a different meaning.
import { defineServiceNiche } from '@profitstudio/service-business-engine';

const options = (...pairs: Array<[string, string]>) => pairs.map(([id, label]) => ({ id, label }));

export const niche = defineServiceNiche({
  id: 'painting',
  label: 'Painting Company',
  contact: { mode: 'email_or_phone', preferred: ['email', 'phone', 'text'] },
  location: { area: 'required', postcode: 'optional', address: 'hidden' },
  description: 'optional',
  questions: {
    property_type: {
      kind: 'select',
      label: 'What kind of property?',
      required: true,
      options: options(['terraced', 'Terraced house'], ['semi', 'Semi-detached house'], ['detached', 'Detached house'], ['flat', 'Flat or apartment'], ['other', 'Something else']),
    },
    rooms: {
      kind: 'select',
      label: 'How many rooms?',
      required: true,
      options: options(['1-2', 'One or two'], ['3-5', 'Three to five'], ['6-plus', 'Six or more'], ['whole-home', 'The whole home']),
    },
    surfaces: {
      kind: 'multiSelect',
      label: 'What needs painting?',
      required: true,
      options: options(['walls', 'Walls'], ['ceilings', 'Ceilings'], ['woodwork', 'Skirting, architraves and woodwork'], ['doors', 'Doors'], ['windows', 'Windows, inside'], ['stairs', 'Stairs and banisters']),
    },
    condition: {
      kind: 'select',
      label: 'What state are the surfaces in?',
      options: options(['sound', 'Sound — just tired'], ['filling', 'Some cracks or holes to fill'], ['damaged', 'Peeling, flaking or damp-marked']),
    },
    colour_help: { kind: 'yesNo', label: 'Would you like help choosing colours?' },
    work_timing: {
      kind: 'select',
      label: 'When would suit you?',
      help: 'A preference to plan around — not a booking.',
      options: options(['soon', 'In the next month'], ['later', 'In one to three months'], ['flexible', 'I’m flexible']),
    },
    access: {
      kind: 'multiSelect',
      label: 'Anything we should know about access?',
      options: options(['stairs-only', 'Stairs only, no lift'], ['parking', 'Limited parking'], ['high', 'High ceilings or a stairwell'], ['pets', 'Pets at home']),
    },
    storeys: { kind: 'number', label: 'How many storeys?', unit: 'count', integer: true, min: 1, max: 6 },
    exterior_surface: {
      kind: 'select',
      label: 'What are the walls?',
      options: options(['render', 'Render'], ['brick-stone', 'Brick or stone'], ['cladding', 'Timber cladding'], ['joinery-only', 'Only windows and doors need painting']),
    },
    exterior_items: {
      kind: 'multiSelect',
      label: 'What needs painting outside?',
      required: true,
      options: options(['walls', 'Walls'], ['windows', 'Windows and sills'], ['doors', 'Doors'], ['fascias', 'Fascias and soffits'], ['metalwork', 'Railings, gates and metalwork']),
    },
    cabinet_doors: {
      kind: 'number',
      label: 'Roughly how many doors and drawer fronts?',
      help: 'A rough count is fine.',
      unit: 'count',
      integer: true,
      min: 1,
      max: 300,
    },
    current_finish: {
      kind: 'select',
      label: 'What are they now?',
      options: options(['painted', 'Painted'], ['wood', 'Varnished or stained wood'], ['laminate', 'Laminate or vinyl wrap']),
    },
    colour_change: { kind: 'yesNo', label: 'Are you changing the colour?' },
    premises_type: {
      kind: 'select',
      label: 'What kind of premises?',
      required: true,
      options: options(['office', 'Office or studio'], ['retail', 'Shop or showroom'], ['hospitality', 'Restaurant, café or bar'], ['other', 'Something else']),
    },
    company_name: { kind: 'text', label: 'Company name', maxLength: 120 },
    out_of_hours: { kind: 'yesNo', label: 'Does the work need to happen outside opening hours?' },
    area: {
      kind: 'number',
      label: 'Roughly how large is the area?',
      help: 'A rough figure is fine — we measure on the visit.',
      unit: 'area',
      min: 1,
      max: 100000,
    },
    finish_type: {
      kind: 'select',
      label: 'Which finish interests you?',
      required: true,
      options: options(['limewash', 'Limewash'], ['plaster', 'Polished plaster'], ['colour-drenching', 'Colour-drenching a room'], ['detail', 'Hand-painted detail or lining'], ['unsure', 'Not sure yet']),
    },
    inspiration: {
      kind: 'longText',
      label: 'Describe the look you have in mind',
      help: 'A room you liked, a colour, a texture. We can look at pictures by email later.',
      maxLength: 1000,
    },
    prep_issues: {
      kind: 'multiSelect',
      label: 'What needs preparing?',
      required: true,
      options: options(['cracks', 'Cracks or holes'], ['water-marks', 'Water marks or stains'], ['wallpaper', 'Wallpaper to remove'], ['flaking', 'Flaking or peeling paint'], ['bare-plaster', 'New or bare plaster']),
    },
  },
  services: [
    {
      slug: 'interior-painting',
      name: 'Interior painting',
      summary: 'Walls, ceilings, woodwork and stairs — prepared properly and finished by hand.',
      description:
        'Rooms painted with the same care whether it is one bedroom or the whole house. Floors and furniture are protected, every surface is prepared before the first coat, and woodwork is finished with brushes rather than rushed.\n\n- Filling, sanding and priming\n- Walls, ceilings and cornices\n- Skirting, architraves, doors and stairs\n- Colour advice and test patches on request',
      priceNote: 'Quoted after a visit',
      questions: ['property_type', 'rooms', 'surfaces', 'condition', 'colour_help', 'work_timing', 'access'],
    },
    {
      slug: 'exterior-painting',
      name: 'Exterior painting',
      summary: 'Render, masonry, sash windows and doors, protected against the weather.',
      description:
        'The outside of a house takes the weather, so most of the work is preparation: cleaning, scraping back loose paint, repairing and priming bare timber, then breathable or microporous coatings chosen for each surface.\n\n- Render and masonry\n- Sash and casement windows\n- Front doors, fascias and soffits\n- Railings and gates',
      priceNote: 'Quoted after a visit',
      questions: ['property_type', 'storeys', 'exterior_surface', 'exterior_items', 'condition', 'work_timing'],
    },
    {
      slug: 'cabinet-painting',
      name: 'Cabinet painting',
      summary: 'Kitchens and built-in joinery given a durable, smooth new colour.',
      description:
        'A repainted kitchen looks new for a fraction of the cost of replacing it. Doors and drawer fronts are cleaned, keyed and primed for the surface they are, then finished in a hard-wearing paint.\n\n- Shaker and in-frame kitchens\n- Built-in wardrobes and shelving\n- New handles fitted on request',
      priceNote: 'Quoted after a visit',
      questions: ['cabinet_doors', 'current_finish', 'colour_change', 'work_timing'],
    },
    {
      slug: 'commercial-painting',
      name: 'Commercial painting',
      summary: 'Offices, shops and studios, planned around the hours you trade.',
      description:
        'Workplaces painted with as little disruption as possible: work phased room by room, outside opening hours where needed, and a clear plan agreed before we start.\n\n- Offices and studios\n- Shops and showrooms\n- Restaurants and cafés',
      priceNote: 'Quoted per project',
      questions: ['premises_type', 'company_name', 'area', 'out_of_hours'],
    },
    {
      slug: 'decorative-finishes',
      name: 'Decorative finishes',
      summary: 'Limewash, polished plaster and colour-drenched rooms.',
      description:
        'Finishes with depth and movement: mineral limewash, polished plaster, and rooms drenched in a single colour from skirting to ceiling. Sample boards come first, so you see the finish in your own light.\n\n- Limewash and mineral paints\n- Polished plaster\n- Colour-drenching\n- Lining and hand-painted detail',
      priceNote: 'Quoted after samples',
      questions: ['finish_type', 'area', 'inspiration'],
    },
    {
      slug: 'surface-preparation',
      name: 'Surface preparation',
      summary: 'Filling, sanding, stripping and priming — the part that makes paint last.',
      description:
        'For rooms that need repair before they can be painted, or for owners who want to paint themselves on a sound surface. Cracks are cut out and filled, old paper removed, flaking paint scraped back and bare plaster sealed.\n\n- Crack and hole repair\n- Wallpaper removal\n- Stain blocking and priming\n- Mist coats on new plaster',
      priceNote: 'Quoted after a visit',
      questions: ['prep_issues', 'area', 'work_timing'],
    },
  ],
});

export default niche;
