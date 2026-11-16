export const GITHUB_USER = "macoskoemheang";
export const GITHUB_URL = `https://github.com/${GITHUB_USER}`;

export const LANG_COLOR = {
  Kotlin: "#a97bff",
  Swift: "#f05138",
  Python: "#3572a5",
  "Kotlin Multiplatform": "#7f52ff",
};

// Categories drive the filter tabs in the Open Source section.
export const REPO_CATEGORIES = ["All", "Android", "Cross-platform", "Backend"];

export const REPOS = [
  {
    name: "fintech-simple",
    category: "Android",
    lang: "Kotlin",
    featured: true,
    summary:
      "A full mobile-banking app in Jetpack Compose and Material 3: PIN login, accounts and transaction history, transfers, payments, term deposits, loans, QR receive, receipts, branch locator, and notifications.",
    highlights: [
      "Feature-per-module Clean Architecture with use cases, repositories, and DI modules for every feature",
      "Festival-aware theming, live language switching, session timeout, and offline connectivity banner",
      "Paged lists, loan trigger reports, and a reusable design system (account cards, QR code, state views)",
    ],
    tags: ["Jetpack Compose", "Material 3", "Clean Architecture", "MVI"],
  },
  {
    name: "NFC-SCAN",
    category: "Android",
    lang: "Kotlin",
    featured: true,
    summary:
      "Proof-of-concept contactless card reader that pulls EMV data off a bank card over the phone's NFC radio, with the ISO 7816-4 / EMV command sequence written from scratch — no payment SDK.",
    highlights: [
      "PPSE + AID selection, GET PROCESSING OPTIONS, READ RECORD, and a hand-written BER-TLV parser",
      "Security core: Android Keystore, AES-GCM, RSA hybrid encryption, and secure token storage",
      "Shared MVI base, network layer with interceptors, and a WebSocket client",
    ],
    tags: ["NFC", "EMV / ISO 7816", "Keystore", "MVI"],
  },
  {
    name: "W-MVI",
    category: "Android",
    lang: "Kotlin",
    summary:
      "A multi-module Android reference app showing enterprise-grade Clean Architecture with a strict MVI loop (Intent → State → Effect).",
    highlights: [
      "Pure-Kotlin domain layer with no Android dependencies",
      "API → DTO → Mapper → Domain model flow with Retrofit",
      "Git Flow branching: develop, feature/*, release/uat",
    ],
    tags: ["Compose", "Retrofit", "Koin", "Coroutines + Flow"],
  },
  {
    name: "StartUpMultipleCompose",
    category: "Cross-platform",
    lang: "Kotlin Multiplatform",
    summary:
      "A Compose Multiplatform starter that ships one shared UI and codebase to both Android and iOS.",
    highlights: [
      "Intro, login, and tabbed dashboard flows shared across platforms",
      "Ktor networking with platform-specific HTTP engines",
      "Shared localization, navigation, and theming",
    ],
    tags: ["KMP", "Compose Multiplatform", "Ktor", "iOS"],
  },
  {
    name: "StartUpSwiftUiEp0",
    category: "Cross-platform",
    lang: "Swift",
    summary:
      "A SwiftUI Clean Architecture starter: View → ViewModel → UseCase → Repository → APIClient, with demo and live environments.",
    highlights: [
      "Offline-aware API client that pauses requests and resumes them when connectivity returns",
      "Snackbar showing how many requests are waiting",
      "Swappable data layer without rewriting screens",
    ],
    tags: ["SwiftUI", "Clean Architecture", "iOS"],
  },
  {
    name: "spring-boot-pos",
    category: "Backend",
    lang: "Kotlin",
    summary:
      "A Spring Boot 4 + Kotlin REST API for a point-of-sale system, with user profiles, products, and a built-in admin portal.",
    highlights: [
      "JWT access + refresh tokens, password reset, and role-based admin access",
      "PostgreSQL on Supabase with Flyway migrations",
      "Swagger / OpenAPI docs and an admin dashboard",
    ],
    tags: ["Spring Boot", "JWT", "PostgreSQL", "Flyway"],
  },
  {
    name: "CURD-RESTfull-API",
    category: "Backend",
    lang: "Python",
    summary:
      "A RESTful POS shop API in Flask and SQLAlchemy: products, categories, stock, customers, employees, and checkout.",
    highlights: [
      "JWT auth with admin / cashier role-based access control",
      "Cart → sale checkout with automatic stock decrement and dashboard analytics",
      "Use-case / repository layering; runs on SQLite locally or Supabase Postgres",
    ],
    tags: ["Flask", "SQLAlchemy", "JWT", "Swagger"],
  },
  {
    name: "DataScienceLearning",
    category: "Backend",
    lang: "Python",
    summary:
      "My ongoing Python and data-science notebook: exploring large datasets, analysis, and the foundations for machine learning.",
    highlights: ["Jupyter notebooks and Python scripts", "Working with large CSV datasets"],
    tags: ["Python", "Jupyter", "Data Science"],
  },
];
