import type {
  LoadOptionId,
  PowerProblem,
  PropertyType,
  SelectorRecommendation,
} from '@/types';

export const PROPERTY_OPTIONS: {
  id: PropertyType;
  label: string;
  examples: string;
}[] = [
  {
    id: 'home',
    label: 'Home / Apartment',
    examples: 'Lights, fans, Wi-Fi, TV, fridge',
  },
  {
    id: 'shop',
    label: 'Retail Shop / Office',
    examples: 'Billing counters, computers, CCTV, shutters',
  },
  {
    id: 'hospital',
    label: 'Hospital / Diagnostic Lab',
    examples: 'ICU monitors, X-ray/lab machines, 0 ms backup',
  },
  {
    id: 'industrial',
    label: 'Factory / Commercial Building',
    examples: 'Heavy machinery, three-phase voltage stabilization',
  },
];

export const PROBLEM_OPTIONS: {
  id: PowerProblem;
  label: string;
  hint: string;
}[] = [
  {
    id: 'outages',
    label: 'Frequent Power Cuts',
    hint: 'Keep lights, fans, or billing running smoothly',
  },
  {
    id: 'voltage',
    label: 'Low or Fluctuating Voltage',
    hint: 'Stop voltage spikes from damaging appliances or motors',
  },
  {
    id: 'zero-transfer',
    label: 'Zero-Second Backup for Sensitive Machines',
    hint: 'Computers, lab analyzers, and medical gear cannot restart',
  },
  {
    id: 'battery',
    label: 'Old Battery Not Holding Charge',
    hint: 'Replace weak batteries with buyback exchange value',
  },
  {
    id: 'solar',
    label: 'Lower Monthly Electricity Bills',
    hint: 'Generate rooftop solar power for daytime and backup use',
  },
];

export const LOAD_OPTIONS: {
  id: LoadOptionId;
  label: string;
}[] = [
  { id: 'lights-fans', label: 'Lights & Ceiling Fans' },
  { id: 'wifi-tv-fridge', label: 'Wi-Fi Router, TV & Fridge' },
  { id: 'billing-cctv', label: 'Billing Computer, Printer & CCTV' },
  { id: 'ac-motors', label: 'Air Conditioners / Heavy Motors' },
  { id: 'medical-icu', label: 'ICU / Lab / Medical Machines' },
];

/**
 * Deterministic 7-rule priority recommendation engine per PRD Flow B.
 */
