import type { ModelVariant } from './ParametricModel';

// Maps each catalogue product to the 3D variant that matches its photos:
// shape, proportions, and colors. Products not listed here fall back to
// their model_kind's base shape via LEGACY_KIND_MAP.
export const PRODUCT_VARIANTS: Record<string, ModelVariant> = {
  'vondel-lounge-chair': { kind: 'chair', fabricColor: '#9aa0a6', frameColor: '#b08d63' },
  'aalto-armchair': { kind: 'chair_arms', fabricColor: '#b9b3a8', frameColor: '#6b5844' },
  'solvei-woven-chair': { kind: 'chair', fabricColor: '#d9a441', frameColor: '#3d3d3d' },
  'meridian-side-table': { kind: 'table', frameColor: '#b08d63', legColor: '#5e4a38' },
  'fjord-console': { kind: 'console', frameColor: '#7a5c40', legColor: '#4a3828' },
  'sten-stool': { kind: 'stool', frameColor: '#c9a876', legColor: '#4a5a6a' },
  'lyra-floor-lamp': { kind: 'floor_lamp', shadeColor: '#efe8d8', stemColor: '#c9a24b' },
  'nook-reading-lamp': { kind: 'table_lamp', shadeColor: '#efe8d8', stemColor: '#c9a24b' },
  'orbit-floor-speaker': { kind: 'speaker' },
  'field-headphones': { kind: 'headphones', cupColor: '#f2f0ec' },
  'terra-vase': { kind: 'vase_ribbed', ceramicColor: '#d4a86a' },
  'munin-sphere-vase': { kind: 'vase_sphere', ceramicColor: '#f2efe8' },
};

// Old database model_kind values mapped to the closest base shape.
export const LEGACY_KIND_MAP: Record<string, ModelVariant> = {
  chair: { kind: 'chair' },
  table: { kind: 'table' },
  console: { kind: 'console' },
  lamp: { kind: 'floor_lamp' },
  speaker: { kind: 'speaker' },
  headphones: { kind: 'headphones' },
  vase: { kind: 'vase_ribbed' },
};

export function resolveVariant(productSlug: string | undefined, modelKind: string): ModelVariant {
  const bySlug = productSlug ? PRODUCT_VARIANTS[productSlug] : undefined;
  if (bySlug) return bySlug;
  return LEGACY_KIND_MAP[modelKind] ?? { kind: modelKind };
}
