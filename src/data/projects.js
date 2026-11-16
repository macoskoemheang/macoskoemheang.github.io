export const PROJECTS = [
  {
    file: "los-system/README.md",
    title: "LOS — Loan Origination System",
    tag: "Banking",
    period: "2025 — Present",
    problem:
      "Wing Bank's district bankers needed one platform to process loans end-to-end across five distinct products — Car, Moto, Secured, Consumer, and BNPL — each with its own eligibility rules, documents, and approval flow, previously handled through disconnected processes.",
    approach:
      "Built the system from scratch in Kotlin and Jetpack Compose, developing the full loan lifecycle — customer onboarding, KYC and document capture, credit checks, underwriting, approval, and loan disbursement — on a shared flow that flexes per loan type.",
    impact:
      "Gives district bankers one consistent platform to take any of the bank's loan products from customer onboarding to disbursement, replacing fragmented, product-specific workflows.",
    stack: ["Kotlin", "Jetpack Compose", "Android", "REST APIs"],
  },
  {
    file: "loan-app-flutter/README.md",
    title: "Wing Bank Loan App",
    tag: "Banking",
    period: "2021 — 2023",
    problem:
      "Wing Bank had no dedicated mobile channel for loan applications — applicants relied on in-branch, paper-based processes.",
    approach:
      "Built the loan application from the ground up in Flutter — onboarding, application flow, and status tracking — integrating RESTful APIs and third-party libraries, and delivering it with cross-functional teams through code review.",
    impact:
      "Delivered the bank's first mobile loan channel, taking loan applications from branch-only to self-serve on Android and iOS from a single codebase.",
    stack: ["Flutter", "Dart", "REST APIs", "Android"],
  },
  {
    file: "live-streaming/README.md",
    title: "Live Streaming Platform",
    tag: "Real-time",
    period: "2024 — 2025",
    problem:
      "Loma Technology's app needed live-streaming that could plug into multiple third-party providers without locking the product into a single vendor's SDK.",
    approach:
      "Built the streaming feature set on Google WebRTC as the core layer, then integrated Agora and Tencent SDKs alongside it so the product could route between providers.",
    impact:
      "Gave the product real-time streaming that isn't tied to one vendor, with room to add or swap providers as requirements change.",
    stack: ["Kotlin", "WebRTC", "Agora SDK", "Tencent SDK"],
  },
  {
    file: "fintech-suite/README.md",
    title: "Fintech Feature Suite",
    tag: "FinTech",
    period: "2024 — 2025",
    problem:
      "Loma Technology was expanding beyond wallet payments into investment tracking and crypto, each needing native Android feature work on a shared timeline.",
    approach:
      "Shipped feature work across three surfaces in parallel — payment and balance flows for the E-Wallet, portfolio views for Coins & Stock, and end-to-end feature paths for the Crypto app.",
    impact:
      "Helped the app grow from a single wallet product into a broader fintech suite covering payments, investing, and crypto in one release cadence.",
    stack: ["Kotlin", "Android", "REST APIs"],
  },
];
