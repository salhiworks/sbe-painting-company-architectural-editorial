// LIMNER's colours. Two kinds, on purpose:
//  - ACCENTS colour buttons and links. Every one keeps chalk text readable on
//    it and stays readable as text on chalk (WCAG AA, 4.5:1 or more) — the
//    owner picks one in the dashboard and cannot pick anything else.
//  - PAINTS are the swatches of the finish schedule: paint colours shown as
//    chips, never as text, so any of them is safe.

export const ACCENTS = [
  { value: '#9c5840', label: 'Clay' }, // 4.84:1 on chalk
  { value: '#4a4f40', label: 'Moss' }, // 7.56:1
  { value: '#2f4a3f', label: 'Deep green' }, // 8.65:1
  { value: '#7a3b34', label: 'Oxblood' }, // 7.51:1
  { value: '#3f5566', label: 'Slate' }, // 6.95:1
] as const;

export const PAINTS = [
  { value: '#f5f2eb', label: 'Chalk' },
  { value: '#d4c7b4', label: 'Linen' },
  { value: '#777c68', label: 'Sage' },
  { value: '#a45e45', label: 'Clay' },
  { value: '#4a4f40', label: 'Moss' },
  { value: '#2f4a3f', label: 'Deep green' },
  { value: '#7a3b34', label: 'Oxblood' },
  { value: '#3f5566', label: 'Slate' },
  { value: '#c9a46a', label: 'Ochre' },
  { value: '#d9b3a3', label: 'Plaster pink' },
  { value: '#242722', label: 'Ink' },
] as const;

export const DEFAULT_ACCENT = ACCENTS[0].value;

/** The paint's name for a swatch value (or null for a value the design does not know). */
export function paintName(value: unknown): string | null {
  return PAINTS.find((p) => p.value === value)?.label ?? null;
}

/** A darker shade of an approved accent for hover and pressed states. */
export function accentHover(value: string): string {
  const n = parseInt(value.slice(1), 16);
  const ch = (shift: number) => Math.round(((n >> shift) & 255) * 0.82);
  return `#${[16, 8, 0].map((s) => ch(s).toString(16).padStart(2, '0')).join('')}`;
}
