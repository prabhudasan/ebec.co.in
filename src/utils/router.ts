export type CapabilitySlug =
  | '/capabilities/boilers'
  | '/capabilities/erection-shutdowns'
  | '/capabilities/esp-pollution-control'
  | '/capabilities/bag-filters'
  | '/capabilities/ash-handling'
  | '/capabilities/fuel-handling'
  | '/capabilities/ibr-piping'
  | '/capabilities/fabrication-epc';

export type RoutePath =
  | '/'
  | '/capabilities'
  | CapabilitySlug
  | '/facility'
  | '/process'
  | '/credentials'
  | '/spares'
  | '/contact';

export interface RouteMeta {
  path: RoutePath;
  label: string;
  title: string;
  description: string;
  parent?: RoutePath;
}

export interface BreadcrumbCrumb {
  label: string;
  path: RoutePath;
}

export const ROUTE_META: Record<RoutePath, RouteMeta> = {
  '/': {
    path: '/',
    label: 'Home',
    title: 'Efficient Boiler & Energy Consultants | Industrial EPC, Boiler Engineering & Manufacturing',
    description:
      'Efficient Boiler & Energy Consultants (EBEC) is an IBR Class-I Boiler Contractor and Registered IBR Boiler Manufacturer in Suryapet, Telangana delivering integrated engineering, manufacturing, and EPC solutions.',
  },
  '/capabilities': {
    path: '/capabilities',
    label: 'Capabilities',
    parent: '/',
    title: 'Capabilities | Efficient Boiler & Energy Consultants',
    description:
      'Explore EBEC engineering capabilities: industrial boilers, erection & shutdowns, ESP, bag filters, ash handling, fuel handling, IBR piping, and industrial fabrication & EPC.',
  },
  '/capabilities/boilers': {
    path: '/capabilities/boilers',
    label: 'Industrial Boilers & Power Systems',
    parent: '/capabilities',
    title: 'Industrial Boilers & Power Systems | Efficient Boiler & Energy Consultants',
    description:
      'Oil & gas process boilers (1–25 TPH), EFFI HUSK biomass boilers (1–6 TPH), coal & biomass boilers (5–30 TPH), utility power boilers up to 200 TPH, and thermic fluid heaters.',
  },
  '/capabilities/erection-shutdowns': {
    path: '/capabilities/erection-shutdowns',
    label: 'Boiler Erection, Commissioning & Shutdown Services',
    parent: '/capabilities',
    title: 'Boiler Erection, Commissioning & Shutdown Services | Efficient Boiler & Energy Consultants',
    description:
      'IBR Class-I boiler erection, commissioning, hydro-testing, efficiency audits, AMC, and planned shutdown engineering for 1 MW to 60 MW power plants.',
  },
  '/capabilities/esp-pollution-control': {
    path: '/capabilities/esp-pollution-control',
    label: 'ESP & Pollution Control Systems',
    parent: '/capabilities',
    title: 'ESP & Pollution Control Systems | Efficient Boiler & Energy Consultants',
    description:
      'Electrostatic precipitators (ESP), internals, emitting and collecting electrodes, dust extraction, wet scrubbers, ID fans, and emission compliance retrofits.',
  },
  '/capabilities/bag-filters': {
    path: '/capabilities/bag-filters',
    label: 'Bag Filter Systems',
    parent: '/capabilities',
    title: 'Bag Filter Systems | Efficient Boiler & Energy Consultants',
    description:
      'Pulse-jet bag filter housings, high-temperature filter bags, cages with venturis, diaphragm pulse valves, sequential timers, and rotary airlock discharge assemblies.',
  },
  '/capabilities/ash-handling': {
    path: '/capabilities/ash-handling',
    label: 'Ash Handling Systems',
    parent: '/capabilities',
    title: 'Ash Handling Systems | Efficient Boiler & Energy Consultants',
    description:
      'Dense-phase and lean-phase pneumatic ash conveying, submerged bottom ash conveyors up to 650 °C, ash conditioners, dome valves, and wear-resistant basalt/ceramic bends.',
  },
  '/capabilities/fuel-handling': {
    path: '/capabilities/fuel-handling',
    label: 'Fuel Handling Systems',
    parent: '/capabilities',
    title: 'Fuel Handling Systems | Efficient Boiler & Energy Consultants',
    description:
      'Belt conveyors up to 200 TPH, screw conveyors, bucket elevators, coal & agro-fuel spreaders, crushers, vibrating screens, silos, bunkers, and boiler feeding systems.',
  },
  '/capabilities/ibr-piping': {
    path: '/capabilities/ibr-piping',
    label: 'IBR & Non-IBR Piping',
    parent: '/capabilities',
    title: 'IBR & Non-IBR Piping | Efficient Boiler & Energy Consultants',
    description:
      'Class-I IBR steam pipeline fabrication and erection up to 125 kg/cm², 1D pipe bending, machine beveling, TIG/MIG/SMAW welding, and Non-IBR utility piping.',
  },
  '/capabilities/fabrication-epc': {
    path: '/capabilities/fabrication-epc',
    label: 'Industrial Fabrication & EPC',
    parent: '/capabilities',
    title: 'Industrial Fabrication & EPC | Efficient Boiler & Energy Consultants',
    description:
      'Heavy structural steelwork, Balance of Plant (BOP) packages, pressure vessels, PLC/SCADA control panels, and turnkey industrial EPC execution.',
  },
  '/facility': {
    path: '/facility',
    label: 'Facility',
    parent: '/',
    title: 'Manufacturing Facility — Suryapet Works | Efficient Boiler & Energy Consultants',
    description:
      'Explore our 1-acre manufacturing facility in Suryapet, Telangana featuring 4,000 sq. ft. covered workshop, 15,000 sq. ft. outdoor yard, 1D pipe bending facility, 25 mm plate rolling, ACME lathe, and magnetic drilling.',
  },
  '/process': {
    path: '/process',
    label: 'Process',
    parent: '/',
    title: 'Project Execution Process | Efficient Boiler & Energy Consultants',
    description:
      'From engineering and design coordination to procurement, manufacturing, statutory QC inspection, site erection, and testing & commissioning.',
  },
  '/credentials': {
    path: '/credentials',
    label: 'Credentials',
    parent: '/',
    title: 'IBR Credentials & Certifications | Efficient Boiler & Energy Consultants',
    description:
      'Government of Telangana Boilers Department IBR Class-I Contractor registration (TG/BE-37/2025 up to 125 kg/cm²), IBR Boiler Manufacturing registration (TG/R-BM-01/2026), and ISO 9001:2015 Quality Management System certification.',
  },
  '/spares': {
    path: '/spares',
    label: 'Spares',
    parent: '/',
    title: 'Industrial Boiler & Plant Spares | Efficient Boiler & Energy Consultants',
    description:
      'Boiler pressure parts, non-pressure parts, fuel handling components, ash handling components, burner spares, valves, and instrumentation across 16+ OEM makes.',
  },
  '/contact': {
    path: '/contact',
    label: 'Contact',
    parent: '/',
    title: 'Contact & Project Enquiry | Efficient Boiler & Energy Consultants',
    description:
      'Contact Efficient Boiler & Energy Consultants in Suryapet, Telangana for boiler manufacturing, EPC projects, plant shutdowns, and industrial spares.',
  },
};

