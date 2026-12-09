import {
  Artwork,
  Collection,
  DemoOrder,
  DemoUser,
  EducationalEvent,
  EnvironmentShowcase,
  MembershipApplication,
  NotificationItem,
  Project,
  RecordedPresentation,
  ResourceItem,
  ScribeArticle
} from '../types';

export const SEED_COLLECTIONS: Collection[] = [
  {
    slug: 'the-heritage-collection',
    name: 'The Heritage Collection',
    subtitle: 'Quietly atmospheric compositions rooted in timeless painterly craft',
    category: 'Atmospheric & Classical',
    description:
      'A curated demonstration series exploring tonal landscapes, weathered mineral pigments, and archival framing traditions suited to enduring residential and estate interiors.',
    editorialNote:
      'Sample demonstration collection illustrating how curated fine art series are presented with architectural context and specification clarity.',
    heroImage: '/images/collection-heritage.jpg',
    artworkCount: 4,
    featured: true
  },
  {
    slug: 'contemporary-expressions',
    name: 'Contemporary Expressions',
    subtitle: 'Tactile relief, architectural restraint, and sculptural surface',
    category: 'Contemporary & Minimalist',
    description:
      'Large-scale works pairing raw Belgian linen, hand-troweled lime plaster, and quiet charcoal geometry for refined modern residences and executive spaces.',
    editorialNote:
      'Demonstration series emphasizing surface craft, proportion, and natural daylight interaction.',
    heroImage: '/images/collection-contemporary.jpg',
    artworkCount: 4,
    featured: true
  },
  {
    slug: 'natural-forms',
    name: 'Natural Forms',
    subtitle: 'Botanical studies and organic mineral washes on cotton rag',
    category: 'Nature-Inspired',
    description:
      'Delicate studies drawn from botanical cadence, geological strata, and muted woodland palettes, float-mounted in pale natural oak.',
    editorialNote:
      'Demonstration series highlighting works on paper and organic material harmony.',
    heroImage: '/images/collection-natural.jpg',
    artworkCount: 3,
    featured: true
  },
  {
    slug: 'signature-environments',
    name: 'Signature Environments',
    subtitle: 'Monumental diptychs and architectural focal works for hospitality',
    category: 'Hospitality & Statement',
    description:
      'Commanding multi-panel compositions conceived for grand lobbies, private suites, and curated commercial architecture requiring scale and presence.',
    editorialNote:
      'Demonstration series illustrating large-format specification and installation planning.',
    heroImage: '/images/collection-signature.jpg',
    artworkCount: 3,
    featured: true
  }
];

