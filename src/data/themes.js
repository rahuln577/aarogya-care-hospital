export const DESIGN_THEMES = [
  {
    id: 'editorial',
    name: 'Editorial Forest',
    subtitle: 'Mayo Clinic / Manipal Calm',
    fonts: 'Source Serif 4 + Inter',
    swatches: ['#FAF9F6', '#0B4F54', '#18222F'],
  },
  {
    id: 'royal',
    name: 'Heritage Navy',
    subtitle: 'Apollo / Mount Sinai Prestige',
    fonts: 'Playfair Display + Inter',
    swatches: ['#F9FAFC', '#102F54', '#0E1F36'],
  },
  {
    id: 'cobalt',
    name: 'Modern Clinical Blue',
    subtitle: 'Cleveland Clinic / SPARSH Clarity',
    fonts: 'Plus Jakarta Sans + Inter',
    swatches: ['#F7F9FC', '#1D4ED8', '#0F172A'],
  },
  {
    id: 'warmth',
    name: 'Botanical Sage',
    subtitle: 'Human-First Healing Sanctuary',
    fonts: 'Lora + DM Sans',
    swatches: ['#FBF8F3', '#2D5A4C', '#232724'],
  },
];

export const VALID_THEME_IDS = DESIGN_THEMES.map((t) => t.id);
