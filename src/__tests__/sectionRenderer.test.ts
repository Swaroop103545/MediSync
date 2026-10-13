import React from 'react';
import { SectionRenderer } from '../components/sections/SectionRenderer';
import { SectionConfig } from '../api/types';

// Mock dependencies
jest.mock('../theme/ThemeContext', () => ({
  useAppTheme: () => ({
    colors: {
      primary: '#0E7490',
      secondary: '#0284C7',
      background: '#F8FAFC',
      surface: '#FFFFFF',
      textPrimary: '#0F172A',
      textSecondary: '#64748B',
      accent: '#0D9488',
      primaryLight: '#F0F9FF',
      accentLight: '#ECFDF5',
      border: '#E2E8F0',
      divider: '#F1F5F9',
    },
    spacing: { xs: 4, sm: 8, md: 16, lg: 24, xl: 32 },
    radii: { xs: 4, sm: 8, md: 12, lg: 16, full: 9999 },
    typography: {
      body: { fontSize: 15, lineHeight: 22, fontWeight: '400' },
      bodySm: { fontSize: 13, lineHeight: 18, fontWeight: '400' },
      h3: { fontSize: 19, lineHeight: 26, fontWeight: '600' },
      caption: { fontSize: 12, lineHeight: 16, fontWeight: '500' },
    },
    minTouchTarget: 44,
    isFestival: false,
  }),
}));

describe('SectionRenderer Resilience', () => {
  test('returns null and does not crash when section is undefined or null', () => {
    expect(SectionRenderer({ section: null as any })).toBeNull();
    expect(SectionRenderer({ section: undefined as any })).toBeNull();
  });

  test('returns null and does not crash when section has an unknown type', () => {
    const unknownSection: SectionConfig = {
      id: 'unknown-99',
      type: 'mystery_spin_the_wheel_ar_drone_delivery',
      title: 'Unknown Widget',
      background: { kind: 'color', value: '#FFFFFF' },
      items: [{ foo: 'bar' }],
    };

    const rendered = SectionRenderer({ section: unknownSection });
    expect(rendered).toBeNull();
  });

  test('returns valid React element when section has a known type like offer_strip', () => {
    const offerSection: SectionConfig = {
      id: 'offer-1',
      type: 'offer_strip',
      title: 'Festival Offer',
      background: { kind: 'color', value: '#FEF3C7' },
      items: [
        {
          id: 'item-1',
          message: '⚡ 20% discount on tests',
          code: 'CARE20',
        },
      ],
    };

    const element = SectionRenderer({ section: offerSection });
    expect(element).not.toBeNull();
    expect(React.isValidElement(element)).toBe(true);
  });
});