export const SEED_ARTWORKS: Artwork[] = [
  {
    id: 'art-01',
    title: 'Stillness Over Limestone',
    collectionSlug: 'the-heritage-collection',
    collectionName: 'The Heritage Collection',
    artistAttribution: 'Sheffield Studio Demonstration Series',
    category: 'Nature-inspired',
    style: 'Atmospheric Landscape',
    image: '/images/collection-heritage.jpg',
    detailImage: '/images/artwork-detail-1.jpg',
    dimensions: '48 × 64 in (122 × 162 cm)',
    medium: 'Oil and cold wax on hand-primed Belgian linen',
    framingOptions: ['Antique Bronze Floater', 'Smoked White Oak', 'Unframed Gallery Edge'],
    installationNotes: 'Heavy-duty French cleat mounting included. Recommended eye-level center at 58 inches.',
    description:
      'Layered glazes of dusty sage, warm porcelain, and raw umber evoke quiet morning mist across open stone terrain. Demonstration artwork entry.',
    illustrativeListPrice: 4800,
    introducedDate: '2026-11-18',
    featured: true
  },
  {
    id: 'art-02',
    title: 'Quiet Horizon II',
    collectionSlug: 'the-heritage-collection',
    collectionName: 'The Heritage Collection',
    artistAttribution: 'Sheffield Studio Demonstration Series',
    category: 'Abstract',
    style: 'Tonal Realism',
    image: '/images/env-residential.jpg',
    detailImage: '/images/artwork-detail-1.jpg',
    dimensions: '40 × 54 in (102 × 137 cm)',
    medium: 'Oil on linen canvas',
    framingOptions: ['Antique Bronze Floater', 'Warm Walnut'],
    installationNotes: 'Museum wire or cleat hardware supplied to project specification.',
    description:
      'Soft atmospheric horizon study balanced for residential drawing rooms and quiet libraries. Demonstration artwork entry.',
    illustrativeListPrice: 3900,
    introducedDate: '2026-10-29'
  },
  {
    id: 'art-03',
    title: 'Ochre & Mist Study',
    collectionSlug: 'the-heritage-collection',
    collectionName: 'The Heritage Collection',
    artistAttribution: 'Sheffield Studio Demonstration Series',
    category: 'Decorative',
    style: 'Textural Glaze',
    image: '/images/artwork-detail-1.jpg',
    dimensions: '36 × 48 in (91 × 122 cm)',
    medium: 'Mineral pigment and oil on heavy linen',
    framingOptions: ['Antique Bronze Floater', 'Natural Ash'],
    installationNotes: 'Avoid direct harsh midday UV; natural indirect daylight enhances pigment depth.',
    description:
      'Close-grained brushwork revealing subtle mineral bronze and sage undertones beneath warm ivory glazing. Demonstration artwork entry.',
    illustrativeListPrice: 3400,
    introducedDate: '2026-11-04',
    exclusive: true
  },
  {
    id: 'art-04',
    title: 'Estate Courtyard Light',
    collectionSlug: 'the-heritage-collection',
    collectionName: 'The Heritage Collection',
    artistAttribution: 'Sheffield Studio Demonstration Series',
    category: 'Figurative',
    style: 'Architectural Study',
    image: '/images/world-sheffield.jpg',
    dimensions: '44 × 56 in (112 × 142 cm)',
    medium: 'Oil and alkyd on archival linen',
    framingOptions: ['Antique Bronze Floater', 'Ebonized Oak'],
    installationNotes: 'Supplied with archival backing and certificate of demonstration provenance.',
    description:
      'An architectural study of afternoon light moving across quiet stone thresholds. Demonstration artwork entry.',
    illustrativeListPrice: 4400,
    introducedDate: '2026-10-12'
  },
  {
    id: 'art-05',
    title: 'Plaster & Linen Relief IV',
    collectionSlug: 'contemporary-expressions',
    collectionName: 'Contemporary Expressions',
    artistAttribution: 'Sheffield Studio Demonstration Series',
    category: 'Contemporary',
    style: 'Sculptural Minimalism',
    image: '/images/collection-contemporary.jpg',
    detailImage: '/images/artwork-detail-2.jpg',
    dimensions: '60 × 72 in (152 × 183 cm)',
    medium: 'Hand-troweled lime plaster, charcoal, and acrylic on linen',
    framingOptions: ['Deep Charcoal Floater', 'Pale Natural Oak', 'Gallery Edge'],
    installationNotes: 'Two-person installation recommended. Twin aluminum French cleats supplied.',
    description:
      'Tactile plaster relief carved with quiet architectural restraint, shifting subtly as natural light moves across the room. Demonstration artwork entry.',
    illustrativeListPrice: 6200,
    introducedDate: '2026-11-26',
    featured: true,
    exclusive: true
  },
  {
    id: 'art-06',
    title: 'Equilibrium in Stone',
    collectionSlug: 'contemporary-expressions',
    collectionName: 'Contemporary Expressions',
    artistAttribution: 'Sheffield Studio Demonstration Series',
    category: 'Abstract',
    style: 'Geometric Abstraction',
    image: '/images/artwork-detail-2.jpg',
    dimensions: '48 × 48 in (122 × 122 cm)',
    medium: 'Mineral acrylic and charcoal on woven canvas',
    framingOptions: ['Deep Charcoal Floater', 'Antique Bronze Floater'],
    installationNotes: 'Balanced square format suitable for symmetrical residential or executive walls.',
    description:
      'Measured geometric planes in warm limestone, deep charcoal, and muted olive create an anchored focal point. Demonstration artwork entry.',
    illustrativeListPrice: 4600,
    introducedDate: '2026-11-15',
    featured: true
  },
  {
    id: 'art-07',
    title: 'Monolith Composition VII',
    collectionSlug: 'contemporary-expressions',
    collectionName: 'Contemporary Expressions',
    artistAttribution: 'Sheffield Studio Demonstration Series',
    category: 'Contemporary',
    style: 'Architectural Abstract',
    image: '/images/env-commercial.jpg',
    dimensions: '54 × 78 in (137 × 198 cm)',
    medium: 'Mixed media and raw pigment on heavy canvas',
    framingOptions: ['Woodland Walnut Floater', 'Deep Charcoal Floater'],
    installationNotes: 'Designed for boardrooms, reception galleries, and double-height spaces.',
    description:
      'Commanding horizontal rhythm crafted for architectural clarity in commercial and studio environments. Demonstration artwork entry.',
    illustrativeListPrice: 6800,
    introducedDate: '2026-11-02'
  },
  {
    id: 'art-08',
    title: 'Veil of Porcelain',
    collectionSlug: 'contemporary-expressions',
    collectionName: 'Contemporary Expressions',
    artistAttribution: 'Sheffield Studio Demonstration Series',
    category: 'Abstract',
    style: 'Monochrome Texture',
    image: '/images/hero-interior.jpg',
    dimensions: '50 × 68 in (127 × 173 cm)',
    medium: 'Layered gesso, oil, and raw umber on linen',
    framingOptions: ['Natural Oak Floater', 'Antique Bronze Floater'],
    installationNotes: 'Pairs effortlessly with travertine, limewash, and warm natural textiles.',
    description:
      'Luminous layers of warm porcelain and quiet olive designed to anchor sunlit residential living areas. Demonstration artwork entry.',
    illustrativeListPrice: 5400,
    introducedDate: '2026-11-28',
    exclusive: true
  },
  {
    id: 'art-09',
    title: 'Herbarium Study No. 9',
    collectionSlug: 'natural-forms',
    collectionName: 'Natural Forms',
    artistAttribution: 'Sheffield Studio Demonstration Series',
    category: 'Nature-inspired',
    style: 'Botanical Wash',
    image: '/images/collection-natural.jpg',
    dimensions: '30 × 40 in (76 × 102 cm)',
    medium: 'Mineral watercolor and sumi ink on 600gsm deckle-edge cotton rag',
    framingOptions: ['Pale Natural Oak with Museum Glass', 'Warm Maple Float Frame'],
    installationNotes: 'UV-filtering museum glazing standard on all works on paper.',
    description:
      'Organic botanical gestures suspended on textured cotton paper, float-mounted to preserve deckled edges. Demonstration artwork entry.',
    illustrativeListPrice: 2400,
    introducedDate: '2026-11-20',
    featured: true
  },
  {
    id: 'art-10',
    title: 'Mineral Drift I & II',
    collectionSlug: 'natural-forms',
    collectionName: 'Natural Forms',
    artistAttribution: 'Sheffield Studio Demonstration Series',
    category: 'Nature-inspired',
    style: 'Organic Paper Series',
    image: '/images/env-hospitality.jpg',
    dimensions: '28 × 38 in each (Pair)',
    medium: 'Natural earth pigments on handmade cotton paper',
    framingOptions: ['Pale Natural Oak', 'Antique Bronze'],
    installationNotes: 'Recommended spacing of 3 to 4 inches between paired frames.',
    description:
      'A serene diptych of organic mineral washes conceived for hospitality suites and private sanctuaries. Demonstration artwork entry.',
    illustrativeListPrice: 4200,
    introducedDate: '2026-10-21'
  },
  {
    id: 'art-11',
    title: 'Woodland Floor Fragment',
    collectionSlug: 'natural-forms',
    collectionName: 'Natural Forms',
    artistAttribution: 'Sheffield Studio Demonstration Series',
    category: 'Decorative',
    style: 'Organic Texture',
    image: '/images/designers-scribe.jpg',
    dimensions: '32 × 42 in (81 × 107 cm)',
    medium: 'Pigmented linen pulp and graphite on cotton board',
    framingOptions: ['Smoked White Oak', 'Natural Ash'],
    installationNotes: 'Lightweight museum framing suitable for paneling or plaster walls.',
    description:
      'Subtle tonal impressions inspired by natural textiles, stone, and quiet botanical forms. Demonstration artwork entry.',
    illustrativeListPrice: 2900,
    introducedDate: '2026-10-08'
  },
  {
    id: 'art-12',
    title: 'Travertine Diptych (Monumental)',
    collectionSlug: 'signature-environments',
    collectionName: 'Signature Environments',
    artistAttribution: 'Sheffield Studio Demonstration Series',
    category: 'Contemporary',
    style: 'Hospitality Statement',
    image: '/images/collection-signature.jpg',
    dimensions: '72 × 108 in overall (Two 72 × 52 in panels)',
    medium: 'Plaster, mineral pigment, and oil on reinforced linen panels',
    framingOptions: ['Custom Architectural Bronze', 'Flush Gallery Mount'],
    installationNotes: 'Includes commercial security cleat hardware and crated white-glove delivery.',
    description:
      'A monumental two-panel work engineered for grand hospitality lobbies and double-height architectural volumes. Demonstration artwork entry.',
    illustrativeListPrice: 11500,
    introducedDate: '2026-11-30',
    featured: true,
    exclusive: true
  },
  {
    id: 'art-13',
    title: 'Sanctuary Suite Study',
    collectionSlug: 'signature-environments',
    collectionName: 'Signature Environments',
    artistAttribution: 'Sheffield Studio Demonstration Series',
    category: 'Decorative',
    style: 'Curated Suite Series',
    image: '/images/env-hospitality.jpg',
    dimensions: '42 × 56 in (107 × 142 cm)',
    medium: 'Oil and matte acrylic on archival canvas',
    framingOptions: ['Antique Bronze Floater', 'Warm Walnut'],
    installationNotes: 'Available in custom project sizing for multi-suite hospitality programs.',
    description:
      'Calm, restorative tonal composition tailored for luxury guest suites and private lounges. Demonstration artwork entry.',
    illustrativeListPrice: 4100,
    introducedDate: '2026-11-10'
  },
  {
    id: 'art-14',
    title: 'Atelier Horizon (Large Format)',
    collectionSlug: 'signature-environments',
    collectionName: 'Signature Environments',
    artistAttribution: 'Sheffield Studio Demonstration Series',
    category: 'Abstract',
    style: 'Executive Statement',
    image: '/images/env-commercial.jpg',
    dimensions: '60 × 90 in (152 × 228 cm)',
    medium: 'Oil, wax, and mineral earth on Belgian linen',
    framingOptions: ['Woodland Walnut Floater', 'Antique Bronze Floater'],
    installationNotes: 'Commercial fire-rated substrate option available on specification request.',
    description:
      'Expansive horizontal presence bringing warmth and quiet authority to executive and commercial interiors. Demonstration artwork entry.',
    illustrativeListPrice: 8900,
    introducedDate: '2026-11-05',
    exclusive: true
  }
];

