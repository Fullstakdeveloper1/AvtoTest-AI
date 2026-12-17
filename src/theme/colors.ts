export type ThemeMode = 'dark' | 'light' | 'system';

export interface ThemeColors {
  background: string;
  backgroundSecondary: string;
  card: string;
  cardElevated: string;
  cardPressed: string;
  border: string;
  borderLight: string;
  borderHighlight: string;
  primary: string;
  primaryGradientStart: string;
  primaryGradientEnd: string;
  cyan: string;
  cyanLight: string;
  accentGreen: string;
  accentGreenDark: string;
  accentAmber: string;
  accentRose: string;
  accentPurple: string;
  accentBlue: string;
  aiGradientStart: string;
  aiGradientMiddle: string;
  aiGradientEnd: string;
  aiGlow: string;
  textPrimary: string;
  textSecondary: string;
  textMuted: string;
  textInverse: string;
  success: string;
  error: string;
  warning: string;
  info: string;
  overlay: string;
  glass: string;
}

export const DarkThemeColors: ThemeColors = {
  background: '#0B0F19',
  backgroundSecondary: '#111827',
  card: '#151E32',
  cardElevated: '#1D2843',
  cardPressed: '#243254',
  border: '#22304C',
  borderLight: '#32456C',
  borderHighlight: '#6366F1',
  primary: '#6366F1',
  primaryGradientStart: '#8B5CF6',
  primaryGradientEnd: '#6366F1',
  cyan: '#06B6D4',
  cyanLight: '#22D3EE',
  accentGreen: '#10B981',
  accentGreenDark: '#059669',
  accentAmber: '#F59E0B',
  accentRose: '#F43F5E',
  accentPurple: '#A855F7',
  accentBlue: '#3B82F6',
  aiGradientStart: '#7C3AED',
  aiGradientMiddle: '#6366F1',
  aiGradientEnd: '#06B6D4',
  aiGlow: 'rgba(99, 102, 241, 0.25)',
  textPrimary: '#F9FAFB',
  textSecondary: '#94A3B8',
  textMuted: '#64748B',
  textInverse: '#0B0F19',
  success: '#10B981',
  error: '#EF4444',
  warning: '#F59E0B',
  info: '#06B6D4',
  overlay: 'rgba(11, 15, 25, 0.85)',
  glass: 'rgba(21, 30, 50, 0.75)',
};

export const LightThemeColors: ThemeColors = {
  background: '#F1F5F9',
  backgroundSecondary: '#FFFFFF',
  card: '#FFFFFF',
  cardElevated: '#F8FAFC',
  cardPressed: '#E2E8F0',
  border: '#CBD5E1',
  borderLight: '#E2E8F0',
  borderHighlight: '#6366F1',
  primary: '#6366F1',
  primaryGradientStart: '#8B5CF6',
  primaryGradientEnd: '#6366F1',
  cyan: '#0284C7',
  cyanLight: '#0EA5E9',
  accentGreen: '#10B981',
  accentGreenDark: '#059669',
  accentAmber: '#D97706',
  accentRose: '#E11D48',
  accentPurple: '#9333EA',
  accentBlue: '#2563EB',
  aiGradientStart: '#7C3AED',
  aiGradientMiddle: '#6366F1',
  aiGradientEnd: '#06B6D4',
  aiGlow: 'rgba(99, 102, 241, 0.15)',
  textPrimary: '#0F172A',
  textSecondary: '#475569',
  textMuted: '#94A3B8',
  textInverse: '#FFFFFF',
  success: '#10B981',
  error: '#DC2626',
  warning: '#D97706',
  info: '#0284C7',
  overlay: 'rgba(15, 23, 42, 0.6)',
  glass: 'rgba(255, 255, 255, 0.85)',
};

export const Colors = DarkThemeColors;
