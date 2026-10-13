# 🏥 Tapza Care — Zepto-Style Remote-Config Mobile App

<p align="center">
  <img src="https://img.shields.io/badge/React_Native-0.86.3-61DAFB?style=for-the-badge&logo=react&logoColor=black" alt="React Native" />
  <img src="https://img.shields.io/badge/Expo_SDK-57.0-000020?style=for-the-badge&logo=expo&logoColor=white" alt="Expo" />
  <img src="https://img.shields.io/badge/TypeScript-6.0-3178C6?style=for-the-badge&logo=typescript&logoColor=white" alt="TypeScript" />
  <img src="https://img.shields.io/badge/Redux_Toolkit-2.13-764ABC?style=for-the-badge&logo=redux&logoColor=white" alt="Redux Toolkit" />
  <img src="https://img.shields.io/badge/Platform-Android%20%7C%20iOS%20%7C%20Web-brightgreen?style=for-the-badge" alt="Platforms" />
  <img src="https://img.shields.io/badge/Jest_Tests-4%20Suites%20Passing-success?style=for-the-badge&logo=jest&logoColor=white" alt="Tests" />
</p>

---

## 📖 Overview

**Tapza Care** is a patient-facing companion mobile application designed for **Tapza Clinic**, tailored specifically for Indian patients and families in **Hyderabad** and **Vijayawada** on mid-range Android devices and mobile web.

Drawing inspiration from India's high-velocity quick-commerce apps (**Zepto**, **Blinkit**), Tapza Care transforms traditional, rigid clinical applications into an agile, **Remote Config-Driven Experience**. Themes, navigation tabs, section arrangements, banners, and doctor carousels update dynamically over-the-air from backend payloads without app store re-deployments.

---

## ✨ Core Highlights & Features

### 1. ⚡ Zepto-Style Remote Config-Driven Home Screen
- **Purely Config-Driven UI:** The app calls `GET /config` on launch and dynamically constructs the screen layout, theme colors, navigation tabs, and ordered section bands.
- **Dynamic Background Bands:** Each section supports independent background styling (`gradient`, solid `color`, or `image`), creating visual "bands" as patients scroll down.
- **Collapsible Modern Header:** Smooth elevation, shadow, and sub-bar animations interpolate against scroll offsets (`scrollY`). Displays clinic hub location (*Madhapur Hub*), live clinic status (*Open*), and instant language chips.
- **Supported Section Types:**
  - `hero_banner`: Parallax banner with multilingual greetings (English / తెలుగు / हिन्दी), 15-minute medicine delivery badge, and next upcoming dose reminder.
  - `category_chips`: Horizontally scrolling filter chips (Doctor Consult, Lab Tests @ Home, Vaccinations, Diabetes Care, Elder Care).
  - `quick_actions`: High-contrast 2x2 accessible action cards with quick shortcuts.
  - `service_grid`: 2-column clinic services with rupee pricing (₹), strike-through discounts, duration badges, and instant booking CTA.
  - `doctor_carousel`: Real-time doctor availability cards displaying spoken languages (Telugu, Hindi, English), next available slots, and consultation fees.
  - `offer_strip`: Promotional festival strips highlighting community clinic benefits and discount vouchers.
- **Type-Safe Fallback (Unknown Section Resilience):** Safely handles unknown or future section types (e.g. `ar_medicine_visualizer`) without crashing the application.

---

### 2. 🪔 Dynamic Remote Config Switch (Clinical Normal ⇄ Diwali Festival)
Switch remote configurations on the fly with zero code modification or application restarts:
- **Clinical Normal Day:** Calm, sterile teal & clinical cyan palette (`#156665`), standard service pricing, and clean clinic layout.
- **Diwali Festival Day:** Rich terracotta saffron (`#C2410C`), glowing marigold amber (`#F59E0B`), celebratory festival banner, 20% festival discount on tests, and special greeting (*Shubh Deepavali 🪔 దీపావళి శుభాకాంక్షలు!*).
- **Instant Toggle:** Tap the **Festive Sparkle Pill** directly in the top header or toggle inside the **Dev & Resilience Modal**.

---