export const SEED_ENVIRONMENTS: EnvironmentShowcase[] = [
  {
    id: 'env-1',
    title: 'Private Kensington Drawing Room',
    category: 'Residential',
    location: 'London, United Kingdom (Demonstration)',
    artworkId: 'art-02',
    artworkTitle: 'Quiet Horizon II',
    description:
      'Framed in antique bronze above tailored ivory linen, demonstrating how quiet tonal work anchors a sunlit residential room.',
    image: '/images/env-residential.jpg'
  },
  {
    id: 'env-2',
    title: 'Meridian Boutique Suite Lounge',
    category: 'Hospitality',
    location: 'Zurich, Switzerland (Demonstration)',
    artworkId: 'art-10',
    artworkTitle: 'Mineral Drift I & II',
    description:
      'Paired organic mineral studies in pale oak frames set against warm limewash plaster and honed travertine.',
    image: '/images/env-hospitality.jpg'
  },
  {
    id: 'env-3',
    title: 'Westbrook Architectural Studio',
    category: 'Commercial',
    location: 'New York, United States (Demonstration)',
    artworkId: 'art-07',
    artworkTitle: 'Monolith Composition VII',
    description:
      'A large-scale architectural abstract bringing quiet authority and material depth to an executive conference room.',
    image: '/images/env-commercial.jpg'
  }
];

