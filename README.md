# MediSync – Smart Health Monitoring Application

<p align="center">
  <strong>Understand Your Health. Live Better.</strong>
</p>

<p align="center">
  A modern, intelligent health monitoring platform that brings your essential health metrics, wearable devices, health analytics, and AI-powered insights together in one place.
</p>

---

## Overview

**MediSync** is a smart health monitoring mobile application designed to help users track, understand, and manage their personal health information through an intuitive and modern interface.

The application integrates wearable health monitoring devices, collects vital health measurements, visualizes historical trends, and provides intelligent health insights through an AI-powered conversational assistant.

MediSync aims to simplify personal health tracking by providing a unified platform for monitoring vital signs and understanding health patterns.

## Key Features

### 1. Health Dashboard
- Personalized health overview.
- Real-time heart rate monitoring.
- Blood pressure tracking.
- Blood glucose monitoring.
- Blood oxygen saturation (SpO₂) monitoring.
- Daily health summaries.
- Recent measurement history.

### 2. Health Analytics
- Interactive health trend charts.
- Daily, weekly, and monthly analytics.
- Historical measurement tracking.
- Average, minimum, and maximum readings.
- Visual health data comparisons.
- Health measurement summaries.

### 3. Wearable Device Integration
- Bluetooth Low Energy (BLE) connectivity.
- Discover and connect supported health monitoring devices.
- Monitor device connection status.
- Track device battery levels where supported.
- Synchronize health measurements.
- Handle connection failures and reconnection states.

### 4. Offline-First Architecture
- Local health data persistence.
- Access previously synchronized measurements offline.
- Background synchronization when connectivity returns.
- Sync status management.
- Reliable handling of temporary network interruptions.

### 5. AI-Powered Health Assistant
- Conversational health assistant.
- n8n-powered AI workflow integration.
- Context-aware health data summaries.
- Natural language interaction.
- Personalized educational health insights.
- Automated workflow orchestration.

### 6. Health Reports
- Comprehensive health summaries.
- Historical measurement reports.
- Health trend visualizations.
- PDF report generation.
- Shareable health reports.

### 7. User Profile & Settings
- Personal health profile.
- Measurement preferences.
- Notification settings.
- Device management.
- Privacy settings.
- Light and dark themes.

---

## Technology Stack

### Mobile Application

| Technology | Purpose |
|---|---|
| React Native | Cross-platform mobile development |
| Expo | Development and application tooling |
| TypeScript | Type-safe application development |
| Redux Toolkit | Centralized state management |
| RTK Query | API integration and server-state management |
| React Navigation / Expo Router | Application navigation |
| React Native SVG | Health charts and visualizations |
| AsyncStorage / MMKV | Local data persistence |
| React Native BLE integration | Bluetooth Low Energy connectivity |
| Axios | HTTP communication |

### AI & Automation

| Technology | Purpose |
|---|---|
| n8n | AI workflow orchestration and automation |
| AI / LLM API | Conversational intelligence |
| Webhooks | Communication between mobile app and AI workflows |
| REST APIs | Health data and service integration |

### Data Visualization

- React Native SVG
- Interactive line charts
- Area charts
- Circular progress indicators
- ECG waveform visualizations

### Development & Quality

| Tool | Purpose |
|---|---|
| Git & GitHub | Version control |
| ESLint | Code quality |
| Prettier | Code formatting |
| Jest | Unit testing |
| React Native Testing Library | Component testing |
| Expo EAS | Application builds and deployment |
| Figma | UI/UX design and prototyping |

---

## Application Architecture

MediSync follows a modular and scalable architecture that separates UI components, application state, data services, device integrations, and AI workflows.

```text
MediSync
│
├── Mobile Application
│   │
│   ├── Presentation Layer
│   │   ├── Home Dashboard
│   │   ├── Health Analytics
│   │   ├── Device Management
│   │   ├── AI Assistant
│   │   └── User Profile
│   │
│   ├── State Management
│   │   ├── Redux Toolkit
│   │   └── RTK Query
│   │
│   ├── Device Integration
│   │   ├── Bluetooth LE
│   │   ├── Device Discovery
│   │   └── Data Synchronization
│   │
│   ├── Data Layer
│   │   ├── REST APIs
│   │   ├── Local Storage
│   │   └── Offline Synchronization
│   │
│   └── Visualization Layer
│       ├── Health Charts
│       ├── ECG Waveforms
│       └── Metric Indicators
│
└── AI Automation Layer
    │
    ├── n8n Workflows
    ├── Webhook Integration
    ├── AI / LLM Processing
    └── Health Insight Generation
```

