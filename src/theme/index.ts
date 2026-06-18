export const colors = {
  primary: '#7C4DFF',
  primaryLight: '#9E7BFF',
  primaryDark: '#5E35B1',
  background: '#0F0F0F',
  card: '#1A1A1A',
  cardElevated: '#242424',
  text: '#FFFFFF',
  textSecondary: '#A0A0A0',
  textMuted: '#666666',
  border: '#2A2A2A',
  success: '#00E676',
  warning: '#FFD740',
  error: '#FF5252',
  neonGlow: 'rgba(124, 77, 255, 0.4)',
  overlay: 'rgba(0, 0, 0, 0.6)',
  gold: '#FFC107',
  silver: '#B0BEC5',
  bronze: '#CD7F32',
} as const;

export const spacing = {
  xs: 4,
  sm: 8,
  md: 16,
  lg: 24,
  xl: 32,
  xxl: 48,
} as const;

export const borderRadius = {
  sm: 8,
  md: 12,
  lg: 16,
  xl: 24,
  full: 9999,
} as const;

export const typography = {
  hero: { fontSize: 32, fontWeight: '800' as const, letterSpacing: -0.5 },
  title: { fontSize: 24, fontWeight: '700' as const },
  subtitle: { fontSize: 18, fontWeight: '600' as const },
  body: { fontSize: 16, fontWeight: '400' as const },
  caption: { fontSize: 14, fontWeight: '400' as const },
  small: { fontSize: 12, fontWeight: '500' as const },
} as const;

export const categoryColors: Record<string, string> = {
  discovery: '#448AFF',
  photography: '#FF4081',
  social: '#00E676',
  sports: '#FFD740',
  food: '#FF6D00',
};

export const categoryLabels: Record<string, string> = {
  discovery: 'Discovery',
  photography: 'Photography',
  social: 'Social',
  sports: 'Sports',
  food: 'Food',
};

export const categoryIcons: Record<string, keyof typeof import('@expo/vector-icons').Ionicons.glyphMap> = {
  discovery: 'compass',
  photography: 'camera',
  social: 'people',
  sports: 'basketball',
  food: 'restaurant',
};

export const categoryMarkerShapes: Record<string, 'circle' | 'diamond' | 'hexagon' | 'square' | 'star'> = {
  discovery: 'diamond',
  photography: 'circle',
  social: 'hexagon',
  sports: 'star',
  food: 'square',
};