export const SEED_USERS: DemoUser[] = [
  {
    id: 'user-alexandra',
    firstName: 'Alexandra',
    lastName: 'Morgan',
    email: 'alexandra@morganinteriorstudio.demo',
    phone: '+1 (212) 555-0148',
    location: 'New York, NY',
    company: 'Morgan Interior Studio',
    website: 'https://morganinteriorstudio.example',
    businessAddress: '412 Mercer Street, Suite 6B, New York, NY 10012',
    businessPhone: '+1 (212) 555-0190',
    classification: 'Interior Designer',
    specializations: ['Residential Interiors', 'Private Art Curation', 'Hospitality Suites'],
    credentials: 'NCIDQ Certified, ASID Professional Member',
    primaryMarket: 'North America & United Kingdom',
    status: 'approved',
    tradeDiscount: 35,
    role: 'member',
    createdAt: '2026-06-14',
    notificationPrefs: {
      newCollections: true,
      resources: true,
      education: true,
      quotations: true
    },
    mfaEnabled: true
  },
  {
    id: 'user-jordan',
    firstName: 'Jordan',
    lastName: 'Ellis',
    email: 'jordan@ellisdesignstudio.demo',
    phone: '+1 (312) 555-0172',
    location: 'Chicago, IL',
    company: 'Ellis Design Studio',
    website: 'https://ellisdesignstudio.example',
    businessAddress: '218 W Superior Street, Floor 4, Chicago, IL 60654',
    businessPhone: '+1 (312) 555-0188',
    classification: 'Architect',
    specializations: ['Commercial Architecture', 'Hospitality'],
    credentials: 'AIA, LEED AP',
    primaryMarket: 'United States Midwest',
    status: 'pending',
    tradeDiscount: 30,
    role: 'member',
    createdAt: '2026-12-01',
    notificationPrefs: {
      newCollections: true,
      resources: true,
      education: false,
      quotations: true
    },
    mfaEnabled: false
  },
  {
    id: 'user-catherine',
    firstName: 'Catherine',
    lastName: 'Vance',
    email: 'catherine@vancehospitality.demo',
    phone: '+44 20 7946 0821',
    location: 'London, UK',
    company: 'Vance Hospitality Group',
    website: 'https://vancehospitality.example',
    businessAddress: '19 Mount Street, Mayfair, London W1K 2RN',
    businessPhone: '+44 20 7946 0800',
    classification: 'Hospitality Design Professional',
    specializations: ['Luxury Hotels', 'Private Clubs', 'Large-Scale Installations'],
    credentials: 'BIID Registered Interior Designer',
    primaryMarket: 'United Kingdom & Europe',
    status: 'approved',
    tradeDiscount: 40,
    role: 'member',
    createdAt: '2026-03-22',
    notificationPrefs: {
      newCollections: true,
      resources: true,
      education: true,
      quotations: true
    },
    mfaEnabled: true
  }
];

export const SEED_PROJECTS: Project[] = [
  {
    id: 'proj-kensington',
    ownerId: 'user-alexandra',
    name: 'The Kensington Residence',
    referenceNumber: 'SDA-PRJ-2026-014',
    classification: 'Residential',
    clientName: 'Private Residence (Sample Client)',
    location: 'London, United Kingdom',
    description:
      'Complete fine art curation for a four-story townhouse refurbishment, emphasizing warm porcelain plaster, aged bronze, and quiet tonal landscapes.',
    expectedCompletion: '2027-03-15',
    status: 'Specification Review',
    artworkIds: ['art-01', 'art-05', 'art-09'],
    notes:
      'Drawing room north wall receives soft afternoon daylight. Confirm antique bronze floater depth for Stillness Over Limestone.',
    referenceFiles: [
      {
        id: 'rf-1',
        name: 'Kensington_DrawingRoom_Elevations.pdf',
        type: 'PDF',
        size: '4.2 MB',
        uploadedAt: '2026-11-24'
      },
      {
        id: 'rf-2',
        name: 'Material_Palette_Limestone_Linen.jpg',
        type: 'JPG',
        size: '1.8 MB',
        uploadedAt: '2026-11-29'
      }
    ],
    communications: [
      {
        id: 'comm-1',
        sender: 'Alexandra Morgan',
        role: 'Member',
        message:
          'We have narrowed the primary living room focal piece to Stillness Over Limestone and would appreciate framing finish samples.',
        timestamp: '2026-11-28 10:15'
      },
      {
        id: 'comm-2',
        sender: 'Sheffield Professional Advisory',
        role: 'Sheffield Advisory',
        message:
          'Noted, Alexandra. We have prepared the antique bronze and smoked white oak corner samples for your review and attached updated cleat specifications.',
        timestamp: '2026-11-29 14:40'
      }
    ],
    activity: [
      {
        id: 'act-1',
        description: 'Added Herbarium Study No. 9 to project selection.',
        timestamp: '2026-12-04 09:30',
        type: 'artwork'
      },
      {
        id: 'act-2',
        description: 'Project status updated to Specification Review.',
        timestamp: '2026-11-30 16:10',
        type: 'status'
      },
      {
        id: 'act-3',
        description: 'Uploaded Kensington_DrawingRoom_Elevations.pdf.',
        timestamp: '2026-11-24 11:20',
        type: 'file'
      }
    ],
    updatedAt: '2026-12-04'
  },
  {
    id: 'proj-meridian',
    ownerId: 'user-alexandra',
    name: 'Meridian Hospitality Suite',
    referenceNumber: 'SDA-PRJ-2026-019',
    classification: 'Hospitality',
    clientName: 'Meridian Collection Hotels (Sample)',
    location: 'Zurich, Switzerland',
    description:
      'Signature lobby diptych and six private suite focal works curated around honed travertine and muted woodland timber.',
    expectedCompletion: '2027-05-01',
    status: 'Quotation Requested',
    artworkIds: ['art-12', 'art-10', 'art-13'],
    notes:
      'Requires commercial security cleat mounting and crated international freight scheduling.',
    referenceFiles: [
      {
        id: 'rf-3',
        name: 'Meridian_Lobby_Lighting_Plan.pdf',
        type: 'PDF',
        size: '6.1 MB',
        uploadedAt: '2026-12-01'
      }
    ],
    communications: [
      {
        id: 'comm-3',
        sender: 'Alexandra Morgan',
        role: 'Member',
        message: 'Submitted volume quotation request for the lobby diptych and six suite editions.',
        timestamp: '2026-12-02 15:00'
      }
    ],
    activity: [
      {
        id: 'act-4',
        description: 'Quotation request submitted for 3 selected artworks.',
        timestamp: '2026-12-02 15:00',
        type: 'quotation'
      },
      {
        id: 'act-5',
        description: 'Project created in Sheffield workspace.',
        timestamp: '2026-11-18 10:00',
        type: 'created'
      }
    ],
    updatedAt: '2026-12-02'
  },
  {
    id: 'proj-westbrook',
    ownerId: 'user-alexandra',
    name: 'Westbrook Corporate Offices',
    referenceNumber: 'SDA-PRJ-2026-022',
    classification: 'Commercial',
    clientName: 'Westbrook Partners LLP (Sample)',
    location: 'New York, NY',
    description:
      'Executive boardroom and reception gallery curation focusing on sculptural minimalism and architectural balance.',
    expectedCompletion: '2027-02-20',
    status: 'In Curation',
    artworkIds: ['art-06', 'art-07'],
    notes: 'Acoustic wall backing in boardroom requires specialist anchor specification.',
    referenceFiles: [],
    communications: [],
    activity: [
      {
        id: 'act-6',
        description: 'Added Monolith Composition VII and Equilibrium in Stone.',
        timestamp: '2026-12-06 13:45',
        type: 'artwork'
      }
    ],
    updatedAt: '2026-12-06'
  }
];

