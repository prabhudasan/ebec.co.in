import assert from 'node:assert/strict';
import test from 'node:test';
import {
  getBreadcrumbs,
  isCapabilityRoute,
  normalizeRoute,
  ROUTE_META,
  VALID_ROUTES,
} from './router';
import {
  buildEnquiryMailto,
  buildEnquiryWhatsAppHref,
  filterSparesCatalog,
  hasEnquiryErrors,
  validateEnquiryForm,
  type EnquiryFormValues,
} from './enquiry';
import {
  BROCHURE_LIBRARY,
  CAPABILITY_PAGES,
  CAPABILITY_SLUGS,
  EBEC_COMPANY,
  FACILITY_ACTIVITIES,
  FACILITY_MACHINERY_SCHEDULE,
  FACILITY_WELDING_INFRASTRUCTURE,
  FACILITY_WORKSHOP_AREAS,
  HOME_CAPABILITY_CARDS,
  HOME_MANUFACTURING_CAPABILITIES,
  OFFICIAL_CERTIFICATES,
  PROCESS_STAGES,
  SPARES_CATALOG,
  WHY_EBEC_PILLARS,
} from '../data/siteData';

test('multi-page router supports all 15 independent routes and legacy redirects', () => {
  assert.equal(VALID_ROUTES.length, 15);
  assert.equal(normalizeRoute('/'), '/');
  assert.equal(normalizeRoute('/capabilities/'), '/capabilities');
  assert.equal(normalizeRoute('/capabilities/bag-filters'), '/capabilities/bag-filters');
  assert.equal(normalizeRoute('/capabilities/ibr-piping/'), '/capabilities/ibr-piping');
  assert.equal(normalizeRoute('/facility'), '/facility');
  assert.equal(normalizeRoute('/process'), '/process');
  assert.equal(normalizeRoute('/credentials'), '/credentials');
  assert.equal(normalizeRoute('/spares'), '/spares');
  assert.equal(normalizeRoute('/contact'), '/contact');
  assert.equal(normalizeRoute('/about'), '/');

  // Legacy URLs from earlier version redirect cleanly
  assert.equal(normalizeRoute('/boilers'), '/capabilities/boilers');
  assert.equal(normalizeRoute('/air-pollution-control'), '/capabilities/esp-pollution-control');
  assert.equal(normalizeRoute('/industrial-spares'), '/spares');
  assert.equal(normalizeRoute('/engineering-services'), '/capabilities/erection-shutdowns');
  assert.equal(normalizeRoute('/non-existent-route'), '/');

  for (const route of VALID_ROUTES) {
    assert.ok(ROUTE_META[route].title.length > 10);
    assert.ok(ROUTE_META[route].description.length > 20);
  }
});

test('breadcrumbs and capability route classification work cleanly', () => {
  assert.equal(isCapabilityRoute('/capabilities'), true);
  assert.equal(isCapabilityRoute('/capabilities/boilers'), true);
  assert.equal(isCapabilityRoute('/facility'), false);

  assert.deepEqual(getBreadcrumbs('/'), [{ label: 'Home', path: '/' }]);
  assert.deepEqual(getBreadcrumbs('/facility'), [
    { label: 'Home', path: '/' },
    { label: 'Facility', path: '/facility' },
  ]);
  assert.deepEqual(getBreadcrumbs('/capabilities/bag-filters'), [
    { label: 'Home', path: '/' },
    { label: 'Capabilities', path: '/capabilities' },
    { label: 'Bag Filter Systems', path: '/capabilities/bag-filters' },
  ]);
});

