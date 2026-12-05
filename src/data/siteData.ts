import type { CapabilitySlug } from '../utils/router';
import type { SpareCatalogItem, SpareCategory } from '../utils/enquiry';

export interface HomeCapabilityCard {
  id: string;
  title: string;
  description: string;
  image: string;
  imageAlt: string;
  route: CapabilitySlug;
}

export interface ManufacturingHighlightItem {
  id: string;
  code: string;
  title: string;
  spec: string;
  detail: string;
}

export interface FacilityAreaItem {
  code: string;
  name: string;
  footprint: string;
  role: string;
  details: string[];
}

export interface FacilityActivityGroup {
  code: string;
  title: string;
  summary: string;
  items: string[];
}

export interface MachinerySpecRow {
  code: string;
  equipment: string;
  specification: string;
  application: string;
}

export interface ProcessStage {
  step: string;
  title: string;
  summary: string;
  activities: string[];
  deliverable: string;
}

export interface CertificateItem {
  id: string;
  certificateNo: string;
  title: string;
  authority: string;
  authorityLabel?: string;
  regulation: string;
  scope: string;
  pressureRating?: string;
  issueDate?: string;
  expiryDate?: string;
  validity: string;
  worksAddress: string;
  pdfHref?: string;
}

export interface BrochureItem {
  id: string;
  title: string;
  category: string;
  pdfHref: string;
}

export interface CapabilityBlock {
  code: string;
  title: string;
  summary: string;
  specs?: { label: string; value: string }[];
  points: string[];
  image?: string;
  imageAlt?: string;
}

export interface CapabilityPageData {
  slug: CapabilitySlug;
  navLabel: string;
  shortDesc: string;
  eyebrow: string;
  title: string;
  subtitle: string;
  heroImage: string;
  heroImageAlt: string;
  sustainabilityAccent?: boolean;
  keyFacts: { label: string; value: string }[];
  blocks: CapabilityBlock[];
  brochures: BrochureItem[];
  defaultEnquiryRequirement: string;
}

export const EBEC_COMPANY = {
  name: 'Efficient Boiler & Energy Consultants',
  shortName: 'EFFICIENT BOILER & ENERGY CONSULTANTS',
  acronym: 'EBEC',
  positioning:
    'Industrial EPC · Boiler Engineering · Manufacturing · Material Handling · Pollution Control',
  gstin: '36AVFPB8939F1ZH',
  emails: [
    'efficientenergy@ebec.co.in',
    'efficientenviro@ebec.co.in',
  ] as const,
  phones: [
    { display: '+91 92931 01807', href: 'tel:+919293101807' },
    { display: '+91 81436 92439', href: 'tel:+918143692439' },
  ] as const,
  team: [
    {
      name: 'Srujan Bhonagiri',
      role: 'Director',
      phones: [
        { display: '+91 92931 01807', href: 'tel:+919293101807' },
        { display: '+91 81436 92439', href: 'tel:+918143692439' },
      ],
    },
    {
      name: 'Ruban Regan Prabhudasan',
      role: 'Manager — Sales & Marketing',
      phones: [
        { display: '+91 89775 29777', href: 'tel:+918977529777' },
        { display: '+91 92931 01807', href: 'tel:+919293101807' },
      ],
    },
  ] as const,
  workshopAddress: {
    label: 'Manufacturing Works (Suryapet)',
    lines: [
      'Plot / Sy. No. 289, D.No. 12-107,',
      'Janagam X Road, Pillala Marri Village,',
      'Suryapet, Telangana – 508213.',
    ],
    mapsHref: 'https://www.google.com/maps?q=17.181571,79.603554',
  },
  headOfficeAddress: {
    label: 'Head Office',
    lines: [
      '1-7-125/10/2/2, Near Pratibha College,',
      '60 Feet Road, Suryapet, Telangana – 508213.',
    ],
  },
  erectionBaseAddress: {
    label: 'IBR Class-I Erection & Repair Base',
    lines: [
      'H.No. 1-9-61/32/2, Industrial Area Vijaya Colony,',
      'Solipet Village, Suryapet, Telangana – 508213.',
    ],
  },
  standards: ['IBR 1950', 'ASME Sec. VIII Div. 1', 'EN', 'DIN', 'IS 2285', 'IS 4049', 'ISO 9001:2015', 'ACGIH', 'CEMA'],
};

export const BROCHURE_LIBRARY: BrochureItem[] = [
  {
    id: 'ebec-brochure',
    title: 'Company Brochure — Boilers, Heaters & APC',
    category: 'Corporate & Boilers',
    pdfHref: '/assets/aistudio/EBEC_Brochure_85c0d11b.pdf',
  },
  {
    id: 'fuel-handling-pdf',
    title: 'Fuel & Material Handling Systems Catalogue',
    category: 'Fuel Handling',
    pdfHref: '/assets/aistudio/Fuel_handling_df090aac.pdf',
  },
  {
    id: 'ash-handling-pdf',
    title: 'Ash Handling & Pneumatic Conveying Catalogue',
    category: 'Ash Handling',
    pdfHref: '/assets/aistudio/Ash_Handling_00d8736d.pdf',
  },
  {
    id: 'apc-leaflet-pdf',
    title: 'ESP & Bag Filters Technical Leaflet',
    category: 'Air Pollution Control',
    pdfHref: '/assets/aistudio/Leaflet_V2_1dac44db.pdf',
  },
  {
    id: 'boiler-spares-pdf',
    title: 'Steam Boiler, TFH & Burner Spares Line Card',
    category: 'Industrial Spares',
    pdfHref: '/assets/aistudio/Boiler_spares_89f61a07.pdf',
  },
];

// All 8 capabilities displayed directly on the Homepage
export const HOME_CAPABILITY_CARDS: HomeCapabilityCard[] = [
  {
    id: 'boilers',
    title: 'Industrial Boilers & Power Systems',
    description: 'IBR & ASME process boilers (1–30 TPH), utility power boilers up to 200 TPH, and thermic fluid heaters.',
    image: '/assets/products/industrial-boiler-power.jpg',
    imageAlt: 'Modern industrial steam boiler plant and utility power generation house under daylight sky',
    route: '/capabilities/boilers',
  },
  {
    id: 'erection-shutdowns',
    title: 'Boiler Erection, Commissioning & Shutdowns',
    description:
      'Class-I boiler erection, commissioning, overhauls, and planned shutdown execution across 1 MW to 60 MW plants.',
    image: '/assets/products/boiler-erection-shutdown.jpg',
    imageAlt: 'Heavy crane lifting steel pressure parts during industrial boiler erection and shutdown execution',
    route: '/capabilities/erection-shutdowns',
  },
  {
    id: 'esp-apc',
    title: 'ESP & Pollution Control Systems',
    description: 'Electrostatic precipitators, internals, multi-dust cyclones, wet scrubbers, and balanced ID fans.',
    image: '/assets/products/esp-pollution-control.jpg',
    imageAlt: 'Industrial electrostatic precipitator casing, flue gas ducting, and exhaust stack installation',
    route: '/capabilities/esp-pollution-control',
  },
  {
    id: 'bag-filters',
    title: 'Bag Filter Systems',
    description: 'Pulse-jet baghouses, silo vent filters, high-temperature filter bags, cages, venturis, and pulse timers.',
    image: '/assets/products/bag-filter-house.jpg',
    imageAlt: 'Industrial pulse-jet bag filter house with hoppers, access platforms, and dust extraction ducting',
    route: '/capabilities/bag-filters',
  },
  {
    id: 'fuel-handling',
    title: 'Fuel Handling Systems',
    description: 'Belt conveyors up to 200 TPH, spreaders, crushers, vibrating screens, bucket elevators, and silos.',
    image: '/assets/products/fuel-handling-system.jpg',
    imageAlt: 'Enclosed inclined fuel handling belt conveyor galleries, steel transfer tower, and storage silos',
    route: '/capabilities/fuel-handling',
  },
  {
    id: 'ash-handling',
    title: 'Ash Handling Systems',
    description: 'Dense-phase and lean-phase pneumatic conveying, submerged bottom ash conveyors up to 650 °C, and conditioners.',
    image: '/assets/products/ash-handling-silos.jpg',
    imageAlt: 'Pneumatic fly ash storage silos and overhead stainless ash conveying pipelines',
    route: '/capabilities/ash-handling',
  },
  {
    id: 'ibr-piping',
    title: 'IBR & Non-IBR Piping',
    description: 'Class-I steam pipelines up to 125 kg/cm², 1D pipe bending, TIG/MIG/SMAW fabrication, and plant utility lines.',
    image: '/assets/products/ibr-steam-piping.jpg',
    imageAlt: 'Insulated high-pressure IBR steam pipelines, flanged isolation valves and headers',
    route: '/capabilities/ibr-piping',
  },
  {
    id: 'fabrication-epc',
    title: 'Industrial Fabrication & EPC',
    description: 'Heavy structural steelwork, Balance of Plant pressure vessels, tanks, and PCC/MCC/PLC/SCADA control panels.',
    image: '/assets/products/industrial-fabrication-epc.jpg',
    imageAlt: 'Heavy fabricated steel pressure vessels, tanks and structural Balance of Plant modules',
    route: '/capabilities/fabrication-epc',
  },
];