export const SEED_RESOURCES: ResourceItem[] = [
  {
    id: 'res-01',
    title: 'Premier Signature Collections — 2026/27 Master Catalog',
    category: 'Collection Catalogs',
    documentType: 'PDF',
    fileSize: '18.4 MB',
    updatedAt: '2026-11-28',
    accessLevel: 'Approved Members',
    description:
      'Comprehensive editorial catalog featuring all four demonstration collections, framing profiles, and architectural installation photography.',
    thumbnail: '/images/hero-interior.jpg',
    featured: true,
    sampleSummary:
      'Includes 64 illustrated pages covering The Heritage Collection, Contemporary Expressions, Natural Forms, and Signature Environments.'
  },
  {
    id: 'res-02',
    title: 'Stillness Over Limestone — Complete Artwork Tear Sheet',
    category: 'Artwork Tear Sheets',
    documentType: 'PDF',
    fileSize: '3.1 MB',
    updatedAt: '2026-11-20',
    accessLevel: 'Approved Members',
    description:
      'Client-ready specification tear sheet with dimensions, medium, framing options, and scale reference diagram.',
    thumbnail: '/images/collection-heritage.jpg',
    featured: false,
    sampleSummary: 'Formatted for direct inclusion in residential and hospitality design presentations.'
  },
  {
    id: 'res-03',
    title: 'Architectural Framing & Cleat Specification Manual',
    category: 'Product Specifications',
    documentType: 'GUIDE',
    fileSize: '5.6 MB',
    updatedAt: '2026-11-15',
    accessLevel: 'All Trade Tiers',
    description:
      'Technical profiles for antique bronze floaters, smoked oak frames, museum glazing, and commercial security cleat hardware.',
    thumbnail: '/images/artwork-detail-2.jpg',
    featured: true,
    sampleSummary: 'Provides exact profile cross-sections, weight tolerances, and wall-load recommendations.'
  },
  {
    id: 'res-04',
    title: 'Contemporary Expressions — High-Resolution Press & CAD Pack',
    category: 'High-Resolution Artwork',
    documentType: 'ZIP',
    fileSize: '42.0 MB',
    updatedAt: '2026-11-26',
    accessLevel: 'Approved Members',
    description:
      'Color-calibrated 300 DPI imagery and elevation scale cutouts for architectural renderings and client mood boards.',
    thumbnail: '/images/collection-contemporary.jpg',
    featured: false,
    sampleSummary: 'Contains TIFF and transparent PNG elevation assets for SketchUp, Rhino, and Photoshop.'
  },
  {
    id: 'res-05',
    title: 'Client Presentation Deck: Fine Art in Hospitality Spaces',
    category: 'Professional Presentations',
    documentType: 'DECK',
    fileSize: '12.8 MB',
    updatedAt: '2026-11-10',
    accessLevel: 'Approved Members',
    description:
      'Editable presentation framework for design principals introducing original fine art programs to hospitality ownership groups.',
    thumbnail: '/images/collection-signature.jpg',
    featured: false,
    sampleSummary: '24 minimalist slides structured around spatial narrative, scale, and budget phasing.'
  },
  {
    id: 'res-06',
    title: 'Conservation & Daylight Placement for Original Works',
    category: 'Educational Publications',
    documentType: 'PDF',
    fileSize: '4.4 MB',
    updatedAt: '2026-10-28',
    accessLevel: 'All Trade Tiers',
    description:
      'Curatorial whitepaper on lighting color temperature, UV glazing, and climate considerations for linen and cotton-rag works.',
    thumbnail: '/images/collection-natural.jpg',
    featured: false,
    sampleSummary: 'Authored for interior architects specifying art in sunlit residential and coastal environments.'
  },
  {
    id: 'res-07',
    title: 'Designers Scribe — Issue 04: Architecture of Quietness',
    category: 'Designers Scribe',
    documentType: 'PDF',
    fileSize: '9.2 MB',
    updatedAt: '2026-12-01',
    accessLevel: 'All Trade Tiers',
    description:
      'Complete digital edition of Issue 04 featuring studio interviews, material essays, and installed residential case studies.',
    thumbnail: '/images/designers-scribe.jpg',
    featured: true,
    sampleSummary: 'Digital print-edition layout for offline reading and studio reference.'
  },
  {
    id: 'res-08',
    title: 'Large-Format Diptych & Security Hardware Installation Guide',
    category: 'Installation Guides',
    documentType: 'GUIDE',
    fileSize: '2.9 MB',
    updatedAt: '2026-11-05',
    accessLevel: 'Approved Members',
    description:
      'Step-by-step installation protocol for installers handling monumental diptychs and commercial security-locked frames.',
    thumbnail: '/images/env-commercial.jpg',
    featured: false,
    sampleSummary: 'Covers plaster, drywall, stone, and wood-paneled substrates.'
  },
  {
    id: 'res-09',
    title: 'Trade Program & Commercial Purchasing Guidelines',
    category: 'Commercial Resources',
    documentType: 'PDF',
    fileSize: '1.7 MB',
    updatedAt: '2026-12-02',
    accessLevel: 'Senior Trade',
    description:
      'Reference overview of trade privilege tiers (30%, 35%, 40%), project quotation timelines, and centralized WooCommerce ordering.',
    thumbnail: '/images/world-sheffield.jpg',
    featured: false,
    sampleSummary: 'Clarifies commercial terms, crating lead times, and multi-unit hospitality schedules.'
  }
];

