import { LayoutConfig, ServiceItem } from '../types';
import { MOCK_DOCTORS, MOCK_SERVICES } from '../mockData';

// Festival discounted services
const FESTIVAL_SERVICES: ServiceItem[] = MOCK_SERVICES.map((s, idx) => ({
  ...s,
  price: Math.round(s.price * 0.8), // 20% festival discount
  originalPrice: s.price,
  badge: idx === 0 ? '🪔 Diwali Special 20% Off' : (idx === 1 ? 'Free Sugar Strip' : s.badge),
}));

export const FESTIVAL_LAYOUT_CONFIG: LayoutConfig = {
  version: 2,
  theme: {
    primary: '#C2410C',      // Deep festive saffron / terracotta
    secondary: '#B45309',    // Golden marigold
    background: '#FFFBEB',   // Warm festive cream / ghee lamp hue
    surface: '#FFFFFF',      // Crisp card surface
    textPrimary: '#451A03',  // Rich warm roasted walnut
    textSecondary: '#92400E',// Warm amber
    accent: '#F59E0B',       // Glowing diya gold
    festival: {
      name: 'Diwali Aarogya Mahotsav',
      greeting: 'Shubh Deepavali 🪔 దీపావళి శుభాకాంక్షలు!',
      bannerImageUrl: 'https://images.unsplash.com/photo-1605647540924-852290f6b0d5?auto=format&fit=crop&w=1200&q=80',
    },
  },
  tabs: [
    { id: 'tab-home', label: 'Festival Home', icon: 'sparkles', screen: 'home' },
    { id: 'tab-bookings', label: 'Doctor Visit', icon: 'calendar', screen: 'bookings' },
    { id: 'tab-prescriptions', label: 'Medicines', icon: 'document-text', screen: 'prescriptions' },
    { id: 'tab-profile', label: 'Profile', icon: 'person', screen: 'profile' },
  ],
  sections: [
    {
      id: 'sec-offer-diwali',
      type: 'offer_strip',
      title: 'Diwali Festive Aarogya Benefit',
      background: {
        kind: 'gradient',
        value: '#FEF3C7,#FDE68A,#F59E0B',
      },
      items: [
        {
          id: 'offer-fest-1',
          message: '🪔 Diwali Gift: Free Blood Sugar & BP check for elders with every family doctor visit! Use DIWALI25 for 25% off lab tests.',
          code: 'DIWALI25',
          discount: 'Flat ₹300 OFF',
        },
      ],
    },
    {
      id: 'sec-hero-diwali',
      type: 'hero_banner',
      title: 'Diwali Aarogya Mahotsav',
      background: {
        kind: 'gradient',
        value: '#7C2D12,#C2410C,#EA580C',
      },
      items: [
        {
          id: 'hero-fest-1',
          greetingTelugu: 'దీపావళి శుభాకాంక్షలు!',
          greetingHindi: 'शुभ दीपावली',
          title: 'Diwali Aarogya Mahotsav',
          subtitle: 'Gift health checkups to parents & family this Diwali across Hyderabad & Vijayawada',
          hubName: 'MADHAPUR HUB',
          deliveryTime: '15 min delivery',
          badgeText: '🪔 Diwali Special Edition',
          statsText: 'Clinics Open on Festival Days • Free Festive Health Report',
          clinicName: 'Dr. Reddy Clinic • Open',
          doseInfo: {
            medicineName: 'Next Dose: Metformin 500mg',
            time: '1:30 PM',
            subtext: 'After Lunch (दोपहर भोजन के बाद) • 1 tablet',
            doseUnit: '1 tablet',
          },
          imageUri: 'https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?auto=format&fit=crop&w=1000&q=80',
        },
      ],
    },
    {
      id: 'sec-services-diwali',
      type: 'service_grid',
      title: 'Festive Family Health Packages (20% OFF)',
      background: {
        kind: 'color',
        value: '#FFFBEB',
      },
      items: FESTIVAL_SERVICES,
    },
    {
      id: 'sec-quick-diwali',
      type: 'quick_actions',
      title: 'Festive Care Shortcuts',
      background: {
        kind: 'color',
        value: '#FEF3C7',
      },
      items: [
        { id: 'qa-1', label: 'Diwali Doctor Visit', subtitle: 'Priority check-in', icon: 'calendar', screenTarget: 'bookings' },
        { id: 'qa-2', label: 'Diwali Pill Alert', subtitle: 'Never miss festival dose', icon: 'alarm', screenTarget: 'prescriptions' },
        { id: 'qa-3', label: 'WhatsApp Rx', subtitle: 'Prescriptions on phone', icon: 'document-text', screenTarget: 'prescriptions' },
        { id: 'qa-4', label: 'Telugu/Hindi Care', subtitle: 'Family doctor support', icon: 'people', screenTarget: 'profile' },
      ],
    },
    {
      id: 'sec-chips-diwali',
      type: 'category_chips',
      title: 'Festival Services',
      background: {
        kind: 'color',
        value: '#FFFFFF',
      },
      items: [
        { id: 'cat-f1', label: '🪔 Diwali Health Gifts', icon: 'gift', badge: 'Special' },
        { id: 'cat-f2', label: 'Elderly Heart & BP', icon: 'heart', badge: '25% Off' },
        { id: 'cat-f3', label: 'Festival Diet Consult', icon: 'nutrition' },
        { id: 'cat-f4', label: 'Home Lab Tests', icon: 'flask', badge: 'Same Day' },
        { id: 'cat-f5', label: 'Emergency Care', icon: 'medical' },
      ],
    },
    {
      id: 'sec-doctors-diwali',
      type: 'doctor_carousel',
      title: 'Consult Available Doctors on Festival Days',
      background: {
        kind: 'color',
        value: '#FFFFFF',
      },
      items: MOCK_DOCTORS,
    },
    {
      id: 'sec-unknown-fireworks',
      type: 'festival_sky_lanterns_canvas_v2',
      title: 'Unknown Festive Widget (Testing Safe Skip)',
      background: {
        kind: 'color',
        value: '#FDE68A',
      },
      items: [{ test: 'should_render_nothing_gracefully' }],
    },
  ],
};
