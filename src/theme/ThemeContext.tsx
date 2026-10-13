import React, { createContext, useContext, useMemo } from 'react';
import { useAppSelector } from '../store';
import { ThemeConfig } from '../api/types';
import { mixColors, pickOnColor, withAlpha } from './colorUtils';

export interface FullAppTheme {
  colors: {
    primary: string;
    secondary: string;
    background: string;
    surface: string;
    textPrimary: string;
    textSecondary: string;
    accent: string;
    onPrimary: string;
    onAccent: string;
    primaryLight: string;
    accentLight: string;
    border: string;
    divider: string;
    cardBackground: string;
    success: string;
    warning: string;
    error: string;
    badgeBackground: string;
    chipSelected: string;
    chipUnselected: string;
    chipBorder: string;
    offerBackground: string;
    offerBorder: string;
    offerText: string;
    offerAccent: string;
    tileMint: string;
    tilePeach: string;
    tileCyan: string;
    tileMintIcon: string;
    tilePeachIcon: string;
    tileCyanIcon: string;
    shadow: string;
    overlay: string;
    star: string;
    whatsApp: string;
    whatsAppLight: string;
    destructive: string;
    mutedDot: string;
    festivePillBg: string;
    festivePillBorder: string;
    festivePillText: string;
    configPillBg: string;
    configPillBorder: string;
    configPillText: string;
    liveIndicator: string;
    cachedTagBg: string;
    cachedTagText: string;
    heroSubtext: string;
    heroPill: string;
    searchPlaceholder: string;
    doseTimeBadge: string;
    red: string;
  };
  spacing: {
    xxs: number;
    xs: number;
    sm: number;
    md: number;
    lg: number;
    xl: number;
    xxl: number;
  };
  radii: {
    xs: number;
    sm: number;
    md: number;
    lg: number;
    xl: number;
    full: number;
  };
  typography: {
    caption: { fontSize: number; lineHeight: number; fontWeight: '400' | '500' | '600' | '700' };
    bodySm: { fontSize: number; lineHeight: number; fontWeight: '400' | '500' | '600' | '700' };
    body: { fontSize: number; lineHeight: number; fontWeight: '400' | '500' | '600' | '700' };
    bodyLg: { fontSize: number; lineHeight: number; fontWeight: '400' | '500' | '600' | '700' };
    h3: { fontSize: number; lineHeight: number; fontWeight: '400' | '500' | '600' | '700' };
    h2: { fontSize: number; lineHeight: number; fontWeight: '400' | '500' | '600' | '700' };
    h1: { fontSize: number; lineHeight: number; fontWeight: '400' | '500' | '600' | '700' };
    hero: { fontSize: number; lineHeight: number; fontWeight: '400' | '500' | '600' | '700' | '800' };
  };
  minTouchTarget: number;
  isFestival: boolean;
  festival?: ThemeConfig['festival'];
}

const ThemeContext = createContext<FullAppTheme | null>(null);

export const ThemeProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const configTheme = useAppSelector((state) => state.config.data.theme);
  const isFestival = Boolean(configTheme.festival);

  const theme: FullAppTheme = useMemo(() => {
    const { primary, secondary, background, surface, textPrimary, textSecondary, accent } =
      configTheme;

    const onPrimary = pickOnColor(primary);
    const onAccent = pickOnColor(accent);
    const primaryLight = mixColors(background, primary, 0.14);
    const accentLight = mixColors(background, accent, 0.18);
    const border = mixColors(background, textSecondary, 0.22);
    const divider = mixColors(background, textSecondary, 0.1);
    const success = mixColors(primary, '#22C55E', 0.45);
    const warning = mixColors(accent, '#F59E0B', 0.55);
    const error = mixColors(secondary, '#EF4444', 0.5);

    return {
      colors: {
        primary,
        secondary,
        background,
        surface,
        textPrimary,
        textSecondary,
        accent,
        onPrimary,
        onAccent,
        primaryLight,
        accentLight,
        border,
        divider,
        cardBackground: surface,
        success,
        warning,
        error,
        badgeBackground: accentLight,
        chipSelected: primary,
        chipUnselected: surface,
        chipBorder: border,
        offerBackground: isFestival ? accentLight : primaryLight,
        offerBorder: isFestival ? mixColors(accent, border, 0.5) : mixColors(primary, border, 0.35),
        offerText: isFestival ? mixColors(textPrimary, accent, 0.35) : mixColors(textPrimary, primary, 0.25),
        offerAccent: isFestival ? accent : primary,
        tileMint: primaryLight,
        tilePeach: mixColors(background, warning, 0.2),
        tileCyan: mixColors(background, secondary, 0.16),
        tileMintIcon: primary,
        tilePeachIcon: warning,
        tileCyanIcon: secondary,
        shadow: withAlpha(textPrimary, 0.12),
        overlay: withAlpha(textPrimary, 0.45),
        star: accent,
        whatsApp: success,
        whatsAppLight: mixColors(background, success, 0.15),
        destructive: error,
        mutedDot: textSecondary,
        festivePillBg: accentLight,
        festivePillBorder: accent,
        festivePillText: mixColors(textPrimary, accent, 0.4),
        configPillBg: primaryLight,
        configPillBorder: mixColors(primary, border, 0.4),
        configPillText: mixColors(textPrimary, primary, 0.35),
        liveIndicator: success,
        cachedTagBg: accentLight,
        cachedTagText: mixColors(textPrimary, warning, 0.45),
        heroSubtext: withAlpha(onPrimary, 0.88),
        heroPill: withAlpha(onPrimary, 0.18),
        searchPlaceholder: textSecondary,
        doseTimeBadge: mixColors(background, warning, 0.22),
        red: '#FF0000',
      },
      spacing: {
        xxs: 2,
        xs: 4,
        sm: 8,
        md: 16,
        lg: 24,
        xl: 32,
        xxl: 40,
      },
      radii: {
        xs: 4,
        sm: 8,
        md: 12,
        lg: 16,
        xl: 24,
        full: 9999,
      },
      typography: {
        caption: { fontSize: 12, lineHeight: 18, fontWeight: '500' },
        bodySm: { fontSize: 14, lineHeight: 20, fontWeight: '400' },
        body: { fontSize: 16, lineHeight: 24, fontWeight: '400' },
        bodyLg: { fontSize: 18, lineHeight: 26, fontWeight: '500' },
        h3: { fontSize: 20, lineHeight: 28, fontWeight: '600' },
        h2: { fontSize: 24, lineHeight: 32, fontWeight: '700' },
        h1: { fontSize: 28, lineHeight: 36, fontWeight: '700' },
        hero: { fontSize: 30, lineHeight: 38, fontWeight: '800' },
      },
      minTouchTarget: 44,
      isFestival,
      festival: configTheme.festival,
    };
  }, [configTheme, isFestival]);

  return <ThemeContext.Provider value={theme}>{children}</ThemeContext.Provider>;
};

export const useAppTheme = (): FullAppTheme => {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error('useAppTheme must be used within a ThemeProvider');
  }
  return context;
};
