export interface ThemeConfig {
  primary: string;
  secondary: string;
  background: string;
  surface: string;
  textPrimary: string;
  textSecondary: string;
  accent: string;
  festival?: {
    name: string;
    greeting: string;
    bannerImageUrl: string;
  };
}

export type TabScreen = 'home' | 'bookings' | 'prescriptions' | 'profile';

export interface TabConfig {
  id: string;
  label: string;
  icon: string;
  screen: TabScreen;
}

export type BackgroundKind = 'color' | 'gradient' | 'image';

export interface SectionBackground {
  kind: BackgroundKind;
  value: string; // hex color, comma-separated gradient stops, or image URI
}

export interface SectionConfig<T = unknown> {
  id: string;
  type: string;
  background: SectionBackground;
  title: string;
  subtitle?: string;
  seeAllLink?: boolean;
  trustBadges?: { label: string; variant: 'orange' | 'green' | 'teal' | 'indigo' }[];
  items: T[];
}

export interface LayoutConfig {
  version: number;
  theme: ThemeConfig;
  tabs: TabConfig[];
  sections: SectionConfig[];
}

export interface Doctor {
  id: string;
  name: string;
  specialty: string;
  photoUrl: string;
  feeInr: number;
  languages: string[];
  clinic?: string;
  experienceYears?: number;
  rating?: number;
}

export interface Slot {
  id: string;
  doctorId: string;
  startsAt: string; // e.g. "09:30 AM" or ISO
  endsAt: string;   // e.g. "10:00 AM" or ISO
  available: boolean;
}

export type MedicineTiming = 'morning' | 'afternoon' | 'night';

export interface Medicine {
  id: string;
  name: string;
  dose: string;
  days: number;
  timing: MedicineTiming[];
  instructions?: string;
}

export interface Prescription {
  id: string;
  issuedAt: string;
  doctorName: string;
  doctorSpecialty?: string;
  clinicName: string;
  diagnosis?: string;
  medicines: Medicine[];
}

export interface Booking {
  id: string;
  doctorId: string;
  doctorName: string;
  specialty: string;
  slotId: string;
  date: string;
  startsAt: string;
  endsAt: string;
  feeInr: number;
  clinicName: string;
  status: 'confirmed' | 'cancelled';
  createdAt: string;
}

export interface ServiceItem {
  id: string;
  name: string;
  price: number;
  originalPrice?: number;
  image: string;
  badge?: string;
  duration?: string;
  category?: string;
  description?: string;
}

export interface CategoryChipItem {
  id: string;
  label: string;
  icon: string;
  badge?: string;
  badgeVariant?: 'orange' | 'green' | 'teal' | 'indigo' | 'saffron';
  subtitle?: string;
  highlight?: boolean;
}

export interface QuickActionItem {
  id: string;
  label: string;
  icon: string;
  subtitle: string;
  hindiLabel?: string;
  badge?: string;
  badgeVariant?: 'darkGreen' | 'orange';
  bgVariant?: 'mint' | 'peach' | 'cyan';
  screenTarget: TabScreen;
}

export interface OfferStripItem {
  id: string;
  message: string;
  code?: string;
  discount?: string;
}

export interface HeroBannerItem {
  id: string;
  greetingTelugu?: string;
  greetingHindi?: string;
  title: string;
  subtitle: string;
  badgeText: string;
  statsText: string;
  clinicName: string;
  imageUri?: string;
  hubName?: string;
  deliveryTime?: string;
  patientName?: string;
  searchPlaceholder?: string;
  doseInfo?: {
    medicineName: string;
    time: string;
    subtext: string;
    doseUnit: string;
  };
}
