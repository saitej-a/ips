import { z } from 'zod';

/** Strips spaces, dashes, and optional +91 / 0 prefix before validating Indian 10-digit mobile numbers. */
export function normalizeIndianPhone(value: string): string {
  const digitsOnly = value.replace(/[\s()-]/g, '');
  if (digitsOnly.startsWith('+91')) {
    return digitsOnly.slice(3);
  }
  if (digitsOnly.startsWith('91') && digitsOnly.length === 12) {
    return digitsOnly.slice(2);
  }
  if (digitsOnly.startsWith('0') && digitsOnly.length === 11) {
    return digitsOnly.slice(1);
  }
  return digitsOnly;
}

export const PROPERTY_TYPES = [
  'Home',
  'Shop / Office',
  'Hospital / Clinic',
  'Factory / Commercial',
] as const;

export const REQUIREMENT_OPTIONS = [
  'Online UPS',
  'Servo Stabilizer',
  'CVT',
  'Inverter',
  'Batteries / Lithium / Exchange',
  'Solar System',
  'AMC / Repair',
] as const;

export const callbackSchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, 'Please enter your name (at least 2 characters).'),
  phone: z
    .string()
    .trim()
    .refine(
      (val) => /^[6-9]\d{9}$/.test(normalizeIndianPhone(val)),
      'Please enter a valid 10-digit mobile number.'
    ),
  city: z.string().trim().optional(),
  propertyType: z.enum(PROPERTY_TYPES),
  requirement: z.enum(REQUIREMENT_OPTIONS),
});

export type CallbackFormValues = z.infer<typeof callbackSchema>;