test('homepage structure, image-free manufacturing highlights, and 8 capability subpages are consistently wired', () => {
  assert.equal(HOME_CAPABILITY_CARDS.length, 8);
  assert.equal(HOME_MANUFACTURING_CAPABILITIES.length, 4);
  assert.deepEqual(
    HOME_MANUFACTURING_CAPABILITIES.map((m) => m.title),
    [
      'Covered Fabrication Workshop',
      'THORSON 1D Pipe Bending Facility',
      'Plate Rolling — Up to 25 mm',
      'ACME Heavy-Duty Lathe Machining',
    ]
  );
  assert.equal(FACILITY_WORKSHOP_AREAS.length, 4);
  assert.equal(FACILITY_ACTIVITIES.length, 3);
  assert.equal(FACILITY_MACHINERY_SCHEDULE.length, 9);
  assert.equal(FACILITY_WELDING_INFRASTRUCTURE.processes.length, 3);
  assert.equal(
    /\.jpg|\.png|image/i.test(
      JSON.stringify({ HOME_MANUFACTURING_CAPABILITIES, FACILITY_WORKSHOP_AREAS })
    ),
    false
  );
  assert.equal(CAPABILITY_SLUGS.length, 8);
  assert.equal(BROCHURE_LIBRARY.length, 5);

  for (const slug of CAPABILITY_SLUGS) {
    assert.ok(
      HOME_CAPABILITY_CARDS.some((card) => card.route === slug),
      `Homepage capability cards must include ${slug}`
    );
  }

  for (const card of HOME_CAPABILITY_CARDS) {
    assert.ok(card.route in CAPABILITY_PAGES, `Home card route ${card.route} must exist`);
    assert.ok(
      card.image.startsWith('/assets/products/'),
      `Homepage capability card ${card.id} must use product/project photography, not workshop photos`
    );
  }

  assert.equal(CAPABILITY_PAGES['/capabilities/bag-filters'].blocks.length, 3);
  assert.equal(CAPABILITY_PAGES['/capabilities/ibr-piping'].blocks.length, 3);
});

test('execution process six-stage data preserves sequence, deliverables, and factual accuracy', () => {
  assert.equal(PROCESS_STAGES.length, 6);
  assert.deepEqual(
    PROCESS_STAGES.map((s) => `${s.step}. ${s.title}`),
    [
      '01. Engineering & Design Coordination',
      '02. Procurement & Vendor Management',
      '03. Manufacturing & Fabrication',
      '04. Quality Control & Inspection',
      '05. Site Installation & Erection',
      '06. Testing & Commissioning',
    ]
  );

  for (const stage of PROCESS_STAGES) {
    assert.ok(stage.summary.length > 30);
    assert.ok(stage.activities.length >= 3);
    assert.ok(stage.deliverable.length > 10);
  }

  const processSerialized = JSON.stringify(PROCESS_STAGES);
  assert.equal(
    /radiography-grade|Form-H|approved mills|Approved GA drawings/i.test(processSerialized),
    false
  );
});

test('validateEnquiryForm catches missing or malformed inputs', () => {
  const invalid: EnquiryFormValues = {
    name: 'A',
    company: '',
    email: 'not-an-email',
    phone: '1234',
    requirement: '',
    message: 'Too short',
  };

  const errors = validateEnquiryForm(invalid);
  assert.equal(hasEnquiryErrors(errors), true);
  assert.ok(errors.name);
  assert.ok(errors.company);
  assert.ok(errors.email);
  assert.ok(errors.phone);
  assert.ok(errors.requirement);
  assert.ok(errors.message);
});

