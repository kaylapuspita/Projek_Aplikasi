import { Dimensions } from 'react-native';

const { width, height } = Dimensions.get('window');

export const COLORS = {
  primary: '#007AFF',
  secondary: '#509EE3',
  success: '#7ED321',
  danger: '#FF3B30',
  warning: '#FFC107',
  info: '#17A2B8',
  background: '#F8F8F8',
  white: '#FFFFFF',
  black: '#000000',
  gray: '#CCCCCC',
  lightGray: '#E0E0E0',
  darkGray: '#888888',
  text: '#333333',
  textSecondary: '#666666',
  error: '#FF3B30',
  green: '#7ED321',
  border: '#E0E0E0',
  cardBackground: '#FFFFFF',
  inputBackground: '#FFFFFF',
  buttonSecondary: '#F0F0F0',
  accentTranslucent: 'rgba(0,122,255,0.08)',
};

export const SIZES = {
  base: 8,
  font: 14,
  radius: 12,
  padding: 24,
  h1: 30,
  h2: 22,
  h3: 18,
  h4: 16,
  body1: 30,
  body2: 22,
  body3: 16,
  body4: 14,
  body5: 12,
  width,
  height,
  margin: 16,
};

export const FONTS = {
  h1: { fontSize: SIZES.h1, lineHeight: 36, fontWeight: 'bold' as const },
  h2: { fontSize: SIZES.h2, lineHeight: 30, fontWeight: 'bold' as const },
  h3: { fontSize: SIZES.h3, lineHeight: 22, fontWeight: 'bold' as const },
  h4: { fontSize: SIZES.h4, lineHeight: 20, fontWeight: 'bold' as const },
  body1: { fontSize: SIZES.body1, lineHeight: 36 },
  body2: { fontSize: SIZES.body2, lineHeight: 30 },
  body3: { fontSize: SIZES.body3, lineHeight: 22 },
  body4: { fontSize: SIZES.body4, lineHeight: 20 },
  body5: { fontSize: SIZES.body5, lineHeight: 18 },
};

// Objek Colors (dengan mapping yang konsisten untuk mencegah undefined)
export const Colors = {
  ...COLORS, // Spread semua COLORS agar tersedia di objek Colors
  red: COLORS.danger,
  grey: COLORS.gray,
  lightGrey: COLORS.lightGray,
  darkGrey: COLORS.darkGray,
  textPrimary: COLORS.text,
  placeholder: COLORS.textSecondary,
  buttonText: COLORS.white,
};

export const Spacing = {
  xs: SIZES.base * 0.5,
  sm: SIZES.base,
  md: SIZES.base * 1.5,
  lg: SIZES.base * 2,
  xl: SIZES.base * 3,
};

const appTheme = { COLORS, Colors, SIZES, FONTS, Spacing };
export default appTheme;