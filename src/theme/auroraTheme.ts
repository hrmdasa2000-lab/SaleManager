export type ThemeMode = 'light' | 'dark';

export interface AuroraTheme {
  mode: ThemeMode;
  backgroundBase: string;
  auroraBlobs: {
    sky: string;
    pink: string;
    mint: string;
  };
  glassSurface: string;
  glassBorder: string;
  glassNavSurface: string;
  textPrimary: string;
  textSecondary: string;
  textMuted: string;
  badgeBg: string;
  badgeText: string;
  primaryGradient: [string, string, string];
  ringTrack: string;
  chipInactiveBg: string;
  chipInactiveText: string;
  inputBg: string;
  modalBg: string;
  statusColors: {
    Paid: { bg: string; text: string };
    Shipping: { bg: string; text: string };
    Pending: { bg: string; text: string };
  };
}

export const lightAuroraTheme: AuroraTheme = {
  mode: 'light',
  backgroundBase: '#F0F9FF',
  auroraBlobs: {
    sky: 'rgba(186, 230, 253, 0.85)',
    pink: 'rgba(251, 207, 232, 0.80)',
    mint: 'rgba(167, 243, 208, 0.78)',
  },
  glassSurface: 'rgba(255, 255, 255, 0.76)',
  glassBorder: 'rgba(255, 255, 255, 0.92)',
  glassNavSurface: 'rgba(255, 255, 255, 0.88)',
  textPrimary: '#0F172A',
  textSecondary: '#334155',
  textMuted: '#64748B',
  badgeBg: 'rgba(255, 255, 255, 0.8)',
  badgeText: '#0284C7',
  primaryGradient: ['#0EA5E9', '#6366F1', '#EC4899'],
  ringTrack: '#E2E8F0',
  chipInactiveBg: 'rgba(255, 255, 255, 0.7)',
  chipInactiveText: '#475569',
  inputBg: 'rgba(255, 255, 255, 0.85)',
  modalBg: '#FFFFFF',
  statusColors: {
    Paid: { bg: '#D1FAE5', text: '#047857' },
    Shipping: { bg: '#E0F2FE', text: '#0369A1' },
    Pending: { bg: '#FEF3C7', text: '#B45309' },
  },
};

export const darkAuroraTheme: AuroraTheme = {
  mode: 'dark',
  backgroundBase: '#070B19',
  auroraBlobs: {
    sky: 'rgba(14, 165, 233, 0.28)',
    pink: 'rgba(236, 72, 153, 0.24)',
    mint: 'rgba(16, 185, 129, 0.22)',
  },
  glassSurface: 'rgba(15, 23, 42, 0.72)',
  glassBorder: 'rgba(255, 255, 255, 0.14)',
  glassNavSurface: 'rgba(15, 23, 42, 0.88)',
  textPrimary: '#F8FAFC',
  textSecondary: '#CBD5E1',
  textMuted: '#94A3B8',
  badgeBg: 'rgba(56, 189, 248, 0.16)',
  badgeText: '#38BDF8',
  primaryGradient: ['#38BDF8', '#818CF8', '#F472B6'],
  ringTrack: 'rgba(148, 163, 184, 0.22)',
  chipInactiveBg: 'rgba(30, 41, 59, 0.75)',
  chipInactiveText: '#CBD5E1',
  inputBg: 'rgba(30, 41, 59, 0.85)',
  modalBg: '#0F172A',
  statusColors: {
    Paid: { bg: 'rgba(16, 185, 129, 0.22)', text: '#34D399' },
    Shipping: { bg: 'rgba(14, 165, 233, 0.22)', text: '#38BDF8' },
    Pending: { bg: 'rgba(245, 158, 11, 0.22)', text: '#FBBF24' },
  },
};
