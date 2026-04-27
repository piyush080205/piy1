// Brand tokens — "निर्भय" fearless. Warm modern-Indian palette.

export const N = {
  // Dark surfaces (user app)
  ink:         '#0F1115',
  inkSoft:     '#171A21',
  inkLine:     '#22262F',
  inkMute:     '#2A2F3A',
  ivory:       '#F5EFE3',
  ivoryDim:    '#BFB7A6',
  ivoryFaint:  '#7A7466',

  // Light surfaces (guardian web view)
  paper:       '#F8F4EC',
  paperSoft:   '#EFE8DA',
  paperLine:   '#DCD3C0',
  inkOnPaper:  '#1A1A1F',
  mutedOnPaper:'#5A574E',

  // Brand accents — warm Indian palette, shared chroma
  marigold:    '#E8A53A',
  marigoldHi:  '#F2BC5B',
  henna:       '#9C3B2C',
  teal:        '#2E7D75',
  tealSoft:    '#3FA095',

  // RESERVED: admin/guardian/post-SOS only. Never in user covert SOS.
  siren:       '#C8392E',
} as const;

export type NirbhayColor = (typeof N)[keyof typeof N];

// Font family names (loaded in app/_layout.tsx via useFonts)
export const FONTS = {
  ui:         'InterTight_400Regular',
  uiMedium:   'InterTight_500Medium',
  uiSemiBold: 'InterTight_600SemiBold',
  uiBold:     'InterTight_700Bold',
  mono:       'JetBrainsMono_400Regular',
  monoMedium: 'JetBrainsMono_500Medium',
  deva:       'TiroDevanagariHindi_400Regular',
  serif:      'Fraunces_400Regular',
  serifLight: 'Fraunces_300Light',
} as const;
