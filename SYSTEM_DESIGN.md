# 🧱 System Design - CivicLens++

CivicLens++ is built to be a robust, scalable, and accessibility-first civic-tech platform. This system design document explains the architectural decisions, data flow, and technologies chosen.

## 🎯 Architecture Overview

We use a **Component-Based Architecture** within **Next.js** framework efficiently leveraging Server-Side Rendering (SSR) for optimal performance and SEO. The architecture breaks down into:

1.  **Presentation Layer**: Next.js Pages + React Components (UI).
2.  **Application Logic**: Custom Hooks (Eligibility, Validation, Analytics).
3.  **Data Layer**: Local Storage (Client-side, Privacy Safe) + API Integration.
4.  **Ranking Engine**: A lightweight algorithm running on the edge.

### 🌐 Data Flow Diagram (Conceptual)
User Input (Income, Location)
  ↓
Hooks (useEligibility, useLocation)
  ↓
Validation Middleware (Zod/Custom)
  ↓
Scheme Database (JSON/Remote API)
  ↓
**Ranking Algorithm** (Client-side Edge Logic)
  ↓
Sorted Scheme List -> Filtered View -> Scheme Card Component

## 🧩 Core Modules

### 1. Intelligent Scheme Ranking 🧠
The ranking engine prioritizes schemes based on weighted factors:
- **Relevance**: Matches user criteria? (Income limit, Age, Region)
- **Urgency**: Date deadline approaching?
- **Popularity**: Based on aggregated anonymous metrics.

**Algorithm Snippet (Conceptual):**
```javascript
function rankSchemes(schemes, userProfile) {
  return schemes.sort((a, b) => {
    let scoreA = calculateRelevance(a, userProfile) + calculateUrgency(a);
    let scoreB = calculateRelevance(b, userProfile) + calculateUrgency(b);
    return scoreB - scoreA;
  });
}
```

### 2. Document Readiness Checker (WASM/Client-side) 🗂️
**Privacy First**: No document upload to server.
We use pure client-side validation logic to check:
- File type (allow list: PDF, JPEG, PNG).
- File size limit.
- Mock AI validation (simulated on client for demo purposes).

### 3. Multilingual Engine (i18n) 🌍
- Next.js internationalized routing (or `next-intl`).
- JSON translation files (`locales/en.json`, `locales/hi.json`, `locales/bn.json`).
- Dynamic language switching via React Context.
- Automated `aria-label` translation.

### 4. Accessibility & Performance Framework ⚡
- **Lighthouse Goals**: 95+ Score.
- **Image Optimization**: `<Image />` component with `placeholder="blur"`.
- **Keyboard Navigation**: `tabIndex`, `onKeyDown`, `aria-activedescendant`.
- **Contrast**: WCAG AAA compliant text colors.

## 💾 Data Strategy

- **Schemes**: Stored as static JSON data initially, scalable to MongoDB/PostgreSQL.
- **User Data**: **Never stored permanently**. Persisted only in `sessionStorage` for the active session.
- **Analytics**: Anonymous telemetry sent to edge function (simulated).

## 🚀 Deployment Strategy

- **Hosting**: Vercel (Edge Functions).
- **Environment Variables**: API keys securely managed.
- **CI/CD**: GitHub Actions for linting, testing, and automated deployment.

## ❓ Scalability & Handling Scale

- **Caching**: ISR (Incremental Static Regeneration) for scheme details pages.
- **Edge Caching**: Assets served via CDN (Vercel Edge Network).
- **Database Sharding**: (Future) Sharding user analytics by region.

## 🔐 Security

- **No login needed**: Reduces attack vector significantly.
- **Rate Limiting**: Prevent API abuse.
- **Input Sanitization**: Protect against XSS.
- **CSRF Protection**: Standard Next.js headers.