// 4 structured manufacturing capabilities highlighted on the Homepage (text & specifications only)
export const HOME_MANUFACTURING_CAPABILITIES: ManufacturingHighlightItem[] = [
  {
    id: 'covered-workshop',
    code: '01',
    title: 'Covered Fabrication Workshop',
    spec: 'Enclosed Precision Bay',
    detail:
      'All-weather indoor bay housing forming, bending, precision machining, multi-process welding stations, and pressure-part sub-assembly.',
  },
  {
    id: 'pipe-bending',
    code: '02',
    title: '1D Pipe Bending Facility',
    spec: 'Tight-Radius 1D Cold Bending',
    detail:
      'In-house 1D pipe bending station for boiler economizer, evaporator, water wall, and superheater coils as well as pre-fabricated IBR steam spools.',
  },
  {
    id: 'plate-rolling',
    code: '03',
    title: 'Plate Rolling — Up to 25 mm',
    spec: 'Pit-Mounted Hydraulic Rolling',
    detail:
      'Heavy-duty pit-mounted plate rolling machine beneath our outdoor overhead crane gantry for forming boiler shells, pressure drums, cylindrical ducts, hoppers, and silos.',
  },
  {
    id: 'acme-lathe',
    code: '04',
    title: 'ACME Heavy-Duty Lathe Machining',
    spec: 'Precision Cylindrical Turning',
    detail:
      'In-house machining center for precision turning, threading, and finishing of boiler nozzles, stub pipes, custom flanges, and wear sleeves.',
  },
];

export const WHY_EBEC_PILLARS = [
  {
    index: '01',
    title: 'Shutdown & Outage Readiness',
    summary:
      'Specialist erection and overhaul crews mobilised for time-critical boiler turnarounds, pressure-part replacements, and rapid plant recommissioning.',
  },
  {
    index: '02',
    title: 'Statutory Inspection Discipline',
    summary:
      'Documentation, Material Test Certificates, and stage-wise inspections managed end-to-end with the Directorate of Boilers under active ISO 9001:2015 processes.',
  },
  {
    index: '03',
    title: 'Direct Shop-to-Site Control',
    summary:
      'Pre-fabricating coils, spools, headers, and structural modules in-house reduces third-party delays and cuts on-site hot-work hours during outages.',
  },
  {
    index: '04',
    title: 'Single-Point EPC Accountability',
    summary:
      'One coordinated engineering team from design review and procurement through site erection, PLC/SCADA integration, and ongoing OEM spares support.',
  },
] as const;

// Structured workshop, yard, and stores architecture for /facility (text & specifications only)
export const FACILITY_WORKSHOP_AREAS: FacilityAreaItem[] = [
  {
    code: 'Zone 01',
    name: 'Covered Fabrication Workshop',
    footprint: '4,000 sq. ft.',
    role: 'Indoor precision forming, machining, welding & sub-assembly bay',
    details: [
      'Houses the 1D pipe bending machine, ACME heavy-duty lathe, pillar & magnetic drilling stations, and pipe cutting/beveling setups',
      'Supports parallel TIG, MIG, and SMAW welding bays and boiler pressure-part coil and header fabrication under covered shelter',
    ],
  },
  {
    code: 'Zone 02',
    name: 'Outdoor Fabrication & Material Handling Yard',
    footprint: '15,000 sq. ft.',
    role: 'Heavy plate rolling, EOT gantry crane handling & structural trial assembly',
    details: [
      'Equipped with pit-mounted hydraulic plate rolling (up to 25 mm thickness) directly beneath an overhead EOT crane gantry and chain pulley blocks',
      'Dedicated staging and trial assembly space for silos, bunkers, ducts, ESP/bag-filter hoppers, and Balance of Plant structural steelwork',
    ],
  },
  {
    code: 'Zone 03',
    name: 'Dedicated Material Store',
    footprint: 'Segregated Racked Bay',
    role: 'Traceable raw material storage linked to Material Test Certificates (MTCs)',
    details: [
      'Maintains segregated, heat-number traceable storage for IBR boiler plates, seamless tubes, forgings, flanges, valves, and mechanical spares',
      'Direct covered-apron access linking stored steel stock with indoor fabrication and outdoor gantry lifting lanes',
    ],
  },
  {
    code: 'Zone 04',
    name: 'Controlled Consumables Store',
    footprint: 'Controlled Inventory Room',
    role: 'Preserved welding electrodes, filler wires, abrasives & precision tooling',
    details: [
      'Dedicated store maintaining organized welding electrodes, TIG/MIG filler rods, cutting consumables, PPE, and machining tooling',
      'Supports controlled consumable issue aligned with welding bay procedures and statutory stage inspections',
    ],
  },
];

export const FACILITY_ACTIVITIES: FacilityActivityGroup[] = [
  {
    code: '01',
    title: 'Boiler Pressure Parts & Coil Fabrication',
    summary:
      'In-house pressure-part manufacturing executed under Telangana Boilers Department Registration TG/R-BM-01/2026.',
    items: [
      'Tight-radius 1D bending and assembly of water wall, bed, economizer, and superheater coils',
      'Steam drums, mud drums, headers, steam spools, and custom heat-exchanger tube bundles',
      'Tube expansion readiness for drums/headers and pre-fabricated high-pressure IBR pipe spools',
    ],
  },
  {
    code: '02',
    title: 'Heavy Plate Forming, Vessels & BOP Structures',
    summary:
      'Heavy-gauge rolling, hydraulic pressing, and structural pre-fabrication across indoor and outdoor work zones.',
    items: [
      'Cylindrical plate rolling up to 25 mm for boiler shells, pressure vessels, air receivers, and feedwater/blowdown tanks',
      'Hydraulic pressing and fabrication of ESP/bag-filter casings, hoppers, ducts, silos, bunkers, and chimneys',
      'Heavy structural steelwork, boiler support columns, pipe racks, stairs, and submerged bottom-ash troughs',
    ],
  },
  {
    code: '03',
    title: 'Precision Machining & Bore Preparation',
    summary:
      'Dedicated mechanical machining bays supporting tight-tolerance steam connections and bolted steel assemblies.',
    items: [
      'ACME lathe cylindrical turning, threading, and finishing for boiler nozzles, stub pipes, custom flanges, and wear sleeves',
      'Pillar and magnetic core drilling up to 100 mm diameter for header stubs, thick structural plates, and flanges',
      'Machine pipe cutting and uniform weld-edge beveling plus thermal gas profile cutting for thick carbon-steel plates',
    ],
  },
];

