import { createTheme } from '@mui/material/styles';

export const designTokens = {
  color: {
    primary: '#315FEA',
    primaryHover: '#244FD0',
    primaryLight: '#EEF3FF',
    background: '#F5F7FB',
    surface: '#FFFFFF',
    text: '#17243A',
    secondaryText: '#8491A5',
    mutedText: '#A0AABC',
    border: '#E8ECF3',
    borderStrong: '#DCE2EC',
    success: '#15976B',
    warning: '#D99A30',
    error: '#DC5B63',
    info: '#3976E8',
  },
  radius: { small: 9, medium: 14, large: 18 },
  spacing: { unit: 8 },
};

export const theme = createTheme({
  palette: {
    mode: 'light',
    primary: { main: designTokens.color.primary, dark: designTokens.color.primaryHover, light: designTokens.color.primaryLight },
    background: { default: designTokens.color.background, paper: designTokens.color.surface },
    text: { primary: designTokens.color.text, secondary: '#65748A', disabled: designTokens.color.mutedText },
    divider: designTokens.color.border,
    success: { main: designTokens.color.success },
    warning: { main: designTokens.color.warning },
    error: { main: designTokens.color.error },
    info: { main: designTokens.color.info },
  },
  typography: {
    fontFamily: 'Inter, ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',
    h1: { fontWeight: 700, fontSize: '1.75rem', letterSpacing: '-0.04em' },
    h2: { fontWeight: 650, fontSize: '1.125rem', letterSpacing: '-0.02em' },
    body1: { fontSize: '0.875rem' },
    body2: { fontSize: '0.8125rem' },
    button: { textTransform: 'none', fontWeight: 600, fontSize: '0.8125rem' },
  },
  shape: { borderRadius: designTokens.radius.medium },
  components: {
    MuiButton: { styleOverrides: { root: { borderRadius: designTokens.radius.small, boxShadow: 'none' } } },
    MuiPaper: { styleOverrides: { root: { backgroundImage: 'none' } } },
    MuiDialog: { styleOverrides: { paper: { border: `1px solid ${designTokens.color.border}`, borderRadius: designTokens.radius.large, boxShadow: '0 24px 70px rgba(23, 36, 58, .18)' } } },
    MuiTextField: { defaultProps: { variant: 'outlined' } },
  },
});