## AI Assistant – n8n Workflow Integration

MediSync uses n8n as the workflow orchestration layer for its AI-powered health assistant.

### Workflow Overview

1. User submits a health-related question through the mobile application.
2. The application sends the request to an n8n webhook.
3. The n8n workflow validates and processes the incoming request.
4. Relevant health context is retrieved when authorized.
5. An AI model processes the context and generates an educational response.
6. The workflow returns the response to the mobile application.
7. The assistant displays the result in the conversational interface.

### Example Use Cases

- Summarize recent heart rate trends.
- Explain blood pressure measurements.
- Understand glucose measurement history.
- Generate personalized health summaries.
- Answer general health-monitoring questions.

AI-generated responses are informational and are not intended to replace professional medical diagnosis or treatment.

## Project Structure

```text
MediSync/
│
├── src/
│   ├── assets/
│   │
│   ├── components/
│   │   ├── common/
│   │   ├── health/
│   │   ├── charts/
│   │   └── devices/
│   │
│   ├── screens/
│   │   ├── Home/
│   │   ├── Analytics/
│   │   ├── Devices/
│   │   ├── Assistant/
│   │   ├── Reports/
│   │   └── Profile/
│   │
│   ├── navigation/
│   │
│   ├── store/
│   │   ├── slices/
│   │   └── api/
│   │
│   ├── services/
│   │   ├── api/
│   │   ├── bluetooth/
│   │   ├── storage/
│   │   └── ai/
│   │
│   ├── hooks/
│   ├── utils/
│   ├── constants/
│   ├── types/
│   └── theme/
│
├── n8n/
│   └── workflows/
│
├── __tests__/
│
├── app.json
├── package.json
└── tsconfig.json
```

*The structure above is a recommended project organization.*

## Getting Started

### Prerequisites

- Node.js
- npm or Yarn
- Expo CLI / Expo tooling
- Android Studio or Xcode
- Git

### Installation

Clone the repository:

```bash
git clone https://github.com/Swaroop103545/MediSync.git
```

Navigate to the project directory:

```bash
cd MediSync
```

Install dependencies:

```bash
npm install
```

Start the development server:

```bash
npx expo start
```

Run on Android:

```bash
npx expo run:android
```

Run on iOS:

```bash
npx expo run:ios
```

*Native BLE functionality may require a development build and compatible native configuration rather than Expo Go.*

## Environment Configuration

Create a `.env` file in the project root:

```env
EXPO_PUBLIC_API_URL=your_api_base_url
EXPO_PUBLIC_N8N_WEBHOOK_URL=your_n8n_webhook_url
```

Never expose private API keys, LLM credentials, or privileged service tokens in the mobile application. Keep them securely on the backend or within protected workflow credentials.

## Security & Privacy

MediSync is designed with health-data privacy in mind.

- Secure handling of personal health information.
- Explicit permission for Bluetooth and device access.
- Protected API communication over HTTPS.
- Secure credential management.
- Controlled access to health records.
- Privacy-aware AI workflow integration.
- Clear distinction between actual readings and sample data.

Health data handling should follow applicable privacy and healthcare regulations.

## Working Roadmap

- [✅] Complete premium mobile UI.
- [✅] Implement health dashboard.
- [✅] Integrate BLE wearable devices.
- [✅] Integrate n8n AI workflows.
- [✅] Implement PDF health reports.
- [ ] Implement real-time health measurements.
- [ ] Develop offline-first synchronization.
- [ ] Implement interactive health analytics.
- [ ] Build AI-powered health assistant.
- [ ] Add comprehensive unit and component tests.
- [✅] Prepare production builds for Android and iOS.

## Disclaimer

MediSync is intended for personal health monitoring and informational purposes. It is not a medical device and does not replace professional medical advice, diagnosis, or treatment. Health measurements should be obtained using compatible and appropriately validated devices.

## Author

**Swaroop Prataparao**

- GitHub: https://github.com/Swaroop103545
- Portfolio: https://swaroopprataparaoportfolio.netlify.app/

---

<p align="center">
  <strong>MediSync – Understand Your Health. Live Better.</strong>
</p>

<p align="center">
  Built with React Native, TypeScript, and AI-powered automation.
</p>
