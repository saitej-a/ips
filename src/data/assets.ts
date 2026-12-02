import type { AspectRatio } from '@/types';

export interface AssetEntry {
  src: string;
  alt: string;
  aspectRatio: AspectRatio;
  objectPosition: string;
}

/**
 * Centralized manifest for every public /ref/ asset.
 * Exact filenames (including spaces and original spelling) are preserved.
 * Note: visiting card.jpg is reference-only and intentionally excluded from public rendering.
 */
export const ASSETS = {
  logo: {
    src: '/ref/logo.jpg',
    alt: 'Integrated Power Systems (IPS) logo — Powering Homes and Industries',
    aspectRatio: '1:1',
    objectPosition: 'object-center',
  },
  heroBanner: {
    src: '/ref/ref.jpg',
    alt: 'Integrated Power Systems complete power solutions showcasing Online UPS, Servo Stabilizers, CVT, Inverters, Amaron, Exide Powersafe, Quanta batteries, and Solar panels',
    aspectRatio: '16:9',
    objectPosition: 'object-center',
  },
  servicesOverview: {
    src: '/ref/services and products.jpg',
    alt: 'Integrated Power Systems complete power solutions diagram covering Servo Stabilizers, Inverters, Online UPS, Solar Solutions, Lithium Batteries, and CVT',
    aspectRatio: '1:1',
    objectPosition: 'object-center',
  },
  gowthamiHospital: {
    src: '/ref/gowthami multi speciality hospital.jpg',
    alt: '20 kVA 3-Phase Input / 1-Phase Output Elnova Online UPS installed at Gowthami Multi Speciality Hospital, Armoor',
    aspectRatio: '3:4',
    objectPosition: 'object-center',
  },
  littleStarHospital: {
    src: '/ref/little start children hospital.jpg',
    alt: '10 kVA Elnova Online UPS with Isolation Transformer and Exide Powersafe batteries installed at Little Star Children Hospital, Kothagudem',
    aspectRatio: '4:5',
    objectPosition: 'object-center',
  },
  thirupatiStabilizer: {
    src: '/ref/thirupati hospital.jpg',
    alt: '160 kVA 3-Phase Oil-Cooled Servo Stabilizer installed at Thirupati Hospital, Mancherial',
    aspectRatio: '1:1',
    objectPosition: 'object-center',
  },
  thirupatiUpsRoom: {
    src: '/ref/thirupati hospital 2.jpg',
    alt: 'Dual Elnova Online UPS units with two-tier Exide Powersafe battery racks installed at Thirupati Hospital, Mancherial',
    aspectRatio: '4:3',
    objectPosition: 'object-center',
  },
  sahasraHospital: {
    src: '/ref/sahasra care hospitals ccc corner.jpg',
    alt: 'Online UPS and battery backup installation at Sahasra Care Hospitals, CCC Corner',
    aspectRatio: '3:4',
    objectPosition: 'object-center',
  },
} as const satisfies Record<string, AssetEntry>;

export type AssetKey = keyof typeof ASSETS;