export const SEED_EVENTS: EducationalEvent[] = [
  {
    slug: 'discover-world-of-sheffield',
    title: 'Discover the World of Sheffield: Curatorial Philosophy & Trade Program',
    category: 'Discover the World of Sheffield',
    date: 'January 14, 2027 (Sample)',
    time: '12:00 PM EST / 5:00 PM GMT',
    duration: '60 minutes',
    format: 'Live Interactive Webinar',
    presenter: 'Sheffield Curatorial Advisory Team',
    description:
      'An intimate introduction to the World of Sheffield ecosystem, exploring how interior designers and architects integrate original fine art from schematic design through final installation.',
    objectives: [
      'Navigate Premier Signature Collections and custom sizing pathways',
      'Understand framing, conservation glazing, and architectural lighting',
      'Review trade privileges, project workspaces, and quotation workflows'
    ],
    image: '/images/world-sheffield.jpg',
    featured: true
  },
  {
    slug: 'lunch-and-learn-hospitality-scale',
    title: 'Live Lunch & Learn: Specifying Monumental Art for Hospitality',
    category: 'Live Lunch & Learn',
    date: 'January 28, 2027 (Sample)',
    time: '12:30 PM EST',
    duration: '45 minutes',
    format: 'Live Lunch & Learn Session',
    presenter: 'Guest Architectural Art Consultant',
    description:
      'Practical guidance on proportion, acoustic wall coordination, security hardware, and phasing art budgets across boutique hotels and private clubs.',
    objectives: [
      'Evaluate scale relationships in double-height lobbies and suites',
      'Coordinate commercial mounting hardware with general contractors',
      'Prepare persuasive client art presentations'
    ],
    image: '/images/collection-signature.jpg'
  },
  {
    slug: 'materiality-and-daylight',
    title: 'Fine Art Education: Surface Craft, Mineral Pigments & Natural Light',
    category: 'Fine Art Education',
    date: 'February 11, 2027 (Sample)',
    time: '11:00 AM EST',
    duration: '50 minutes',
    format: 'Member-Exclusive Seminar',
    presenter: 'Sheffield Conservation & Framing Specialist',
    description:
      'A closer look at raw Belgian linen, cold wax medium, lime plaster relief, and how architectural daylight transforms tactile artwork throughout the day.',
    objectives: [
      'Match artwork materiality with stone, limewash, and natural textiles',
      'Select optimal Kelvin temperatures and beam spreads for gallery lighting',
      'Protect works on cotton paper in sunlit environments'
    ],
    image: '/images/artwork-detail-1.jpg'
  }
];

export const SEED_RECORDINGS: RecordedPresentation[] = [
  {
    id: 'rec-01',
    title: 'Framing as Architecture: Selecting Floater & Museum Profiles',
    category: 'Recorded Presentation',
    duration: '38 min',
    description:
      'A detailed visual walkthrough of antique bronze, smoked oak, and flush gallery mounts paired with contemporary architectural materials.',
    thumbnail: '/images/collection-heritage.jpg',
    recordedDate: 'October 2026 (Sample)'
  },
  {
    id: 'rec-02',
    title: 'Integrating Original Art Early in the Residential Design Process',
    category: 'Recorded Presentation',
    duration: '44 min',
    description:
      'How leading residential studios collaborate with art advisors during floor-plan and lighting development rather than as a final accessory.',
    thumbnail: '/images/env-residential.jpg',
    recordedDate: 'November 2026 (Sample)'
  }
];