export const VALID_ROUTES = Object.keys(ROUTE_META) as RoutePath[];

const LEGACY_REDIRECTS: Record<string, RoutePath> = {
  '/boilers': '/capabilities/boilers',
  '/fuel-handling': '/capabilities/fuel-handling',
  '/ash-handling': '/capabilities/ash-handling',
  '/air-pollution-control': '/capabilities/esp-pollution-control',
  '/industrial-spares': '/spares',
  '/engineering-services': '/capabilities/erection-shutdowns',
};

export function normalizeRoute(pathname: string): RoutePath {
  const cleaned = pathname.replace(/\/+$/, '') || '/';
  if (cleaned in ROUTE_META) {
    return cleaned as RoutePath;
  }
  if (cleaned in LEGACY_REDIRECTS) {
    return LEGACY_REDIRECTS[cleaned];
  }
  return '/';
}

export function isCapabilityRoute(route: RoutePath): boolean {
  return route === '/capabilities' || route.startsWith('/capabilities/');
}

export function getBreadcrumbs(route: RoutePath): BreadcrumbCrumb[] {
  if (route === '/') {
    return [{ label: 'Home', path: '/' }];
  }
  const trail: BreadcrumbCrumb[] = [];
  let cursor: RoutePath | undefined = route;
  while (cursor) {
    const meta: RouteMeta = ROUTE_META[cursor];
    trail.unshift({ label: meta.label, path: meta.path });
    cursor = meta.parent;
  }
  return trail;
}