### 3. 🌐 Trilingual Localization (English • తెలుగు • हिन्दी)
Engineered for multilingual families in Telangana and Andhra Pradesh:
- Instant runtime switching between **English**, **Telugu (తెలుగు)**, and **Hindi (हिन्दी)**.
- Localized translations across headers, section titles, booking states, medicine schedules, adherence prompts, and clinic alerts.
- Dual-language medicine timing guidelines (e.g., *After Lunch / दोपहर भोजन के बाद / భోజనం తర్వాత*).

---

### 4. 📅 Gesture-Driven Booking Flow & Optimistic Updates
- **Interactive Bottom Sheet:** Powered by React Native `PanResponder` and `Animated` API with drag-to-dismiss gestures.
- **Horizontal Date Selector:** Tap through upcoming 7-day calendar slots with active day highlights.
- **Slot Time Selection:** Clean separation of Morning (*Udayam*) and Evening (*Sayantram*) clinic appointments.
- **Zero-Latency Optimistic Update:** The UI marks the slot as reserved immediately upon confirmation and adds the visit to the patient's schedule.
- **409 Conflict Handling & Graceful Rollback:** If a race condition occurs and the backend returns `409 Conflict` (slot already taken), the optimistic booking rolls back automatically and informs the user.
- **Spring Celebration Modal:** Congratulatory ticket modal with clinic address, appointment time, and WhatsApp confirmation note.

---

### 5. 💊 WhatsApp Prescriptions & Dose Adherence Tracker
- **Synced Prescription Vault:** Access prescriptions synced directly from clinic doctor visits and WhatsApp consults.
- **Daily Dose Timeline:** Medicines organized into **Morning (ఉదయం)**, **Afternoon (మధ్యాహ్నం)**, and **Night (రాత్రి)** schedule buckets.
- **Interactive "Take Dose" Check-Off:** Patients or family caregivers can log taken doses with a single tap.
- **Real-Time Adherence Bar:** Visual percentage progress bar updates dynamically as doses are recorded.
- **Offline Persistence:** Dose history is persisted in `@react-native-async-storage/async-storage`.

---

### 6. 🛡️ Network Resilience & Dev Control Suite
Built-in resilience bottom sheet accessible via the **Settings / Dev panel** in Profile and Header:
- **Simulate Network Latency:** Test UI responsiveness under Fast (0ms), Normal (300ms), 1s, or **Slow 3G (2500ms)**.
- **Simulate Server 500 Error:** Verify error boundaries, retry buttons, and **automatic offline cache fallback** (the app serves the last successful config from `AsyncStorage` with an offline badge).
- **Simulate Empty States:** Verify zero-data illustrations for doctors, slots, and prescriptions.
- **Mock State Utilities:** Reset taken slots, wipe booking histories, or clear offline cache with one click.

---

## 🏗️ Architecture & Technical Stack

```
                     ┌──────────────────────────────────┐
                     │          Remote Backend          │
                     │  GET /config  •  GET /doctors    │
                     │  POST /bookings (with 409 test)  │
                     └─────────────────┬────────────────┘
                                       │
                 Network Failure / 500 │ Offline Fallback
                                       ▼
                     ┌──────────────────────────────────┐
                     │      AsyncStorage Local Cache    │
                     └─────────────────┬────────────────┘
                                       │
                                       ▼
 ┌────────────────────────────────────────────────────────────────────────┐
 │                           Redux Toolkit Store                          │
 │  ┌──────────────┐ ┌──────────────┐ ┌──────────────┐ ┌───────────────┐  │
 │  │ configSlice  │ │ doctorsSlice │ │bookingsSlice │ │     devSlice  │  │
 │  └──────────────┘ └──────────────┘ └──────────────┘ └───────────────┘  │
 └─────────────────────────────────────┬──────────────────────────────────┘
                                       │
                                       ▼
 ┌────────────────────────────────────────────────────────────────────────┐
 │                      ThemeContext & Design Tokens                      │
 │      Dynamic colors, spacing, radii, & festival theme overrides        │
 └─────────────────────────────────────┬──────────────────────────────────┘
                                       │
                                       ▼
 ┌────────────────────────────────────────────────────────────────────────┐
 │                       SectionRenderer (Type-Safe)                      │
 │    HeroBanner │ CategoryChips │ QuickActions │ ServiceGrid │ Doctor    │
 └────────────────────────────────────────────────────────────────────────┘
```