export const SEED_ARTICLES: ScribeArticle[] = [
  {
    slug: 'architecture-of-quietness',
    issue: 'Issue 04 — Winter 2026 (Demonstration)',
    title: 'The Architecture of Quietness: Why Restraint Defines Enduring Interiors',
    subtitle: 'How tactile original artwork anchors calm, material-driven spaces without competing with architecture.',
    category: 'Editorial Essay',
    readingTime: '6 min read',
    publishedAt: 'December 2026',
    author: 'Editorial Desk — Designers Scribe (Sample)',
    coverImage: '/images/designers-scribe.jpg',
    excerpt:
      'In an era saturated with visual noise, the most memorable residences and hospitality environments share a disciplined sense of stillness—where one extraordinary work of art carries the emotional weight of a room.',
    featured: true,
    body: [
      'Across contemporary residential and hospitality architecture, a quiet shift has taken hold. Rather than filling every elevation with decorative objects, leading design studios are returning to proportion, honest natural materials, and a disciplined cadence of negative space.',
      'Within this restrained architectural vocabulary, original fine art assumes an essential structural role. A single large-scale work in lime plaster, oil, and mineral pigment does not merely decorate a limestone wall—it calibrates the acoustic, emotional, and luminous character of the entire room.',
      'When artwork is introduced during schematic design rather than at the close of installation, lighting angles, sightlines, and material undertones align naturally. Morning daylight grazes tactile brushwork; evening architectural wash reveals depth in muted olive and warm umber glazes.',
      'Through Sheffield Design Associates, design professionals gain access to collections conceived specifically with this architectural dialogue in mind—paired with the technical specifications, framing profiles, and advisory support required to execute with confidence.'
    ]
  },
  {
    slug: 'material-dialogue-linen-stone-bronze',
    issue: 'Issue 04 — Winter 2026 (Demonstration)',
    title: 'Material Dialogue: Pairing Raw Linen, Honed Stone, and Antique Bronze',
    subtitle: 'Notes from the curatorial studio on building tonal harmony across architectural surfaces.',
    category: 'Artwork & Design Insights',
    readingTime: '5 min read',
    publishedAt: 'November 2026',
    author: 'Curatorial Advisory — Designers Scribe (Sample)',
    coverImage: '/images/artwork-detail-1.jpg',
    excerpt:
      'Understanding how matte mineral pigments interact with travertine, limewash, and hand-rubbed bronze allows designers to compose rooms that age with grace.',
    body: [
      'Great interiors rarely rely on high-contrast color alone. Instead, they achieve depth through subtle shifts in surface sheen and texture: the chalky matte of limewash beside honed travertine, the dry weave of unbleached Belgian linen beside patinated antique bronze.',
      'When specifying fine art for such palettes, surface finish is as critical as hue. High-gloss varnishes can create glare against architectural glazing, whereas cold wax, mineral acrylics, and matte oil glazes absorb and diffuse daylight softly.',
      'Our framing workshop approaches each profile as a quiet architectural reveal—never overpowering the canvas, yet providing a crisp threshold between artwork and wall plane.'
    ]
  },
  {
    slug: 'curating-hospitality-sanctuaries',
    issue: 'Issue 03 — Autumn 2026 (Demonstration)',
    title: 'Curating Hospitality Sanctuaries: Art Beyond the Lobby',
    subtitle: 'Extending a cohesive fine art narrative from grand public arrivals into private guest suites.',
    category: 'Professional Interview',
    readingTime: '4 min read',
    publishedAt: 'October 2026',
    author: 'Guest Contributor — Designers Scribe (Sample)',
    coverImage: '/images/env-hospitality.jpg',
    excerpt:
      'Hospitality guests remember how a space made them feel in quiet moments. Thoughtful works on paper and intimate tonal studies transform guest rooms into genuine retreats.',
    body: [
      'While monumental lobby installations establish immediate brand presence, the true measure of a hospitality art program is felt inside the private suite.',
      'Pairing tactile works on cotton rag with restrained oak framing creates an atmosphere closer to a private collector’s residence than a commercial property.'
    ]
  }
];