export const FACILITY_WELDING_INFRASTRUCTURE = {
  processes: [
    {
      name: 'TIG, MIG & SMAW Multi-Process Bays',
      detail:
        'Multi-process welding infrastructure supporting shop pressure-part fabrication and heavy structural steelwork in accordance with applicable project requirements.',
    },
    {
      name: 'Shop & Field Execution Teams',
      detail:
        'Dedicated fabrication welders and mechanical supervisors supporting registered manufacturing (TG/R-BM-01/2026) and IBR Class-I site erection (TG/BE-37/2025).',
    },
    {
      name: 'Machine Edge Preparation',
      detail:
        'Pipe cutting and beveling machines preparing consistent weld-edge bevel geometry for boiler tube and steam pipe joints.',
    },
  ],
  qualityControls: [
    'Heat-number identification and Material Test Certificate (MTC) checks prior to fabrication release',
    'Stage-wise dimensional inspection, fit-up clearance, and non-destructive testing (NDT) coordination where specified',
    'Statutory witness inspection readiness under Telangana Boilers Department Registration TG/R-BM-01/2026',
    'Quality Management System alignment certified to ISO 9001:2015 (Certificate No. 0930Q642726)',
  ],
} as const;

export const FACILITY_MACHINERY_SCHEDULE: MachinerySpecRow[] = [
  {
    code: 'EQ-01',
    equipment: '1D Pipe Bending Facility',
    specification: 'Tight-radius 1D pipe bending',
    application: 'Economizer, evaporator, superheater coils & IBR steam piping bends',
  },
  {
    code: 'EQ-02',
    equipment: 'Pit-Mounted Plate Rolling Machine',
    specification: 'Up to 25 mm plate thickness',
    application: 'Boiler shells, pressure drums, cylindrical ducts, silos & BOP vessels',
  },
  {
    code: 'EQ-03',
    equipment: 'Hydraulic Presses & Plate Bending Machines',
    specification: 'Heavy-duty hydraulic forming',
    application: 'ESP hoppers, structural gussets, transition pieces & plate profiling',
  },
  {
    code: 'EQ-04',
    equipment: 'MIG, TIG & SMAW Welding Facilities',
    specification: 'Multi-process shop welding bays',
    application: 'Pressure-part fabrication, steam spools up to 125 kg/cm² & heavy structures',
  },
  {
    code: 'EQ-05',
    equipment: 'Pipe Cutting & Beveling Machines',
    specification: 'Machine-finished weld-edge prep',
    application: 'Consistent bevel geometry for boiler tube & steam pipe weld joints',
  },
  {
    code: 'EQ-06',
    equipment: 'Gas Cutting Equipment',
    specification: 'Heavy plate thermal profile cutting',
    application: 'Thick carbon steel plate sizing, beveling & structural member prep',
  },
  {
    code: 'EQ-07',
    equipment: 'ACME Lathe Machines',
    specification: 'Precision cylindrical machining',
    application: 'Boiler nozzles, stubs, flanges, threaded fittings & custom components',
  },
  {
    code: 'EQ-08',
    equipment: 'Magnetic & Pillar Drilling Machines',
    specification: 'Up to 100 mm bore diameter',
    application: 'Heavy structural flanges, header stub holes & bolted steel assemblies',
  },
  {
    code: 'EQ-09',
    equipment: 'Tube Expansion & Material Handling',
    specification: 'Tube expanders, EOT gantry & chain pulley blocks',
    application: 'Drum/header tube expansion and heavy lift staging across 19,000 sq. ft. work zones',
  },
];

export const PROCESS_STAGES: ProcessStage[] = [
  {
    step: '01',
    title: 'Engineering & Design Coordination',
    summary:
      'Thermal sizing, pressure-part layout review, and engineering drawing coordination aligned with applicable project standards including IBR 1950, ASME, EN, DIN, IS, ACGIH, and CEMA.',
    activities: [
      'Review of plant operating parameters, fuel characteristics, and site tie-in interfaces',
      'Preparation of General Arrangement drawings, piping isometrics, and structural load coordination',
      'Compilation of engineering documentation and IBR drawing packages for client review and statutory submission',
    ],
    deliverable: 'GA drawings, piping isometrics & IBR submission dossier',
  },
  {
    step: '02',
    title: 'Procurement & Vendor Management',
    summary:
      'Coordinated procurement of boiler tubes, plates, forgings, mountings, burners, valves, wear-resistant ash bends, and instrumentation aligned with project specifications.',
    activities: [
      'Incoming material checks, Material Test Certificate (MTC) review, and heat-number verification where specified',
      'Receiving and segregated storage inside dedicated Material & Consumables Stores',
      'Procurement scheduling aligned with fabrication milestones and plant shutdown windows',
    ],
    deliverable: 'Material receiving records & MTC documentation checklist',
  },
  {
    step: '03',
    title: 'Manufacturing & Fabrication',
    summary:
      'In-house forming, 1D pipe bending, plate rolling up to 25 mm, ACME lathe machining, drilling up to 100 mm, and TIG/MIG/SMAW fabrication at our 1-acre Suryapet works.',
    activities: [
      'Shop fabrication of pressure coils, headers, steam spools, hoppers, ducts, and silos',
      'Coordinated covered-bay precision fabrication and outdoor yard structural trial assembly',
      'Machine pipe beveling and controlled welding consumable storage supporting project weld procedures',
    ],
    deliverable: 'Fabricated coils, spools, vessels & structural modules',
  },
  {
    step: '04',
    title: 'Quality Control & Inspection',
    summary:
      'Stage-wise dimensional inspection, non-destructive testing (NDT) coordination where specified, and statutory witness inspection preparation under Directorate of Boilers quality procedures.',
    activities: [
      'Raw material identification, fit-up inspection, and visual or project-specified NDT coordination',
      'Preparation for Telangana Boilers Department statutory stage inspections and hydro-testing',
      'Final dimensional verification, surface protection, and dispatch documentation release',
    ],
    deliverable: 'Dimensional inspection logs, NDT coordination & QC dossier',
  },
  {
    step: '05',
    title: 'Site Installation & Erection',
    summary:
      'Field mechanical erection of boilers, high-pressure steam piping up to 125 kg/cm², and Balance of Plant systems executed under IBR Class-I Contractor Registration TG/BE-37/2025.',
    activities: [
      'Heavy rigging, boiler pressure-part erection, structural alignment, and tube expansion',
      'IBR & Non-IBR steam line erection, pipe supports, expansion bellows, and hydro-test preparation',
      'Installation of ESP, bag filter, fuel handling, ash handling, and PLC/SCADA field panels',
    ],
    deliverable: 'Mechanical completion records & hydro-test witness documentation',
  },
  {
    step: '06',
    title: 'Testing & Commissioning',
    summary:
      'Coordinated plant trials, instrumentation loop checks, operating parameter verification, operator handover, and ongoing shutdown or industrial spares support.',
    activities: [
      'Cold trials, refractory dry-out coordination, line flushing readiness, and safety valve checks',
      'PLC/SCADA interlock verification, instrument calibration checks, and operational tuning',
      'Handover documentation compilation, operator familiarization, and AMC/spares readiness',
    ],
    deliverable: 'Commissioning handover dossier & spares support transition',
  },
];