| Technology | Purpose |
| :--- | :--- |
| **React Native (0.86.3) & Expo (SDK 57)** | Cross-platform mobile foundation (Android, iOS, Web) |
| **TypeScript (v6.0)** | Strict end-to-end typing for remote config contracts |
| **Redux Toolkit (`@reduxjs/toolkit`)** | Centralized predictable state management with async thunks |
| **React Navigation (v7)** | Native Stack Navigator and Dynamic Bottom Tabs |
| **AsyncStorage** | Local persistent storage for layout caching & dose tracking |
| **PanResponder & Animated API** | High-performance 60fps gestures and bottom sheet interactions |
| **Expo Vector Icons (`Ionicons`)** | Scalable, crisp iconography |
| **Jest & Jest-Expo** | Comprehensive unit and integration test coverage |

---

## 📂 Project Directory Structure

```
├── App.tsx                             # Application root with Redux & Theme Provider
├── app.json                            # Expo app configuration
├── package.json                        # Dependencies, scripts and tools
├── tsconfig.json                       # TypeScript compiler options
├── jest.config.js                      # Jest testing setup
│
└── src/
    ├── api/
    │   ├── types.ts                    # LayoutConfig, Section, and Domain TypeScript interfaces
    │   ├── mockData.ts                 # Hyderabad/Vijayawada clinic doctors, services & prescriptions
    │   ├── mockBackend.ts              # In-memory API with latency & 500 error simulation
    │   └── configs/
    │       ├── normalConfig.ts         # Clinical Normal remote layout configuration
    │       └── festivalConfig.ts       # Diwali Festival remote layout configuration
    │
    ├── localization/
    │   ├── index.ts                    # Localization exports
    │   ├── translations.ts             # English, Telugu, and Hindi translations dictionary
    │   └── useTranslation.ts           # React hook for active translation strings
    │
    ├── store/
    │   ├── index.ts                    # Root Redux store & typed selector hooks
    │   ├── configSlice.ts              # LayoutConfig loading, caching & fallback
    │   ├── doctorsSlice.ts             # Doctors catalogue & slot availability
    │   ├── bookingsSlice.ts            # Optimistic bookings & 409 conflict reconciliation
    │   ├── prescriptionsSlice.ts       # WhatsApp prescriptions & dose tracking
    │   └── devSlice.ts                 # Dev controls, simulated latency & language state
    │
    ├── theme/
    │   └── ThemeContext.tsx            # Dynamic design tokens derived from active remote config
    │
    ├── navigation/
    │   ├── types.ts                    # Navigation stack & tab parameter definitions
    │   ├── RootNavigator.tsx           # Native stack navigation
    │   └── BottomTabNavigator.tsx      # Config-driven dynamic bottom tab bar
    │
    ├── screens/
    │   ├── HomeScreen.tsx              # Zepto-style banded dynamic home screen
    │   ├── BookingsScreen.tsx          # Appointments overview & cancellation
    │   ├── PrescriptionsScreen.tsx     # WhatsApp prescription list
    │   ├── PrescriptionDetailScreen.tsx# Medicine schedule & daily adherence progress
    │   └── ProfileScreen.tsx           # Patient profile, language preference & helpline
    │
    ├── components/
    │   ├── common/
    │   │   ├── AccessibleText.tsx      # Font scaling & accessible typography wrapper
    │   │   ├── AccessibleTouchable.tsx # Enforces minimum 44pt touch targets
    │   │   ├── Badge.tsx               # Status & category badges
    │   │   ├── Button.tsx              # Themed buttons with loading states
    │   │   ├── Header.tsx              # Collapsible scroll-interpolated header
    │   │   ├── ScreenHeader.tsx        # Standardized secondary screen headers
    │   │   ├── Skeletons.tsx           # Pulsing shimmer placeholder loaders
    │   │   ├── EmptyState.tsx          # Zero-state illustration cards
    │   │   ├── ErrorState.tsx          # 500 network error state with retry CTA
    │   │   └── DevControlsModal.tsx    # Interactive resilience bottom sheet
    │   │
    │   ├── sections/
    │   │   ├── SectionRenderer.tsx     # Safe dispatcher matching section type to component
    │   │   ├── SectionWrapper.tsx      # Renders gradient, solid color, or image backgrounds
    │   │   ├── SectionEnter.tsx        # Fade & slide mounting animation
    │   │   ├── HeroBannerSection.tsx   # Parallax banner with multilingual greetings
    │   │   ├── CategoryChipsSection.tsx# Filter chips for clinic services
    │   │   ├── QuickActionsSection.tsx # 2x2 high-contrast action tiles
    │   │   ├── ServiceGridSection.tsx  # 2-column service cards with ₹ pricing
    │   │   ├── DoctorCarouselSection.tsx# Doctor carousel with slot badges
    │   │   └── OfferStripSection.tsx   # Festival promotional banner
    │   │
    │   ├── booking/
    │   │   ├── DateSelector.tsx        # Horizontal 7-day appointment date picker
    │   │   ├── SlotBottomSheet.tsx     # Gesture-driven drag-to-dismiss bottom sheet
    │   │   └── BookingSuccessModal.tsx # Spring celebration ticket modal
    │   │
    │   └── prescriptions/
    │       ├── DoseTimelineCard.tsx    # Morning / Afternoon / Night medicine timeline cards
    │       └── AdherenceProgressBar.tsx# Animated daily adherence progress bar
    │
    └── __tests__/
        ├── configValidation.test.ts    # Remote config schema & festival validation tests
        ├── sectionRenderer.test.ts     # Safe unknown section type resilience tests
        ├── bookingState.test.ts        # Optimistic updates & 409 conflict rollback tests
        └── devResilience.test.ts       # Resilience toggles, latency & offline cache tests
```

