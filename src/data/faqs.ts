export type FAQCategory =
  | 'Choosing a cabin'
  | 'Product specifications'
  | 'Timber and construction'
  | 'Customisation'
  | 'Delivery'
  | 'Installation'
  | 'Planning and permissions'
  | 'Warranty and maintenance';

export interface FAQItem {
  id: string;
  category: FAQCategory;
  question: string;
  answer: string;
  featuredOnHome?: boolean;
}

export const FAQ_CATEGORIES: FAQCategory[] = [
  'Choosing a cabin',
  'Product specifications',
  'Timber and construction',
  'Customisation',
  'Delivery',
  'Installation',
  'Planning and permissions',
  'Warranty and maintenance',
];

export const FAQS: FAQItem[] = [
  {
    id: 'faq-1',
    category: 'Choosing a cabin',
    question: 'What types of log cabins are available?',
    answer:
      'Our demonstration catalogue features four primary collections manufactured by Satus Baltic: Garden Cabins for versatile everyday use, Garden Offices for focused remote work, Summerhouses with generous glazing and terraces, and larger Residential Cabins for multi-room living.',
    featuredOnHome: true,
  },
  {
    id: 'faq-2',
    category: 'Customisation',
    question: 'Can I customise a cabin?',
    answer:
      'Yes. In addition to standard catalogue models, Satus Baltic manufactures bespoke timber buildings. Through our Bespoke Enquiry Wizard, you can outline preferred dimensions, window placements, terrace additions, or internal room layouts for the UK importer to review and quote.',
    featuredOnHome: true,
  },
  {
    id: 'faq-3',
    category: 'Timber and construction',
    question: 'What timber is used?',
    answer:
      'Satus Baltic manufactures its cabins in Lithuania using solid, slow-grown Nordic spruce and pine sourced from FSC-certified forests. Components are precision-machined with interlocking corner joints and supplied with numbered assembly drawings.',
    featuredOnHome: true,
  },
  {
    id: 'faq-4',
    category: 'Delivery',
    question: 'How is delivery arranged in the UK?',
    answer:
      'Delivery logistics, lead times, and unloading arrangements are coordinated directly by the UK importer once your specification and site access details are confirmed. Specific delivery dates are provided as part of your formal quotation.',
    featuredOnHome: true,
  },
  {
    id: 'faq-5',
    category: 'Planning and permissions',
    question: 'Do I need planning permission?',
    answer:
      'Many smaller garden cabins fall under UK Permitted Development rights, depending on height, boundary proximity, and whether your property is in a conservation area or listed building. Because regulations vary by local authority and intended use (especially for residential cabins), you should always verify requirements with your local planning authority before ordering.',
    featuredOnHome: true,
  },
  {
    id: 'faq-6',
    category: 'Product specifications',
    question: 'What wall thicknesses are offered?',
    answer:
      'Depending on the model and intended season of use, Satus Baltic models are typically available in 44 mm or 70 mm solid timber wall profiles, with insulated options for larger residential structures. Exact wall thickness options are confirmed per model during quotation.',
  },
  {
    id: 'faq-7',
    category: 'Installation',
    question: 'Is installation included or can I assemble it myself?',
    answer:
      'Cabins are supplied with numbered timber components and detailed assembly drawings. Whether assembly is carried out by your own contractor or arranged through the UK importer depends on your project scope and location—please discuss this when requesting a quote.',
  },
  {
    id: 'faq-8',
    category: 'Warranty and maintenance',
    question: 'How should I maintain a Nordic spruce log cabin?',
    answer:
      'Natural timber benefits from breathable exterior wood treatment soon after assembly to protect against UK rain and UV exposure, along with periodic re-coating every few years. Specific warranty terms are confirmed by the UK importer upon purchase.',
  },
];