export const OFFICIAL_CERTIFICATES: CertificateItem[] = [
  {
    id: 'ibr-class-1-erector',
    certificateNo: 'TG/BE-37/2025',
    title: 'IBR Class-I Boiler Erector & Repairer Recognition',
    authority: 'Director of Boilers, Government of Telangana',
    regulation: 'Indian Boiler Regulations, 1950',
    scope:
      'Recognised as Class-I Boiler Erector & Repairer for boilers, economizers, and high-pressure steam pipelines.',
    pressureRating: 'Up to 125 kg/cm²',
    validity: '29 December 2025 to 28 December 2027',
    worksAddress: 'H.No. 1-9-61/32/2, Industrial Area Vijaya Colony, Solipet Village, Suryapet – 508213',
    pdfHref: '/assets/aistudio/IBR_Class_I_certificate_EBEC_348904c6.pdf',
  },
  {
    id: 'ibr-boiler-manufacturer',
    certificateNo: 'TG/R-BM-01/2026',
    title: 'IBR Boiler & Boiler Components Manufacturing Registration',
    authority: 'Director of Boilers, Government of Telangana',
    regulation: 'Indian Boiler Regulations, 1950',
    scope:
      'Registered Manufacturer of Boilers and Boiler Components with approved Quality Management System and statutory stage inspection.',
    validity: '24 September 2026 to 23 September 2028',
    worksAddress: 'Plot / Sy. No. 289, D.No. 12-107, Janagam X Road, Pillala Marri Village, Suryapet – 508213',
    pdfHref: '/assets/aistudio/Boiler_Manufacturing__c619afca.pdf',
  },
  {
    id: 'iso-9001-2015',
    certificateNo: '0930Q642726',
    title: 'ISO 9001:2015 Quality Management System',
    authority: 'Toris Management Pvt. Ltd.',
    authorityLabel: 'Certification Body',
    regulation: 'ISO 9001:2015 · IAF & EGAC Accredited (CAB #012319A)',
    scope:
      'Design, manufacturing, supply and service of equipments: Boilers, FHS, AHS, Potable WTP, Spare Parts; trading of ESPs, Bag Filters, Rice Mills Products, Feed Mills & Servicing of Turbines.',
    issueDate: '30 September 2026',
    expiryDate: '29 September 2029',
    validity: '30 September 2026 to 29 September 2029',
    worksAddress: 'H.No. 12-107, Gandhi Nagar, Suryapet Rural, Telangana – 508213, India',
    pdfHref: '/assets/aistudio/ISO_EFFICIENT_BOILER___ENERGY_CONSULTANTS_c7321c4c.pdf',
  },
];

export const INDUSTRIES_SERVED = [
  'Thermal Power Plants (1–60 MW)',
  'Cement Plants',
  'Sugar Mills',
  'Steel & Sponge Iron',
  'Rice Mills',
  'Biomass & Agro Processing',
  'Chemicals & Fertilizers',
  'Mining & Coal Washeries',
  'Food, Feed & Process Industries',
] as const;

export const OEM_COMPATIBLE_MAKES = [
  'Thermax',
  'Forbes Marshall',
  'Cheema',
  'Maxima',
  'Nestler',
  'IAEC',
  'Wester Works',
  'Kesselpac',
  'Riello',
  'Bentone',
  'Ecoflame',
  'Weishaupt',
  'Nu-Way',
  'Oertli',
  'Baltur',
  'Klockner',
] as const;

export const SPARE_CATEGORIES: ('All' | SpareCategory)[] = [
  'All',
  'Boiler Pressure Parts',
  'Non-Pressure Parts',
  'Fuel Handling Components',
  'Ash Handling Components',
  'Industrial Boiler & Burner Spares',
];

export const SPARES_CATALOG: SpareCatalogItem[] = [
  {
    srNo: '01',
    equipment: 'Steam Drums, Mud Drums & Headers',
    makesAndSpecs:
      'IBR-manufactured boiler drums, water wall headers, economizer & superheater headers fabricated under Certificate TG/R-BM-01/2026',
    category: 'Boiler Pressure Parts',
  },
  {
    srNo: '02',
    equipment: 'Water Walls, Bed, Economizer & Superheater Coils',
    makesAndSpecs:
      'In-house 1D bent boiler tubes, membrane panels, evaporator banks, primary & secondary superheater coils, and stub pipes',
    category: 'Boiler Pressure Parts',
  },
  {
    srNo: '03',
    equipment: 'IBR Steam Piping Spools & Mountings',
    makesAndSpecs:
      'High-pressure steam spools up to 125 kg/cm², Mobrey level controls, blowdown, feed check, safety & NRV valves, fusible plugs, gauge glasses',
    category: 'Boiler Pressure Parts',
  },
  {
    srNo: '04',
    equipment: 'ESP Internals, Electrodes & Rapping Spares',
    makesAndSpecs:
      'Emitting & collecting electrodes, GD screens, rapping shafts/hammers, rapper row/column cards, insulator & hopper heaters, ZSS/level switches',
    category: 'Non-Pressure Parts',
  },
  {
    srNo: '05',
    equipment: 'Bag Filter Bags, Cages & Pulse Valves',
    makesAndSpecs:
      'High-temperature filter bags, cages with venturis, diaphragm pulse valves, sequential timer cards, DP switches, pneumatic cylinders',
    category: 'Non-Pressure Parts',
  },
  {
    srNo: '06',
    equipment: 'Casings, Ducts, Bellows & Gaskets',
    makesAndSpecs:
      'Fabricated flue gas ducts, hoppers, metallic expansion bellows, man-hole & mud-hole gaskets, flexible metallic hoses, ID fan impellers',
    category: 'Non-Pressure Parts',
  },
  {
    srNo: '07',
    equipment: 'Belt Conveyor Rollers, Idlers & Pulleys',
    makesAndSpecs:
      'Carrying/return idlers, head/tail pulleys, diverting gates, and replacement spares for 400–2,000 mm belt conveyors (up to 200 TPH)',
    category: 'Fuel Handling Components',
  },
  {
    srNo: '08',
    equipment: 'Crusher Hammers, High-Manganese Liners & Screen Meshes',
    makesAndSpecs:
      'Swing hammer crusher beaters, special-grade manganese side liners, heavy bearings, vibrating screen decks & water spray bars',
    category: 'Fuel Handling Components',
  },
  {
    srNo: '09',
    equipment: 'Fuel Spreaders, Screw Flights & Rotary Feeders',
    makesAndSpecs:
      'Coal & agro-fuel spreader assemblies (3 TPH & 6 TPH), standard & water-jacketed screw shafts, 6"–16" rotary airlock valves (RALV)',
    category: 'Fuel Handling Components',
  },
  {
    srNo: '10',
    equipment: 'Dome Valves, Inflatable Seals & Pneumatic Vessels',
    makesAndSpecs:
      'C.I. dense-phase conveying vessels, dome valve assemblies, inflatable silicon seals, knife gate, slide gate, butterfly & ball valves',
    category: 'Ash Handling Components',
  },
  {
    srNo: '11',
    equipment: 'Wear-Resistant Ash Conveying Bends & Air Slides',
    makesAndSpecs:
      'Cast basalt, alumina ceramic, CBC/DRC & ACI/NH wear-resistant bends, fluidizing air slides, silo vent filters, ash conditioner paddles',
    category: 'Ash Handling Components',
  },
  {
    srNo: '12',
    equipment: 'Burners, Nozzles, Ignition & Flame Detectors',
    makesAndSpecs:
      'Monarch/Danfoss/CBM nozzles, Cumituff/Lodge/Beru electrodes, NEC/Danfoss/Siemens transformers, Satronic/Siemens/Riello photocells & UV sensors',
    category: 'Industrial Boiler & Burner Spares',
  },
  {
    srNo: '13',
    equipment: 'Fuel Oil Pumps, Filters & Industrial Heaters',
    makesAndSpecs:
      'Suntec/Prakash/Star/Filco fuel oil pumps, duplex/simplex/auto-clean filters, gas filters, immersion/porcelain/air heaters, heating & pumping units',
    category: 'Industrial Boiler & Burner Spares',
  },
  {
    srNo: '14',
    equipment: 'Solenoid Valves, Pressure Switches & Actuators',
    makesAndSpecs:
      'Avcon/Danfoss/Brahma/Parker solenoid valves, Dungs gas multi-blocks, Danfoss/Indfoss/Trafag/Honeywell pressure switches, Siemens/Honeywell sequence controllers & actuators',
    category: 'Industrial Boiler & Burner Spares',
  },
  {
    srNo: '15',
    equipment: 'Temperature Controllers, Transmitters & Panels',
    makesAndSpecs:
      'Wika/Fuji/Radix/Select controllers, PT-100/PT-1000 RTDs, O2 analyzers, flow/draft/pressure transmitters, auto blowdown systems, PCC/MCC/VFD/PLC/SCADA panels',
    category: 'Industrial Boiler & Burner Spares',
  },
];