---

## 🚀 Getting Started

### Prerequisites
- [Node.js](https://nodejs.org/) (v18 or higher recommended)
- [npm](https://www.npmjs.com/) or [yarn](https://yarnpkg.com/)
- [Expo Go](https://expo.dev/go) app installed on your physical Android/iOS phone (optional, for device preview)

### 1. Clone & Install Dependencies
```bash
git clone <repository-url>
cd Assignmnent
npm install
```

### 2. Start the Development Server
```bash
npx expo start
```
Once the Metro bundler runs, press:
- `w` — Open in your desktop web browser.
- `a` — Open on a connected Android device or Android Emulator.
- `i` — Open on an iOS Simulator (macOS only).
- Or scan the displayed QR code directly with the **Expo Go** mobile app.

---

## 🧪 Testing & Verification

The project includes an automated test suite verifying state management, schema validation, optimistic updates, and offline fallback.

### Run Unit Tests
```bash
npm test
```

### Test Suites Included:
1. **`configValidation.test.ts`**
   - Validates schema structure for Normal and Festival configurations.
   - Asserts required theme tokens (`primary`, `surface`, `accent`, etc.).
   - Confirms festival metadata and promotional section presence.
2. **`sectionRenderer.test.ts`**
   - Asserts that unrecognized or future section types (e.g., `unknown_experimental_widget`) are safely ignored without crashing or rendering breaking elements.
3. **`bookingState.test.ts`**
   - Tests instant optimistic slot reservation.
   - Tests state reconciliation upon backend confirmation.
   - Validates **409 Conflict handling** and rollback behavior when a slot has already been taken.
4. **`devResilience.test.ts`**
   - Tests runtime latency updates across Redux and backend simulators.
   - Tests switching remote config between Clinical Normal and Diwali Festival.
   - Tests simulated 500 server errors and verifies automatic offline cache recovery from local storage.

### Typecheck
Ensure all TypeScript definitions and contracts conform:
```bash
npx tsc --noEmit
```

---

## 💡 How to Test Resilience Features in the App

1. **Test Festival Remote Config Switch:**
   - Tap the **Festive Sparkle** chip in the top header.
   - Observe the theme immediately transform from teal/cyan to deep terracotta saffron with Diwali greeting cards and discounted prices.
2. **Test Slow Network (3G Shimmer):**
   - Open Profile ➔ **Dev & Resilience Controls** (or tap the bottom sheet).
   - Set Simulated Latency to **2500ms (Slow 3G)**.
   - Refresh the page or navigate between tabs to view the customized pulsing skeleton loaders.
3. **Test 500 Offline Fallback:**
   - In the Dev panel, enable **Simulate Server 500 Error**.
   - Tap "Refresh All".
   - Notice the app remains fully functional, smoothly serving the cached layout config from `AsyncStorage` with an offline badge indicator.
4. **Test Optimistic Slot Conflict:**
   - Book an appointment for any doctor slot.
   - Try re-booking the same slot in quick succession to witness how the app rolls back cleanly if conflict occurs.

---

## 📄 License

This project is licensed under the [MIT License](LICENSE).