test('validateEnquiryForm passes valid input with optional RFQ parameters and builds mailto + WhatsApp URLs', () => {
  const valid: EnquiryFormValues = {
    name: 'Rajesh Kumar',
    company: 'Deccan Thermal Power Ltd',
    email: 'rajesh.kumar@deccanpower.in',
    phone: '+91 98480 12345',
    requirement: 'Industrial Boilers & Power Systems',
    capacity: '45 TPH / 25 MW',
    pressure: '67 kg/cm²',
    timeline: 'Q3 2026 Shutdown',
    message: 'Requesting IBR superheater coil fabrication quote for our 25 MW power boiler shutdown.',
  };

  const errors = validateEnquiryForm(valid);
  assert.equal(hasEnquiryErrors(errors), false);

  const mailto = buildEnquiryMailto(valid);
  assert.ok(mailto.startsWith('mailto:efficientenergy@ebec.co.in?'));
  assert.ok(mailto.includes('efficientenviro%40ebec.co.in'));
  assert.ok(mailto.includes('Deccan+Thermal+Power+Ltd'));
  assert.ok(mailto.includes('45+TPH'));
  assert.ok(mailto.includes('Q3+2026+Shutdown'));

  const waHref = buildEnquiryWhatsAppHref(valid);
  assert.ok(waHref.startsWith('https://wa.me/918977529777?text='));
  assert.ok(waHref.includes('Deccan%20Thermal%20Power%20Ltd'));
  assert.ok(waHref.includes('45%20TPH'));
});

test('corporate contact channels, coordinates, ISO certification, and non-numeric shutdown claims are verified', () => {
  assert.deepEqual(EBEC_COMPANY.emails, [
    'efficientenergy@ebec.co.in',
    'efficientenviro@ebec.co.in',
  ]);
  assert.equal(
    EBEC_COMPANY.workshopAddress.mapsHref,
    'https://www.google.com/maps?q=17.181571,79.603554'
  );

  const isoCert = OFFICIAL_CERTIFICATES.find((c) => c.id === 'iso-9001-2015');
  assert.ok(isoCert, 'ISO 9001:2015 certificate entry must exist');
  assert.equal(isoCert.certificateNo, '0930Q642726');
  assert.equal(isoCert.authority, 'Toris Management Pvt. Ltd.');
  assert.equal(isoCert.issueDate, '30 September 2026');
  assert.equal(isoCert.expiryDate, '29 September 2029');
  assert.equal(
    isoCert.pdfHref,
    '/assets/aistudio/ISO_EFFICIENT_BOILER___ENERGY_CONSULTANTS_c7321c4c.pdf'
  );
  assert.ok(isoCert.scope.includes('Potable WTP'));
  assert.ok(isoCert.scope.includes('Servicing of Turbines'));

  for (const cert of OFFICIAL_CERTIFICATES) {
    assert.ok(cert.pdfHref?.startsWith('/assets/aistudio/'), `${cert.id} must link an official PDF`);
  }
  for (const doc of BROCHURE_LIBRARY) {
    assert.ok(doc.pdfHref.startsWith('/assets/aistudio/'), `${doc.id} must link an official PDF`);
  }

  const serializedText = JSON.stringify({
    HOME_CAPABILITY_CARDS,
    WHY_EBEC_PILLARS,
    CAPABILITY_PAGES,
    ROUTE_META,
  });
  assert.equal(/100\+|over 100/i.test(serializedText), false);
});

test('filterSparesCatalog filters across all 5 categories and search queries', () => {
  assert.equal(SPARES_CATALOG.length, 15);
  assert.equal(filterSparesCatalog(SPARES_CATALOG, '', 'All').length, 15);

  const pressureParts = filterSparesCatalog(SPARES_CATALOG, '', 'Boiler Pressure Parts');
  assert.equal(pressureParts.length, 3);
  assert.ok(pressureParts.every((i) => i.category === 'Boiler Pressure Parts'));

  const siemensMatches = filterSparesCatalog(SPARES_CATALOG, 'Siemens', 'All');
  assert.ok(siemensMatches.length >= 2);
  assert.ok(siemensMatches.some((i) => i.equipment.includes('Burners')));

  const ashMatches = filterSparesCatalog(SPARES_CATALOG, 'basalt', 'Ash Handling Components');
  assert.equal(ashMatches.length, 1);

  assert.equal(filterSparesCatalog(SPARES_CATALOG, 'nonexistent-part-xyz', 'All').length, 0);
});