export function getSelectorRecommendation(
  propertyType: PropertyType,
  powerProblem: PowerProblem,
  selectedLoads: LoadOptionId[]
): SelectorRecommendation {
  const hasMedical = selectedLoads.includes('medical-icu');
  const hasMotorsOrAc = selectedLoads.includes('ac-motors');
  const hasBillingIt = selectedLoads.includes('billing-cctv');

  // Rule 1: Solar
  if (powerProblem === 'solar') {
    return {
      categorySlug: 'solar',
      recommendedCategory: 'Rooftop Solar Power System',
      recommendedBrands: ['On-Grid', 'Off-Grid', 'Hybrid'],
      headline: 'Rooftop Solar Power System (On-Grid / Off-Grid / Hybrid)',
      reason:
        'Reduces monthly power bills with net-metering On-Grid solar or adds battery storage for areas with frequent outages.',
      capacityNote:
        'Call Laxman.V to inspect your roof space and monthly unit usage before sizing.',
    };
  }

  // Rule 2: Battery Replacement
  if (powerProblem === 'battery') {
    return {
      categorySlug: 'batteries',
      recommendedCategory: 'Batteries with Old Battery Buyback',
      recommendedBrands: ['Amaron', 'Exide', 'Amaron Quanta', 'Lithium (LiFePO4)'],
      headline: 'Amaron, Exide, Quanta, or Lithium Batteries (With Old Battery Buyback)',
      reason:
        'Trade in your dead batteries for instant buyback value toward long-life Tubular, SMF/VRLA, or zero-maintenance Lithium packs.',
      capacityNote:
        'Share your existing inverter or UPS model on call so we match exact Ah and voltage.',
    };
  }

  // Rule 3: Voltage Fluctuations
  if (powerProblem === 'voltage') {
    const isHeavyBuilding =
      propertyType === 'hospital' || propertyType === 'industrial' || hasMotorsOrAc;
    if (isHeavyBuilding) {
      return {
        categorySlug: 'stabilizers',
        recommendedCategory: 'Three-Phase Servo Voltage Stabilizer',
        recommendedBrands: ['Air-Cooled Servo', 'Oil-Cooled Servo (Up to 160+ kVA)'],
        headline: 'Three-Phase Servo Voltage Stabilizer (Air / Oil-Cooled)',
        reason:
          'Protects ACs, heavy motors, imaging equipment, and full three-phase buildings from high and low grid voltage.',
        capacityNote:
          'We verify running current on each phase during a free site load check.',
      };
    }

    if (hasBillingIt && !hasMotorsOrAc) {
      return {
        categorySlug: 'cvt',
        recommendedCategory: 'Single-Phase Servo Stabilizer or CVT',
        recommendedBrands: ['Single-Phase Servo', 'Constant Voltage Transformer (CVT)'],
        headline: 'Single-Phase Servo Stabilizer or CVT',
        reason:
          'Regulates fluctuating voltage cleanly; a CVT adds instantaneous spike isolation for compact electronics without heavy motors.',
        capacityNote:
          'Call us to confirm whether a Servo Stabilizer or CVT suits your connected load.',
      };
    }

    return {
      categorySlug: 'stabilizers',
      recommendedCategory: 'Single-Phase Servo Voltage Stabilizer',
      recommendedBrands: ['Single-Phase Servo', 'CVT for Sensitive Electronics'],
      headline: 'Single-Phase Servo Voltage Stabilizer',
      reason:
        'Keeps home appliances, refrigerators, and shop equipment safe from sudden voltage drops and surges.',
      capacityNote:
        'Every building has a different electrical load—call us to confirm exact kVA sizing.',
    };
  }

  // Rule 4: Zero-Second Backup or Hospital / Medical Loads
  if (
    powerProblem === 'zero-transfer' ||
    propertyType === 'hospital' ||
    hasMedical
  ) {
    return {
      categorySlug: 'online-ups',
      recommendedCategory: 'Online UPS System + Isolation Transformer',
      recommendedBrands: ['Elnova', 'Vertiv', 'Fuji (Consul)', 'Microtek'],
      headline: 'Online UPS System (Elnova, Vertiv, Fuji/Consul, Microtek)',
      reason:
        'Provides continuous double-conversion power with 0 ms transfer time so ICU monitors, lab analyzers, and servers never reboot. Includes Isolation Transformer options for medical loads.',
      capacityNote:
        'Book a free on-site load check so we match 1-Phase or 3-Phase Online UPS + Exide/Quanta battery racks.',
    };
  }

  // Rule 5: Air Conditioners / Heavy Motors
  if (hasMotorsOrAc) {
    return {
      categorySlug: 'stabilizers',
      recommendedCategory: 'High-Capacity Inverter, Three-Phase Stabilizer, or Online UPS',
      recommendedBrands: ['Three-Phase Servo', 'Elnova', 'Exide', 'Microtek'],
      headline: 'High-Capacity Heavy-Duty Inverter / Servo Stabilizer or Online UPS',
      reason:
        'Air conditioners and heavy motors draw high starting surges that overload standard home inverters.',
      capacityNote:
        'Advise a free on-site load check so our technician measures compressor and motor starting surges.',
    };
  }

  // Rule 6: Billing Computer, Printer & CCTV
  if (hasBillingIt) {
    return {
      categorySlug: 'online-ups',
      recommendedCategory: 'Online UPS System',
      recommendedBrands: ['Elnova', 'Vertiv', 'Microtek'],
      headline: 'Online UPS System (Zero-Transfer Protection for Billing & IT)',
      reason:
        'Prevents billing counters, printers, and CCTV DVRs from restarting during sudden power cuts.',
      capacityNote:
        'Call Laxman.V to match your computer count and desired backup runtime.',
    };
  }

  // Rule 7: Default (Frequent Power Cuts for Home / Shop)
  return {
    categorySlug: 'inverters',
    recommendedCategory: 'Home / Shop Inverter + Battery',
    recommendedBrands: ['Exide', 'Microtek', 'Amaron', 'Lithium (LiFePO4)'],
    headline: 'Exide or Microtek Inverter + Tubular or Lithium Battery',
    reason:
      'Pure sine wave backup keeps ceiling lights, fans, Wi-Fi routers, TVs, and refrigerators running quietly during outages.',
    capacityNote:
      'Call +91-9652742757 so we verify your wattage and recommend the exact VA and battery Ah.',
  };
}

export function buildSelectorWhatsAppMessage(
  propertyType: PropertyType,
  powerProblem: PowerProblem,
  selectedLoads: LoadOptionId[],
  recommendation: SelectorRecommendation
): string {
  const propLabel =
    PROPERTY_OPTIONS.find((p) => p.id === propertyType)?.label ?? propertyType;
  const problemLabel =
    PROBLEM_OPTIONS.find((p) => p.id === powerProblem)?.label ?? powerProblem;
  const loadLabels =
    selectedLoads.length > 0
      ? selectedLoads
          .map((id) => LOAD_OPTIONS.find((l) => l.id === id)?.label ?? id)
          .join(', ')
      : 'General lights & essential loads';

  return [
    'Hello Laxman.V / Integrated Power Systems,',
    'I used the Guided Power Selector on upsbatterymart.com:',
    `- Property: ${propLabel}`,
    `- Power Problem: ${problemLabel}`,
    `- Appliances / Loads: ${loadLabels}`,
    `- Recommended System: ${recommendation.recommendedCategory}`,
    'Please help confirm the exact capacity (kVA / Ah) and availability.',
  ].join('\n');
}