export const ENQUIRY_REQUIREMENTS = [
  'Industrial Boilers & Power Systems',
  'Boiler Erection, Commissioning & Shutdown Services',
  'ESP & Pollution Control Systems',
  'Bag Filter Systems',
  'Ash Handling Systems',
  'Fuel Handling Systems',
  'IBR & Non-IBR Piping',
  'Industrial Fabrication & EPC',
  'Industrial Boiler & Plant Spares',
  'Vendor Registration & Facility Visit',
] as const;

export const CAPABILITY_SLUGS: CapabilitySlug[] = [
  '/capabilities/boilers',
  '/capabilities/erection-shutdowns',
  '/capabilities/esp-pollution-control',
  '/capabilities/bag-filters',
  '/capabilities/ash-handling',
  '/capabilities/fuel-handling',
  '/capabilities/ibr-piping',
  '/capabilities/fabrication-epc',
];

export const CAPABILITY_PAGES: Record<CapabilitySlug, CapabilityPageData> = {
  '/capabilities/boilers': {
    slug: '/capabilities/boilers',
    navLabel: 'Industrial Boilers & Power Systems',
    shortDesc: 'Process boilers (1–30 TPH), utility boilers up to 200 TPH & TFH',
    eyebrow: 'Capabilities · Thermal & Steam Generation',
    title: 'Industrial Boilers & Power Systems',
    subtitle:
      'IBR and ASME industrial process boilers, EFFI HUSK biomass units, high-pressure power boilers up to 200 TPH, thermic fluid heaters, and condensate recovery systems.',
    heroImage: '/assets/products/industrial-boiler-power.jpg',
    heroImageAlt: 'Modern industrial steam boiler plant and utility power generation house under daylight sky',
    keyFacts: [
      { label: 'Process Boilers', value: '1 – 30 TPH' },
      { label: 'Utility Power Boilers', value: 'Up to 200 TPH' },
      { label: 'Steam Pressure', value: 'Up to 110 kg/cm²' },
      { label: 'Thermic Fluid Heaters', value: '0.1 – 12 Mn Kcal' },
    ],
    blocks: [
      {
        code: '01',
        title: 'Oil & Gas-Fired Process Boilers',
        summary:
          'High-efficiency packaged steam boilers engineered to IBR and ASME codes for food processing, chemicals, pharmaceuticals, and industrial utilities.',
        specs: [
          { label: 'Capacity', value: '1 – 25 TPH' },
          { label: 'Pressure', value: '10.54 – 17.5 kg/cm²(g)' },
          { label: 'Efficiency', value: '88% (±2%) on NCV' },
          { label: 'Design Code', value: 'IBR & ASME' },
        ],
        points: [
          'Compatible with Diesel, LDO, FO, Natural Gas, Biogas, LPG, and dual-fuel firing',
          'Automated burner safety interlocks, feedwater regulation, and compact skid footprint',
        ],
      },
      {
        code: '02',
        title: 'Husk & Biomass-Fired Boilers (EFFI HUSK)',
        summary:
          'Dedicated agro-fuel steam boilers optimized for rice husk and regional agricultural biomass across auto rice mills and feed mills.',
        specs: [
          { label: 'Capacity', value: '1 – 6 TPH' },
          { label: 'Pressure', value: '10.54 – 21 kg/cm²' },
          { label: 'Efficiency', value: '74% (±2%) overall' },
          { label: 'Design Code', value: 'IBR' },
        ],
        points: [
          'Reliable combustion of rice husk and agricultural biomass wastes',
          'Engineered for low operating cost and straightforward ash extraction',
        ],
      },
      {
        code: '03',
        title: 'Coal & Biomass-Fired Process Boilers',
        summary:
          'Heavy-duty solid-fuel industrial steam boilers with flexible combustor architectures and full balance-of-boiler supply.',
        specs: [
          { label: 'Capacity', value: '5 – 30 TPH' },
          { label: 'Pressure', value: '10.54 – 32 kg/cm²' },
          { label: 'Fuels', value: 'Coal & Biomass' },
          { label: 'Design Code', value: 'IBR & ASME' },
        ],
        points: [
          'Combustor options: AFBC, CFBC, Travelling, Reciprocating, Vibrating, Dumping & Pin Hole Grate',
          'Complete supply of pressure parts, firing equipment, piping, and instrumentation',
        ],
      },
      {
        code: '04',
        title: 'Utility Power Boilers, Thermic Fluid Heaters & Condensate Recovery',
        summary:
          'High-pressure superheated steam generators for thermal and captive power plants alongside indirect process heating and flash steam recovery.',
        specs: [
          { label: 'Power Boilers', value: 'Up to 200 TPH / 110 kg/cm²' },
          { label: 'Steam Temp', value: '520 ± 5 °C' },
          { label: 'TFH Temp', value: 'Up to 350 °C' },
          { label: 'Vessel Code', value: 'IBR · ASME Sec. VIII Div. 1' },
        ],
        points: [
          'Fires Coal, Biomass, Industrial Waste, and Municipal Waste with in-house pressure part manufacturing',
          'Closed-loop Condensate Recovery Systems (zero moving parts steam-operated PD pump) & Flash Vessels',
        ],
        image: '/assets/products/power-boiler-house.jpg',
        imageAlt: 'Industrial utility power boiler plant structure and fuel conveyor',
      },
    ],
    brochures: [BROCHURE_LIBRARY[0], BROCHURE_LIBRARY[4]],
    defaultEnquiryRequirement: 'Industrial Boilers & Power Systems',
  },

  '/capabilities/erection-shutdowns': {
    slug: '/capabilities/erection-shutdowns',
    navLabel: 'Boiler Erection, Commissioning & Shutdowns',
    shortDesc: 'Class-I IBR erection, 1–60 MW plant shutdowns, audits & AMC',
    eyebrow: 'Capabilities · Field Execution & Outages',
    title: 'Boiler Erection, Commissioning & Shutdown Services',
    subtitle:
      'Turnkey mechanical erection, commissioning, planned overhauls, emergency outage recovery, and preventive AMC backed by Telangana IBR Class-I Licence TG/BE-37/2025.',
    heroImage: '/assets/products/boiler-erection-shutdown.jpg',
    heroImageAlt: 'Heavy crane lifting steel pressure parts during industrial boiler erection and shutdown execution',
    keyFacts: [
      { label: 'Execution Scope', value: 'Turnkey & Outages' },
      { label: 'Plant Capacity Range', value: '1 MW – 60 MW' },
      { label: 'IBR Class-I Rating', value: 'Up to 125 kg/cm²' },
      { label: 'Leadership Experience', value: '18+ Years' },
    ],
    blocks: [
      {
        code: '01',
        title: 'Turnkey Boiler Erection & Commissioning',
        summary:
          'Complete site mechanical erection of industrial and utility boilers, pressure parts, drums, water walls, economizers, superheaters, and firing systems.',
        points: [
          'Executed under IBR Class-I Contractor Registration TG/BE-37/2025 by dedicated erection and welding teams',
          'Tube expansion, precision alignment, hydro-test readiness, steam blowing, and light-up support',
        ],
      },
      {
        code: '02',
        title: '1 MW – 60 MW Power Plant Shutdown & Overhaul Services',
        summary:
          'Time-critical planned annual overhauls and forced outage recovery with pre-fabricated replacement coils and headers prepared in advance at our Suryapet works.',
        points: [
          'Structured shutdown execution and critical-path scheduling across captive and utility power plants',
          'Pressure-part tube/coil replacement, header rectification, APH/economizer retrofits, and NDT coordination',
        ],
      },
      {
        code: '03',
        title: 'Efficiency Testing, Troubleshooting, O&M & AMC',
        summary:
          'Structured engineering diagnostics, performance enhancement, and Annual Maintenance Contracts covering boilers, pollution control, and bulk handling.',
        points: [
          'Boiler thermal efficiency testing, coal analysis, and boiler/ESP safety audits',
          'Dedicated AMC programs, hands-on operator training, and plant troubleshooting',
        ],
      },
    ],
    brochures: [BROCHURE_LIBRARY[0], BROCHURE_LIBRARY[2]],
    defaultEnquiryRequirement: 'Boiler Erection, Commissioning & Shutdown Services',
  },

  '/capabilities/esp-pollution-control': {
    slug: '/capabilities/esp-pollution-control',
    navLabel: 'ESP & Pollution Control Systems',
    shortDesc: 'Electrostatic precipitators, internals, wet scrubbers & ID fans',
    eyebrow: 'Capabilities · Clean Air & Emission Control',
    title: 'ESP & Pollution Control Systems',
    subtitle:
      'Electrostatic precipitator engineering, rehabilitation, internal components, multi-dust cyclones, wet scrubbers, and induced draft fans built to IS, ASME, and ACGIH standards.',
    heroImage: '/assets/products/esp-pollution-control.jpg',
    heroImageAlt: 'Industrial electrostatic precipitator casing, flue gas ducting, and exhaust stack installation',
    sustainabilityAccent: true,
    keyFacts: [
      { label: 'Core Systems', value: 'ESP · MDC · Scrubbers' },
      { label: 'Air Movers', value: 'Balanced ID Fans' },
      { label: 'Design Standards', value: 'IS 2285 · IS 4049 · ACGIH' },
      { label: 'Service Scope', value: 'Supply · Retrofit · Audits' },
    ],
    blocks: [
      {
        code: '01',
        title: 'Electrostatic Precipitators (ESP) & Mechanical Internals',
        summary:
          'Turnkey ESP fabrication, internal rehabilitation, casing repair, and precision-aligned mechanical spare assemblies for sustained particulate collection.',
        specs: [
          { label: 'Electrodes', value: 'Emitting & Collecting' },
          { label: 'Rapping', value: 'Shafts, Hammers, Controls' },
          { label: 'Heating', value: 'Insulator & Hopper Pads' },
          { label: 'Standards', value: 'IS 2285 · IS 4049' },
        ],
        points: [
          'Collecting plates, emitting electrodes, GD screens, rapping mechanisms, and support insulators',
          'Air-load testing, electrode re-alignment, hopper heater servicing, and ESP safety audits',
        ],
      },
      {
        code: '02',
        title: 'ESP Electrical, Instrumentation & Auxiliary Systems',
        summary:
          'Complete electrical and control spare kits keeping ESP fields energized and hoppers free-flowing during continuous plant operation.',
        points: [
          'Rapper row & column control cards, hopper vibrators, and pneumatic controllers',
          'RTDs, hopper level switches, zero speed switches (ZSS), limit switches, and pressure switches',
        ],
      },
      {
        code: '03',
        title: 'Dust Extraction, Multi-Cyclones, Wet Scrubbers & ID Fans',
        summary:
          'Plant-wide fugitive dust extraction systems and precision-balanced direct-drive ID fan blowers fabricated in carbon steel and specialty alloys.',
        points: [
          'Multi-dust cyclones (MDC), wet scrubbers, and hood/ducting networks for crushers and transfer points',
          'Vibration-free ID fan blowers engineered for high-temperature boiler flue gas duty',
        ],
        image: '/assets/products/industrial-id-fan.jpg',
        imageAlt: 'Precision-balanced industrial induced draft fan blower assembly',
      },
    ],
    brochures: [BROCHURE_LIBRARY[3], BROCHURE_LIBRARY[0]],
    defaultEnquiryRequirement: 'ESP & Pollution Control Systems',
  },

  '/capabilities/bag-filters': {
    slug: '/capabilities/bag-filters',
    navLabel: 'Bag Filter Systems',
    shortDesc: 'Pulse-jet baghouses, filter bags, cages, venturis & timers',
    eyebrow: 'Capabilities · Industrial Flue-Gas Filtration',
    title: 'Bag Filter Systems',
    subtitle:
      'Pulse-jet bag filter housings, silo vent filters, replacement filter media, cages with venturis, and automated pulse-cleaning instrumentation.',
    heroImage: '/assets/products/bag-filter-house.jpg',
    heroImageAlt: 'Industrial pulse-jet bag filter house with hoppers, access platforms, and dust extraction ducting',
    sustainabilityAccent: true,
    keyFacts: [
      { label: 'Filtration Type', value: 'Pulse-Jet Baghouses' },
      { label: 'Cleaning System', value: 'Pulse Valves & Timers' },
      { label: 'Discharge', value: 'Rotary Airlock Valves' },
      { label: 'Applications', value: 'Boilers · Silos · Crushers' },
    ],
    blocks: [
      {
        code: '01',
        title: 'Pulse-Jet Baghouse Engineering & In-House Fabrication',
        summary:
          'Custom-sized pulse-jet bag filter casings, tube sheets, hoppers, and silo vent filters fabricated in-house at our Suryapet works for boiler flue gas and bulk process dust control.',
        specs: [
          { label: 'Architecture', value: 'Pulse-Jet Baghouses' },
          { label: 'Core Fabrication', value: 'Casings, Hoppers, Tube Sheets' },
          { label: 'Silo Venting', value: 'Ash & Raw Material Silos' },
          { label: 'Design Standards', value: 'IS 2285 · IS 4049 · ACGIH' },
        ],
        points: [
          'Turnkey engineering, heavy plate fabrication, site erection, ducting tie-ins, and commissioning',
          'Engineered for low differential pressure drop, straightforward bag access, and sustained emission control',
        ],
        image: '/assets/aistudio/04_Fabrication_Workshop_Interior_722ffe81.jpg',
        imageAlt: 'EBEC 4,000 sq. ft. covered fabrication bay supporting dust collector and hopper fabrication',
      },
      {
        code: '02',
        title: 'Filter Media, Cages with Venturis & Pneumatic Cleaning Spares',
        summary:
          'Matched replacement filtration consumables, pneumatic pulsing hardware, and control components supporting continuous high-temperature operation.',
        specs: [
          { label: 'Filter Media', value: 'High-Temp Filter Bags' },
          { label: 'Cage Assembly', value: 'Cages with Venturis' },
          { label: 'Pneumatics', value: 'Diaphragm Pulse Valves' },
          { label: 'Instrumentation', value: 'Sequential Timers & DP Switches' },
        ],
        points: [
          'High-temperature filter bags, cages with venturis, diaphragm pulse valves, solenoid coils, and pneumatic cylinders',
          'Sequential timer cards, differential pressure (DP) switches, and RTD temperature monitoring probes',
        ],
      },
      {
        code: '03',
        title: 'Ash Discharge, Ducting Integration & Scheduled Baghouse Service',
        summary:
          'Complete Balance of Plant dust-collection tie-ins covering boiler flue gas ducts, rotary airlock discharge, and planned outage bag change-outs.',
        points: [
          'Heavy-duty rotary airlock valves (6"–16" Sq. / Round), knife gate isolation valves, and pneumatic ash conveying hopper interfaces',
          'Shutdown filter-bag replacement, cage inspection, differential pressure balancing, and fugitive dust extraction ducting for crushers and conveyors',
        ],
      },
    ],
    brochures: [BROCHURE_LIBRARY[3], BROCHURE_LIBRARY[2]],
    defaultEnquiryRequirement: 'Bag Filter Systems',
  },

  '/capabilities/ash-handling': {
    slug: '/capabilities/ash-handling',
    navLabel: 'Ash Handling Systems',
    shortDesc: 'Dense/lean pneumatic conveying, submerged SBC, dome valves & silos',
    eyebrow: 'Capabilities · Pneumatic & Mechanical Ash',
    title: 'Ash Handling Systems',
    subtitle:
      'Concept-to-commissioning dense-phase and lean-phase pneumatic conveying, submerged bottom ash conveyors up to 650 °C, ash conditioners, and wear-resistant pipelines.',
    heroImage: '/assets/products/ash-handling-silos.jpg',
    heroImageAlt: 'Pneumatic fly ash storage silos and overhead stainless ash conveying pipelines',
    keyFacts: [
      { label: 'Pneumatic Modes', value: 'Dense & Lean Phase' },
      { label: 'Bottom Ash SBC', value: 'Up to 650 °C' },
      { label: 'Wear Linings', value: 'Basalt · Ceramic · ACI' },
      { label: 'Automation', value: 'PLC · SCADA · Pneumatic' },
    ],
    blocks: [
      {
        code: '01',
        title: 'Dense-Phase & Lean-Phase Pneumatic Conveying Systems',
        summary:
          'Dust-free fly ash and bed-ash conveying from ESP, bag filter, APH, and economizer hoppers directly to ash storage silos.',
        specs: [
          { label: 'Vessels', value: 'C.I. Pneumatic Vessels' },
          { label: 'Sealing', value: 'Dome Valves + Silicon Seals' },
          { label: 'Bends', value: 'Basalt / Ceramic / ACI' },
          { label: 'Controls', value: 'PLC & Pneumatic Panels' },
        ],
        points: [
          'Pneumatic conveying vessels, air receiver tanks, dome valves, and expansion bellows',
          'Wear-resistant alumina ceramic, cast basalt, CBC/DRC, and ACI/NH pipeline bends',
        ],
        image: '/assets/products/ash-conveying-bends.jpg',
        imageAlt: 'Cast wear-resistant bends for pneumatic ash conveying pipelines',
      },
      {
        code: '02',
        title: 'Mechanical & Submerged Bottom Ash Conveyors (SBC)',
        summary:
          'Continuous mechanical extraction engineered for high-temperature glowing bottom ash and coarse ash transfer.',
        specs: [
          { label: 'Ash Temp', value: 'Up to 650 °C' },
          { label: 'Belt Widths', value: '500 mm & 900 mm' },
          { label: 'Conveyors', value: 'Screw & Bucket Elevators' },
          { label: 'Fluidizing', value: 'Air Slides & Chutes' },
        ],
        points: [
          'Heavy fabricated submerged ash conveyor troughs with water-seal quenching and abrasion liners',
          'Mechanical screw conveyors, air slides, and centrifugal bucket elevators',
        ],
        image: '/assets/products/submerged-ash-conveyor.jpg',
        imageAlt: 'Fabricated heavy steel submerged ash conveyor trough',
      },
      {
        code: '03',
        title: 'Ash Silos, Conditioners, Valves & Handling Spares',
        summary:
          'Integrated ash storage, dust-free moistening, telescopic bulker unloading, and complete isolation valve packages.',
        points: [
          'Ash silos, silo vent filters, pressure relief valves, ash conditioners, and telescopic unloading chutes',
          'Rotary airlock valves, knife gate, slide gate, butterfly & ball valves, and full wear spares',
        ],
      },
    ],
    brochures: [BROCHURE_LIBRARY[2], BROCHURE_LIBRARY[1]],
    defaultEnquiryRequirement: 'Ash Handling Systems',
  },

  '/capabilities/fuel-handling': {
    slug: '/capabilities/fuel-handling',
    navLabel: 'Fuel Handling Systems',
    shortDesc: 'Belt conveyors (200 TPH), spreaders, crushers, screens & silos',
    eyebrow: 'Capabilities · Bulk Fuel & Material Handling',
    title: 'Fuel Handling Systems',
    subtitle:
      'Engineered coal, biomass, and bagasse conveying, crushing, screening, storage, and boiler feeding systems designed to CEMA, ISO, and IS standards.',
    heroImage: '/assets/products/fuel-handling-system.jpg',
    heroImageAlt: 'Enclosed inclined fuel handling belt conveyor galleries, steel transfer tower, and storage silos',
    keyFacts: [
      { label: 'Belt Capacity', value: 'Up to 200 TPH' },
      { label: 'Belt Widths', value: '400 – 2,000 mm' },
      { label: 'Fuel Spreaders', value: '3 TPH & 6 TPH' },
      { label: 'Design Codes', value: 'CEMA · ISO · IS' },
    ],
    blocks: [
      {
        code: '01',
        title: 'Belt Conveyors, Vibrating Feeders & Chain Conveyors',
        summary:
          'Long-distance horizontal and inclined (<20°) bulk transport galleries engineered for continuous solid-fuel plant operation.',
        specs: [
          { label: 'Belt Width', value: '400 – 2,000 mm' },
          { label: 'Capacity', value: 'Up to 200 TPH' },
          { label: 'Inclination', value: 'Horizontal & <20°' },
          { label: 'Accessories', value: 'Idlers, Pulleys, Gates' },
        ],
        points: [
          'Fixed and portable belt conveyors, steep-angle conveyors, diverting gates, and skip hoists',
          'Vibrating feeders, table feeders, chain conveyors, and return bagasse carriers',
        ],
        image: '/assets/products/coal-belt-conveyor.jpg',
        imageAlt: 'Dual industrial coal belt conveyor gallery',
      },
      {
        code: '02',
        title: 'Screw Conveyors, Bucket Elevators & Rotary Airlocks',
        summary:
          'Enclosed horizontal metering, vertical elevation, and high-temperature fuel feeding assemblies.',
        specs: [
          { label: 'Screw Types', value: 'Standard, Twin, Water-Jacketed' },
          { label: 'Elevators', value: 'Belt & Chain Centrifugal' },
          { label: 'RALV Sizes', value: '6" – 16" Sq. / Round' },
          { label: 'Body', value: 'Fabricated or Casted' },
        ],
        points: [
          'Water-jacketed screw conveyors engineered for high-temperature bulk handling',
          'High-temperature rotary feeders and rotary airlock valves for controlled boiler feeding',
        ],
        image: '/assets/products/silo-bucket-elevator.jpg',
        imageAlt: 'Industrial bucket elevator and storage silo installation',
      },
      {
        code: '03',
        title: 'Coal & Agro-Fuel Spreaders, Crushers, Screens & Silos',
        summary:
          'Complete fuel sizing, classification, intermediate bunker storage, and uniform furnace feeding.',
        specs: [
          { label: 'Spreaders', value: '3 TPH & 6 TPH (3–5 m throw)' },
          { label: 'Crushers', value: '~1 HP/ton · Mn Steel Liners' },
          { label: 'Screens', value: 'Variable Angle + Spray Bars' },
          { label: 'Storage', value: 'Custom Silos & Bunkers' },
        ],
        points: [
          'Pneumatic and mechanical coal spreaders & agro-fuel spreaders (bagasse, husk, briquettes, wood chips)',
          'Open-bottom swing hammer crushers, multi-deck vibrating screens, day silos, and bunkers',
        ],
        image: '/assets/products/hammer-crusher.jpg',
        imageAlt: 'Heavy-duty industrial coal crusher assembly',
      },
    ],
    brochures: [BROCHURE_LIBRARY[1], BROCHURE_LIBRARY[0]],
    defaultEnquiryRequirement: 'Fuel Handling Systems',
  },

  '/capabilities/ibr-piping': {
    slug: '/capabilities/ibr-piping',
    navLabel: 'IBR & Non-IBR Piping',
    shortDesc: 'Class-I steam lines up to 125 kg/cm², 1D bending & hydro-testing',
    eyebrow: 'Capabilities · High-Pressure Steam & Utility Piping',
    title: 'IBR & Non-IBR Piping',
    subtitle:
      'End-to-end engineering, pre-fabrication, 1D pipe bending, machine beveling, multi-process welding, and site erection of IBR steam pipelines up to 125 kg/cm² and Non-IBR plant lines.',
    heroImage: '/assets/products/ibr-steam-piping.jpg',
    heroImageAlt: 'Insulated high-pressure IBR steam pipelines, flanged isolation valves and headers',
    keyFacts: [
      { label: 'IBR Pressure Limit', value: 'Up to 125 kg/cm²' },
      { label: 'Registration', value: 'Cert. TG/BE-37/2025' },
      { label: 'In-House Bending', value: '1D Bending Facility' },
      { label: 'Welding Processes', value: 'TIG · MIG · SMAW' },
    ],
    blocks: [
      {
        code: '01',
        title: 'IBR High-Pressure Steam & Feedwater Pipelines',
        summary:
          'Statutory-compliant steam line engineering and site erection from boiler main stop valve to turbine, PRDSH stations, and process distribution headers.',
        specs: [
          { label: 'Pressure Rating', value: 'Up to 125 kg/cm²' },
          { label: 'Statutory Licence', value: 'Class-I · TG/BE-37/2025' },
          { label: 'Welding Bays', value: 'TIG · MIG · SMAW' },
          { label: 'Traceability', value: 'MTC & Stage Inspection' },
        ],
        points: [
          'Main steam, auxiliary steam, boiler feedwater, PRDSH, blowdown, and de-superheater lines',
          'Full pipe supports, spring hangers, metallic expansion bellows, alignment, and IBR hydro-testing readiness',
        ],
        image: '/assets/products/boiler-piping-system.jpg',
        imageAlt: 'High-pressure insulated IBR steam piping network and boiler drum installation',
      },
      {
        code: '02',
        title: 'In-House 1D Pipe Bending, Beveling & Spool Pre-Fabrication',
        summary:
          'Pre-fabricated steam spools, stubs, and tight-radius coils produced at our Suryapet works under IBR Manufacturing Registration TG/R-BM-01/2026 to minimize site shutdown duration.',
        specs: [
          { label: 'Pipe Bending', value: '1D Bending Facility' },
          { label: 'Edge Preparation', value: 'Machine Pipe Beveling' },
          { label: 'Welding Bays', value: 'TIG · MIG · SMAW' },
          { label: 'Quality Assurance', value: 'NDT & Witness Prep' },
        ],
        points: [
          'In-house tight-radius 1D bending alongside ACME lathe machining for custom nozzles, flanges, and stubs',
          'Controlled welding consumables store supporting project weld procedures and inspection workflows',
        ],
      },
      {
        code: '03',
        title: 'Non-IBR Utility & Balance of Plant Interconnecting Piping',
        summary:
          'Process and auxiliary interconnecting piping networks engineered for continuous-process and thermal power plant utilities.',
        points: [
          'Cooling water, DM / potable water treatment (WTP), compressed air, condensate return, fuel oil, and firefighting piping',
          'Pre-fabricated flanged spools staged at our Suryapet works to reduce on-site hot-work hours',
        ],
      },
    ],
    brochures: [BROCHURE_LIBRARY[0]],
    defaultEnquiryRequirement: 'IBR & Non-IBR Piping',
  },

  '/capabilities/fabrication-epc': {
    slug: '/capabilities/fabrication-epc',
    navLabel: 'Industrial Fabrication & EPC',
    shortDesc: 'Heavy structures, BOP tanks, vessels & PLC/SCADA automation',
    eyebrow: 'Capabilities · Structural Steel, BOP & Automation',
    title: 'Industrial Fabrication & EPC',
    subtitle:
      'Heavy structural steelwork, Balance of Plant (BOP) tanks and vessels, process equipment, and integrated Electrical, Instrumentation, PLC & SCADA systems.',
    heroImage: '/assets/products/industrial-fabrication-epc.jpg',
    heroImageAlt: 'Heavy fabricated steel pressure vessels, tanks and structural Balance of Plant modules',
    keyFacts: [
      { label: 'Fabrication Works', value: '1 Acre · Suryapet' },
      { label: 'Plate Rolling', value: 'Up to 25 mm' },
      { label: 'Drilling Capacity', value: 'Up to 100 mm' },
      { label: 'Automation', value: 'PCC · MCC · PLC · SCADA' },
    ],
    blocks: [
      {
        code: '01',
        title: 'Heavy Structural Steel & Balance of Plant (BOP) Fabrication',
        summary:
          'Staged heavy steel pre-fabrication across our 4,000 sq. ft. covered bay and 15,000 sq. ft. outdoor yard with EOT crane handling.',
        points: [
          'Boiler support columns, pipe racks, platforms, stairs, bunkers, silos, and industrial chimneys',
          'Air receiver tanks, feedwater tanks, blowdown tanks, pressure vessels, reactors, and firefighting piping',
        ],
      },
      {
        code: '02',
        title: 'Electrical, Control Panels, PLC & SCADA Integration',
        summary:
          'Complete Electrical, Control & Instrumentation engineering for boilers, ash conveying, fuel handling, and dust extraction systems.',
        points: [
          'Design, supply, erection, and commissioning of PCC, MCC, VFD, PLC, HMI, SCADA, and Pneumatic Panels',
          'Legacy panel modification, control system upgrading, field cabling, loop testing, and instrument calibration',
        ],
        image: '/assets/products/plc-control-panel.jpg',
        imageAlt: 'Industrial PLC and electrical automation control panel wiring assembly',
      },
    ],
    brochures: [BROCHURE_LIBRARY[0], BROCHURE_LIBRARY[2]],
    defaultEnquiryRequirement: 'Industrial Fabrication & EPC',
  },
};
