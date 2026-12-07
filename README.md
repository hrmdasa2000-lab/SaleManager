# SaleManager — Aurora Glass Mobile App (Portfolio Demo)

> **Portfolio & Demo Notice:** This project is a **demonstration prototype** created for portfolio showcase purposes. All sales figures, invoices, and AI copilot responses use simulated mock data rather than a live production backend.

## What Does This App Do?
**SaleManager** is a cross-platform mobile application concept designed for small businesses and e-commerce teams to manage daily sales operations in one place:
- **Sales & Revenue Dashboard:** Tracks monthly revenue targets with an interactive SVG progress ring, order status counters (`Pending`, `Shipping`, `Paid`), top-performing product highlights, a weekly revenue pulse chart, and a live activity feed.
- **Order & Invoice Management:** Lets users search orders by client or invoice number, filter by status, and create new sample invoices dynamically.
- **AI Sales Copilot:** Demonstrates quick-action AI prompts for weekly revenue forecasting, drafting client follow-up messages, and surfacing product insights.
- **Aurora Glass UI with Day / Night Mode:** Features a modern frosted-glass interface (`expo-blur`) over bright pastel aurora gradients in Day mode and glowing dark aurora surfaces in Night mode.

## Built With (Language & Tech Stack)
- **Language:** **TypeScript**
- **Framework:** **React Native** with **Expo (SDK 52)** (supporting Android, iOS, and Web preview)
- **UI & Graphics:** `expo-linear-gradient`, `expo-blur`, `react-native-svg`, `@expo/vector-icons`

## Getting Started
```bash
npm install
npx expo start
```

### Build Web Preview (for GitHub Pages)
```bash
npx expo export --platform web
```
