export const theme = {
  colors: {
    primary: '#E85D04',
    primaryLight: '#F48C06',
    primaryDark: '#DC2F02',
    secondary: '#264653',
    accent: '#2A9D8F',
    background: '#FAFBFC',
    surface: '#FFFFFF',
    text: {
      primary: '#1A1A2E',
      secondary: '#4A4A68',
      muted: '#8888A0',
    },
    border: '#E8E8EF',
    success: '#10B981',
    warning: '#F59E0B',
  },
  fonts: {
    primary: 'var(--font-geist-sans)',
    display: 'var(--font-geist-sans)',
  },
  shadows: {
    sm: '0 1px 3px rgba(0,0,0,0.08)',
    md: '0 4px 12px rgba(0,0,0,0.1)',
    lg: '0 8px 30px rgba(0,0,0,0.12)',
  },
  borderRadius: {
    sm: '8px',
    md: '12px',
    lg: '16px',
    xl: '24px',
  },
  spacing: {
    xs: '4px',
    sm: '8px',
    md: '16px',
    lg: '24px',
    xl: '32px',
    xxl: '48px',
  },
} as const;

export type Theme = typeof theme;
