import { NORMAL_LAYOUT_CONFIG } from '../api/configs/normalConfig';
import { FESTIVAL_LAYOUT_CONFIG } from '../api/configs/festivalConfig';
import { LayoutConfig } from '../api/types';

describe('LayoutConfig Schema Validation', () => {
  const validateConfigStructure = (config: LayoutConfig) => {
    // 1. Version must be a positive number
    expect(typeof config.version).toBe('number');
    expect(config.version).toBeGreaterThan(0);

    // 2. Theme must have all mandatory palette tokens
    expect(config.theme).toBeDefined();
    expect(config.theme.primary).toMatch(/^#[0-9A-Fa-f]{6}$/);
    expect(config.theme.secondary).toMatch(/^#[0-9A-Fa-f]{6}$/);
    expect(config.theme.background).toMatch(/^#[0-9A-Fa-f]{6}$/);
    expect(config.theme.surface).toMatch(/^#[0-9A-Fa-f]{6}$/);
    expect(config.theme.textPrimary).toMatch(/^#[0-9A-Fa-f]{6}$/);
    expect(config.theme.textSecondary).toMatch(/^#[0-9A-Fa-f]{6}$/);
    expect(config.theme.accent).toMatch(/^#[0-9A-Fa-f]{6}$/);

    // 3. Tabs must be non-empty and map to valid screens
    expect(Array.isArray(config.tabs)).toBe(true);
    expect(config.tabs.length).toBeGreaterThanOrEqual(4);
    const validScreens = ['home', 'bookings', 'prescriptions', 'profile'];
    config.tabs.forEach((tab) => {
      expect(typeof tab.id).toBe('string');
      expect(typeof tab.label).toBe('string');
      expect(typeof tab.icon).toBe('string');
      expect(validScreens).toContain(tab.screen);
    });

    // 4. Sections must have valid background and items array
    expect(Array.isArray(config.sections)).toBe(true);
    expect(config.sections.length).toBeGreaterThan(0);
    config.sections.forEach((sec) => {
      expect(typeof sec.id).toBe('string');
      expect(typeof sec.type).toBe('string');
      expect(['color', 'gradient', 'image']).toContain(sec.background.kind);
      expect(typeof sec.background.value).toBe('string');
      expect(Array.isArray(sec.items)).toBe(true);
    });
  };

  test('validates Normal day config conforms to LayoutConfig schema', () => {
    validateConfigStructure(NORMAL_LAYOUT_CONFIG);
    expect(NORMAL_LAYOUT_CONFIG.theme.festival).toBeUndefined();
    expect(NORMAL_LAYOUT_CONFIG.theme.primary).toBe('#156665');
  });

  test('validates Diwali Festival day config conforms to LayoutConfig schema', () => {
    validateConfigStructure(FESTIVAL_LAYOUT_CONFIG);
    expect(FESTIVAL_LAYOUT_CONFIG.theme.festival).toBeDefined();
    expect(FESTIVAL_LAYOUT_CONFIG.theme.festival?.name).toContain('Diwali');
    expect(FESTIVAL_LAYOUT_CONFIG.theme.primary).toBe('#C2410C');
  });

  test('switching from Normal to Festival alters section ordering without code change', () => {
    const normalFirstSection = NORMAL_LAYOUT_CONFIG.sections[0].type;
    const festivalFirstSection = FESTIVAL_LAYOUT_CONFIG.sections[0].type;

    // Normal day starts with hero_banner, Festival promotes offer_strip to the top
    expect(normalFirstSection).toBe('hero_banner');
    expect(festivalFirstSection).toBe('offer_strip');
    expect(normalFirstSection).not.toBe(festivalFirstSection);
  });

  test('contains unknown section types for resilience verification', () => {
    const unknownNormal = NORMAL_LAYOUT_CONFIG.sections.find(
      (s) => s.type === 'promotional_augmented_reality_widget'
    );
    expect(unknownNormal).toBeDefined();

    const unknownFestival = FESTIVAL_LAYOUT_CONFIG.sections.find(
      (s) => s.type === 'festival_sky_lanterns_canvas_v2'
    );
    expect(unknownFestival).toBeDefined();
  });
});
