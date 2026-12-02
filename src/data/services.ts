import type { ServiceItem } from '@/types';

export const SERVICES: ServiceItem[] = [
  {
    id: 'free-load-calculation',
    number: '01',
    title: 'Free Site Load Calculation',
    summary:
      'Unsure how many kVA or batteries you need? Our engineer visits your home, shop, or hospital, checks your connected appliances and peak starting loads, and recommends the exact right system.',
    whatsIncluded: [
      'On-site inspection of lights, fans, ACs, motors, or medical loads',
      'Peak starting-surge measurement so equipment never trips',
      'Clear recommendation across Online UPS, Inverter, Stabilizer, or Solar',
    ],
    whoItsFor: 'Homeowners, retail shopkeepers, clinics, and hospital managers planning a new setup or upgrade.',
    ctaLabel: 'Book Free Site Visit',
    whatsappTopic: 'Free Site Load Calculation',
  },
  {
    id: 'on-site-installation',
    number: '02',
    title: 'Professional On-Site Installation',
    summary:
      'Safe cable routing, proper earthing checks, powder-coated battery racks, and full load testing before handover—carried out by our experienced in-house installation team.',
    whatsIncluded: [
      'Neat, color-coded DC & AC cabling with proper MCB/isolator safety',
      'Powder-coated single-tier or dual-tier battery racks',
      'Earthing verification and live failover testing before handover',
    ],
    whoItsFor: 'Multi-speciality hospitals, diagnostic centers, commercial offices, and residential buildings.',
    ctaLabel: 'Schedule Installation',
    whatsappTopic: 'Professional On-Site Installation',
    imageKey: 'thirupatiUpsRoom',
  },
  {
    id: 'amc',
    number: '03',
    title: 'Annual Maintenance Contracts (AMC)',
    summary:
      'Scheduled quarterly inspections, battery gravity/voltage testing, dust cleaning, and terminal tightening to prevent sudden failures and extend equipment life.',
    whatsIncluded: [
      'Scheduled preventive checkups and voltage calibration',
      'Individual battery health, terminal, and specific gravity testing',
      'Priority breakdown dispatch for critical commercial and medical clients',
    ],
    whoItsFor: 'Hospitals, diagnostic labs, schools, banks, and multi-office commercial complexes.',
    ctaLabel: 'Enquire About AMC',
    whatsappTopic: 'Annual Maintenance Contract (AMC)',
  },
  {
    id: 'battery-buyback',
    number: '04',
    title: 'Old Battery Buyback & Exchange',
    summary:
      'Upgrade dead or weak inverter and UPS batteries without hassle. We safely pick up your old batteries and deduct their buyback value directly from your new battery bill.',
    whatsIncluded: [
      'Instant valuation for dead tubular, SMF/VRLA, and UPS battery banks',
      'Safe pickup and eco-compliant handling of scrap lead-acid units',
      'Direct value deduction toward Amaron, Exide, Quanta, or Lithium batteries',
    ],
    whoItsFor: 'Anyone replacing weak home inverter batteries or upgrading multi-battery UPS banks.',
    ctaLabel: 'Check Exchange Value',
    whatsappTopic: 'Old Battery Buyback & Exchange',
  },
  {
    id: 'emergency-breakdown',
    number: '05',
    title: 'Emergency Breakdown & Repair Support',
    summary:
      'When a UPS trips or a stabilizer stops regulating during working hours, call our support line for rapid troubleshooting, spares replacement, and temporary backup assistance.',
    whatsIncluded: [
      'Rapid fault diagnostics on Online UPS, Servo Stabilizers, CVT, and Inverters',
      'Genuine spare parts and replacement battery testing',
      'Direct phone guidance from Laxman.V and field dispatch across Telangana',
    ],
    whoItsFor: 'Clinics, shops, offices, and homes facing sudden power equipment faults.',
    ctaLabel: 'Emergency Support',
    whatsappTopic: 'Emergency Breakdown & Repair Support',
  },
];
