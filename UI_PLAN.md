# 🎨 UI/UX Design Plan: CivicLens++

Designing a premium, Google-style interface that balances **authority** (government) with **modern simplicity** (tech startup).

## 🎭 Design Language: "Material Modern"

- **Typography**: `Inter` (Sans-serif, clean, highly readable) + `Poppins` (Headings, friendly).
- **Color Palette**:
  - **Primary**: `#1A73E8` (Google Blue) - Trust, Action.
  - **Secondary**: `#34A853` (Google Green) - Success, Growth.
  - **Accent**: `#FBBC05` (Google Yellow) - Attention, Highlights.
  - **Background**: `#F8F9FA` (Off-white) - Clean, approachable.
  - **Text**: `#202124` (Almost Black) - Maximum contrast.

## 📱 Page Layouts

### 1. Homepage (Landing)
- **Hero Section**:
  - Gradient background: White to Light Blue with subtle pattern.
  - Large Headline: "Unlock Your Civic Benefits Today."
  - Search Bar: Centered, prominent, with shadow.
  - Quick Actions: "Check Eligibility", "Find Schemes", "Documents".

- **Value Proposition Cards**:
  - Icons: Minimalist outlined or flat (Material Design).
  - Hover Effect: Slight lift (`transform: translateY(-4px)`), increased shadow.

### 2. Scheme Results Page
- **Filter Sidebar**:
  - Collapsible accordion menu.
  - Checkbox filters (Category, deadlines).
  - Range slider (Income).

- **Scheme Cards (Grid Layout)**:
  - Card Header: Scheme Name + Badge (e.g., "Trending ⚡", "Official ✅").
  - Content: 2-line description (truncated).
  - Footer: "Check Eligibility" Button (Primary) + "More Info" (Secondary).

### 3. Document Checker (Modal/Overlay)
- **Overlay**: Darkened background (`bg-black/50`).
- **Modal**: Centered, rounded corners (`rounded-xl`).
- **Interaction**:
  - Drag & Drop zone.
  - Progress bar (`<progress>`).
  - Success/Error feedback via Toast notifications.

### 4. Admin Dashboard
- **Sidebar**: Dark mode (`#202124` bg).
- **Widgets**:
  - "Top Schemes" (Bar Chart).
  - "User Activity" (Heatmap).
  - "New Alerts" (List).

## 🧩 Component Library (Atomic Design)

- **Input**: Material-style floating label input.
- **Button**:
  - `Primary`: Filled Blue, white text.
  - `Secondary`: Outlined Blue, blue text.
  - `Ghost`: Minimal, hover background.
- **Card**: White bg, subtle shadow, rounded corners (`12px`).
- **Chip**: Pill-shaped tags (`bg-blue-100 text-blue-800`).
- **Toast**: Snackbar notification (Bottom-Center).

## ♿ Accessibility Checklist
- **Focus Indicators**: Clear outline on focus (`ring-2 ring-blue-500`).
- **Contrast**: Ensuring text/bg contrast ratio > 4.5:1.
- **Screen Reader**: `aria-label` on icons buttons.
- **Reduced Motion**: Respect system preference.
