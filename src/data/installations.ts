import type { InstallationItem, TestimonialQuote } from '@/types';

export const INSTALLATIONS: InstallationItem[] = [
  {
    id: 'gowthami-hospital-armoor',
    facilityName: 'Gowthami Multi Speciality Hospital',
    location: 'Armoor',
    systemInstalled: '20 kVA Online UPS System (3-Phase Input / 1-Phase Output, Elnova)',
    installationDate: '23 July 2025',
    impact:
      'Delivers clean, uninterrupted power backup for critical hospital equipment and protects sensitive medical devices from grid fluctuations.',
    imageKey: 'gowthamiHospital',
    aspectRatio: '3:4',
  },
  {
    id: 'little-star-kothagudem',
    facilityName: 'Little Star Children Hospital',
    location: 'Kothagudem',
    systemInstalled:
      '10 kVA Online UPS (Elnova) with Isolation Transformer & Exide Powersafe Battery Bank',
    installationDate: '10 July 2025',
    impact:
      'Provides electrical isolation and surge-free backup power for pediatric care equipment.',
    imageKey: 'littleStarHospital',
    aspectRatio: '4:5',
  },
  {
    id: 'thirupati-stabilizer-mancherial',
    facilityName: 'Thirupati Hospital',
    location: 'Mancherial',
    systemInstalled: '160 kVA 3-Phase Oil-Cooled Servo Stabilizer',
    impact:
      'Full-hospital voltage regulation protecting imaging and critical care equipment from grid swings.',
    imageKey: 'thirupatiStabilizer',
    aspectRatio: '1:1',
  },
  {
    id: 'thirupati-ups-mancherial',
    facilityName: 'Thirupati Hospital (UPS Room)',
    location: 'Mancherial',
    systemInstalled: 'Dual Elnova Online UPS Systems with Dual-Tier Exide Powersafe Battery Racks',
    impact:
      'Redundant online backup architecture with clean rack wiring for continuous clinical operations.',
    imageKey: 'thirupatiUpsRoom',
    aspectRatio: '4:3',
  },
  {
    id: 'sahasra-care-ccc',
    facilityName: 'Sahasra Care Hospitals',
    location: 'CCC Corner',
    systemInstalled: 'Online UPS & Dedicated Battery Backup System',
    impact:
      'Continuous backup protection for clinical operations and patient care.',
    imageKey: 'sahasraHospital',
    aspectRatio: '3:4',
  },
];

export const TESTIMONIAL_QUOTES: TestimonialQuote[] = [
  {
    id: 'quote-gowthami',
    quote:
      'Installed and commissioned a 20 kVA 3-Phase Input / 1-Phase Output Online UPS for our multi-speciality facility in Armoor. Clean installation and dependable support.',
    author: 'Gowthami Multi Speciality Hospital',
    location: 'Armoor',
    systemTag: '20 kVA Elnova Online UPS',
  },
  {
    id: 'quote-little-star',
    quote:
      "10 kVA Online UPS with isolation transformer installed smoothly with Exide Powersafe batteries to keep our children's hospital equipment safe from surges.",
    author: 'Little Star Children Hospital',
    location: 'Kothagudem',
    systemTag: '10 kVA Online UPS + Isolation',
  },
  {
    id: 'quote-thirupati',
    quote:
      '160 kVA 3-Phase Oil-Cooled Servo Stabilizer and dual Online UPS setup commissioned on site in Mancherial for stable hospital-wide power.',
    author: 'Thirupati Hospital',
    location: 'Mancherial',
    systemTag: '160 kVA Servo + Dual Online UPS',
  },
];
