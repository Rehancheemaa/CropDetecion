export const colors = {
  background: '#F4F7F1',
  backgroundDeep: '#EAF2EA',
  surface: '#FFFFFF',
  surfaceMuted: '#EDF4ED',
  ink: '#10251C',
  inkSoft: '#334C40',
  muted: '#687D72',
  border: '#DCE7DE',
  primary: '#156B4A',
  primaryDark: '#0A3529',
  primaryBright: '#1C8B60',
  primarySoft: '#DDF2E6',
  lime: '#D6F27D',
  amber: '#E7A53A',
  amberSoft: '#FFF1D8',
  rice: '#18865A',
  riceSoft: '#E1F4EA',
  corn: '#D8871B',
  cornSoft: '#FFF0D6',
  wheat: '#AD7A1D',
  wheatSoft: '#FAF0CF',
  danger: '#B94B3D',
  dangerSoft: '#FCEAE6',
  white: '#FFFFFF',
  whiteMuted: 'rgba(255,255,255,0.72)',
};

export const gradients = {
  screen: ['#F9FBF7', '#EEF5EE'] as const,
  hero: ['#092F25', '#145B43'] as const,
  primary: ['#1B855D', '#115D43'] as const,
  result: ['#0B392C', '#146149'] as const,
  photoFade: ['rgba(7, 28, 21, 0)', 'rgba(7, 28, 21, 0.78)'] as const,
};

export const radii = {
  sm: 12,
  md: 16,
  lg: 22,
  xl: 28,
  pill: 999,
};

export const shadows = {
  card: {
    boxShadow: '0px 8px 18px rgba(22, 59, 45, 0.08)',
  },
  floating: {
    boxShadow: '0px 12px 24px rgba(10, 53, 41, 0.18)',
  },
};

export const type = {
  eyebrow: {
    fontSize: 11,
    fontWeight: '800' as const,
    letterSpacing: 1.5,
    textTransform: 'uppercase' as const,
  },
  title: {
    color: colors.ink,
    fontWeight: '800' as const,
    letterSpacing: -0.8,
  },
  body: {
    color: colors.inkSoft,
    fontSize: 15,
    lineHeight: 23,
  },
};