export const SEED_APPLICATIONS: MembershipApplication[] = [
  {
    id: 'app-01',
    referenceId: 'SDA-APP-2026-1042',
    firstName: 'Jordan',
    lastName: 'Ellis',
    email: 'jordan@ellisdesignstudio.demo',
    phone: '+1 (312) 555-0172',
    country: 'United States',
    region: 'Illinois',
    city: 'Chicago',
    companyName: 'Ellis Design Studio',
    website: 'https://ellisdesignstudio.example',
    businessAddress: '218 W Superior Street, Floor 4, Chicago, IL 60654',
    businessPhone: '+1 (312) 555-0188',
    businessType: 'Architecture & Interiors Firm',
    yearsInOperation: '9 years',
    classification: 'Architect',
    qualifications: 'M.Arch, Illinois Institute of Technology',
    credentials: 'AIA, LEED AP',
    specializations: ['Commercial', 'Hospitality'],
    primaryMarket: 'United States Midwest',
    documentName: 'EllisDesign_AIA_Credentials_Sample.pdf',
    status: 'pending',
    submittedAt: '2026-12-01',
    internalNotes: 'Verified studio website and AIA credentials. Ready for membership committee review.'
  },
  {
    id: 'app-02',
    referenceId: 'SDA-APP-2026-1038',
    firstName: 'Elena',
    lastName: 'Rostova',
    email: 'elena@rostovainteriors.demo',
    phone: '+1 (310) 555-0134',
    country: 'United States',
    region: 'California',
    city: 'Los Angeles',
    companyName: 'Rostova Interior Architecture',
    website: 'https://rostovainteriors.example',
    businessAddress: '8440 Melrose Place, Los Angeles, CA 90069',
    businessPhone: '+1 (310) 555-0199',
    businessType: 'Residential Design Studio',
    yearsInOperation: '12 years',
    classification: 'Residential Design Professional',
    qualifications: 'BFA Interior Architecture',
    credentials: 'ASID Professional',
    specializations: ['Residential'],
    primaryMarket: 'West Coast & Mountain West',
    documentName: 'Rostova_Resale_Certificate_Sample.pdf',
    status: 'pending',
    submittedAt: '2026-12-05',
    internalNotes: 'Strong residential portfolio; high alignment with Heritage and Natural Forms collections.'
  },
  {
    id: 'app-03',
    referenceId: 'SDA-APP-2026-0984',
    firstName: 'Alexandra',
    lastName: 'Morgan',
    email: 'alexandra@morganinteriorstudio.demo',
    phone: '+1 (212) 555-0148',
    country: 'United States',
    region: 'New York',
    city: 'New York',
    companyName: 'Morgan Interior Studio',
    website: 'https://morganinteriorstudio.example',
    businessAddress: '412 Mercer Street, Suite 6B, New York, NY 10012',
    businessPhone: '+1 (212) 555-0190',
    businessType: 'Interior Design Studio',
    yearsInOperation: '11 years',
    classification: 'Interior Designer',
    qualifications: 'BFA Interior Design, Parsons',
    credentials: 'NCIDQ, ASID',
    specializations: ['Residential', 'Hospitality'],
    primaryMarket: 'North America & United Kingdom',
    documentName: 'MorganStudio_Credentials_Sample.pdf',
    status: 'approved',
    submittedAt: '2026-06-10',
    internalNotes: 'Approved at 35% professional trade privilege tier.'
  }
];

export const SEED_NOTIFICATIONS: NotificationItem[] = [
  {
    id: 'notif-1',
    title: 'New Artwork Introduced: Veil of Porcelain',
    message: 'Contemporary Expressions has been expanded with a new large-format linen and gesso work.',
    category: 'Collection',
    createdAt: '2026-12-07',
    read: false,
    link: '/portal/artwork/art-08'
  },
  {
    id: 'notif-2',
    title: 'Designers Scribe — Issue 04 Now Available',
    message: 'Read the winter digital edition and download the studio PDF in your Professional Resource Library.',
    category: 'Resource',
    createdAt: '2026-12-05',
    read: false,
    link: '/portal/resources'
  },
  {
    id: 'notif-3',
    title: 'Quotation Request Logged for Meridian Hospitality Suite',
    message: 'Your demonstration quotation request is under review by the Sheffield Advisory team.',
    category: 'Quotation',
    createdAt: '2026-12-02',
    read: false,
    link: '/portal/projects/proj-meridian'
  },
  {
    id: 'notif-4',
    title: 'Upcoming Live Webinar: Discover the World of Sheffield',
    message: 'Registration is open for our January curatorial and trade program overview session.',
    category: 'Education',
    createdAt: '2026-11-30',
    read: true,
    link: '/portal/education'
  },
  {
    id: 'notif-5',
    title: 'Professional Trade Privilege Confirmed (35%)',
    message: 'Your approved trade account status and 35% discount tier are active for demonstration browsing.',
    category: 'Membership',
    createdAt: '2026-11-18',
    read: true,
    link: '/portal/pricing'
  }
];

export const SEED_ORDERS: DemoOrder[] = [
  {
    id: 'ord-01',
    reference: 'WOO-SDA-2026-8841',
    date: '2026-11-12',
    projectName: 'The Kensington Residence',
    items: [
      {
        artworkTitle: 'Quiet Horizon II',
        dimensions: '40 × 54 in',
        framing: 'Antique Bronze Floater',
        quantity: 1,
        tradePrice: 2535
      }
    ],
    total: 2535,
    status: 'Completed',
    note: 'Demonstration order record. Production order history is retrieved from WooCommerce.'
  },
  {
    id: 'ord-02',
    reference: 'WOO-SDA-2026-8904',
    date: '2026-11-26',
    projectName: 'Meridian Hospitality Suite',
    items: [
      {
        artworkTitle: 'Mineral Drift I & II',
        dimensions: '28 × 38 in (Pair)',
        framing: 'Pale Natural Oak',
        quantity: 2,
        tradePrice: 2730
      }
    ],
    total: 5460,
    status: 'Shipped',
    note: 'Crated freight dispatched (sample demonstration status).'
  },
  {
    id: 'ord-03',
    reference: 'WOO-SDA-2026-8952',
    date: '2026-12-03',
    projectName: 'Westbrook Corporate Offices',
    items: [
      {
        artworkTitle: 'Equilibrium in Stone',
        dimensions: '48 × 48 in',
        framing: 'Deep Charcoal Floater',
        quantity: 1,
        tradePrice: 2990
      }
    ],
    total: 2990,
    status: 'Processing',
    note: 'In framing workshop (sample demonstration status).'
  }
];
