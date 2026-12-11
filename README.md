<div align="center">
  <img src="./public/logo.jpeg" alt="ANKURA AI Official Logo" width="260" />

  <h1>ANKURA AI (অঙ্কুর AI)</h1>
  <p><strong>Bangla-First Smart Agriculture Intelligence Platform for Smallholder Farmers in Bangladesh</strong></p>
  <p><em>Team মাটির সাথী (Matir Sathi) • Advancing UN SDG Target 2.3, SDG 12 &amp; SDG 13</em></p>

  <p>
    <a href="https://ankura-ai.vercel.app/">
      <img src="https://img.shields.io/badge/Live_Frontend-Vercel-00C853?style=for-the-badge&logo=vercel&logoColor=white" alt="Live Frontend" />
    </a>
    <a href="https://ankura-ai-backend.onrender.com/docs">
      <img src="https://img.shields.io/badge/API_Docs-Swagger_FastAPI-009688?style=for-the-badge&logo=fastapi&logoColor=white" alt="Live Backend Swagger Docs" />
    </a>
    <a href="https://youtu.be/GAA6DvPJkOk">
      <img src="https://img.shields.io/badge/Video_Pitch-YouTube-FF0000?style=for-the-badge&logo=youtube&logoColor=white" alt="YouTube Pitch" />
    </a>
    <a href="https://drive.google.com/file/d/1hwYDvIR7mKUqTwbQPYMvrctPlDiivkYq/view?usp=sharing">
      <img src="https://img.shields.io/badge/Lean_Canvas-Pitch_Deck-4285F4?style=for-the-badge&logo=googledrive&logoColor=white" alt="Lean Canvas PDF" />
    </a>
    <a href="./LICENSE">
      <img src="https://img.shields.io/badge/License-MIT-F59E0B?style=for-the-badge" alt="MIT License" />
    </a>
  </p>

  <p>
    <img src="https://img.shields.io/badge/React-18-61DAFB?style=flat-square&logo=react&logoColor=black" alt="React" />
    <img src="https://img.shields.io/badge/TypeScript-5-3178C6?style=flat-square&logo=typescript&logoColor=white" alt="TypeScript" />
    <img src="https://img.shields.io/badge/Tailwind_CSS-3-06B6D4?style=flat-square&logo=tailwindcss&logoColor=white" alt="Tailwind CSS" />
    <img src="https://img.shields.io/badge/Vite-5-646CFF?style=flat-square&logo=vite&logoColor=white" alt="Vite" />
    <img src="https://img.shields.io/badge/FastAPI-Backend-009688?style=flat-square&logo=fastapi&logoColor=white" alt="FastAPI" />
    <img src="https://img.shields.io/badge/Supabase-PostgreSQL-3ECF8E?style=flat-square&logo=supabase&logoColor=white" alt="Supabase PostgreSQL" />
  </p>
</div>

---

## Live Deployment Links

- **Live Frontend (Vercel):** [https://ankura-ai.vercel.app/](https://ankura-ai.vercel.app/)
- **Live Backend API & Interactive Swagger Docs (Render):** [https://ankura-ai-backend.onrender.com/docs](https://ankura-ai-backend.onrender.com/docs)
- **Backend Repository:** [ankura-ai-backend](https://github.com/ahmedkhalid008/ankura-ai-backend)

---

## Overview & SDG Impact

Nearly **80% of Bangladeshi farmers are smallholders** who lose **15%–30% of their annual yield** due to delayed crop disease diagnosis, improper fertilizer and pesticide usage, middleman market exploitation, and sudden climate shocks.

**ANKURA AI (অঙ্কুর AI)** is a Bangla-first, mobile-responsive smart agriculture platform built by **Team মাটির সাথী (Matir Sathi)** that acts as an end-to-end digital farming companion—seamlessly combining real-time telemetry with graceful offline demo fallbacks.

| UN SDG Alignment | How ANKURA AI Contributes |
| :--- | :--- |
| **SDG Target 2.3** (Double Smallholder Productivity & Incomes) | Hyperlocal AEZ fertilizer dosing, AI leaf disease triage, DAM wholesale price transparency, and Krishi Khata ROI tracking. |
| **SDG 12** (Responsible Consumption & Production) | Strict `<70%` Crop Doctor chemical guardrail routing uncertain cases to SAAO officers, plus deterministic BARC balanced nutrient formulas. |
| **SDG 13** (Climate Action & Resilience) | Open-Meteo real-time spraying/irrigation alerts, AWD water-saving advisories, and 5 km community pest early-warning radar. |

---

## System Architecture

```mermaid
flowchart LR
    UI["React 18 + TypeScript + Tailwind<br/>(Vercel Frontend)"] -->|REST / Multipart JSON| API["FastAPI Gateway<br/>(Render)"]
    UI -.->|Graceful Fallback| Offline["Offline Demo Mode<br/>(Local Mock State)"]
    API --> DB[("Supabase PostgreSQL<br/>FarmerProfile · ExpenseEntry · PestOutbreak")]
    API --> Weather["Open-Meteo API<br/>(6 Bangladeshi AEZ Districts)"]
    API --> RAG["BARC / BRRI / DAE RAG<br/>(+ Optional Gemini / Groq Synthesis)"]
    API --> CV["Pillow + NumPy Leaf Vision<br/>(ONNX-Ready + <70% SAAO Guardrail)"]
    API --> YT["YouTube Data API v3<br/>(Agri-Only Guardrail + AIS/BARI/BRRI)"]
```

```text
[React + TypeScript + Tailwind (Vercel)]
        │
        ├──► Live Farm Pulse Ticker & Farmer Spotlight (Profile Context: AEZ, Soil, Bigha)
        ├──► Typed API Client (src/services/api.ts) with Automatic Offline Demo Fallback
        │
        ▼
[FastAPI Backend (Render: https://ankura-ai-backend.onrender.com)]
        ├──► Supabase PostgreSQL   ──► Persistent FarmerProfile, ExpenseEntry, PestOutbreak
        ├──► Open-Meteo Real-Time  ──► Hyperlocal Weather & Bangla Spray/Irrigation Advisories
        ├──► BARC/BRRI/DAE RAG     ──► Grounded Bangla Agri-Assistant (+ Gemini/Groq Optional)
        ├──► Pillow + NumPy Vision ──► Leaf Lesion/Chlorosis Diagnosis (<70% SAAO Safety Hold)
        ├──► Haversine Pest Radar  ──► 5 km Anonymized Outbreak Alerts & DAM AgriBazar Rates
        └──► AgriTube Guardrail    ──► Agriculture-Only Video Search (AIS/BARI/BRRI Curated)
```

---

## Full Feature Breakdown (All 8 Core Backend Modules + Companion Tools)

| # | Module | Bangla Name | Live Backend Binding & Key Capabilities |
| :--- | :--- | :--- | :--- |
| **1** | **Hyperlocal Weather & Spraying Alert** | আবহাওয়া ও স্প্রে সতর্কতা | `GET /api/weather` — Live Open-Meteo telemetry across 6 Bangladeshi AEZ districts (`গাজীপুর`, `বগুড়া`, `যশোর`, `সিলেট`, `রংপুর`, `কুমিল্লা`) with Bangla spraying & AWD irrigation guidance. |
| **2** | **Bangla Agri-Assistant (RAG)** | AI কৃষি অ্যাসিস্ট্যান্ট | `POST /api/assistant/ask` — Voice (`bn-BD` Web Speech API), text, and 1-click quick-question chips grounded in `BARC`, `BRRI`, and `DAE` knowledge chunks with Bangla TTS playback. |
| **3** | **AI Crop Doctor** | AI ফসল ডাক্তার | `POST /api/doctor/diagnose` — Real leaf image upload (`Pillow` + `NumPy` chlorosis & dark lesion analysis) plus 3 quick demo samples, enforcing a `<70%` confidence chemical safety guardrail (SAAO warning). |
| **4** | **AgriTube** | কৃষি ভিডিও টিউটোরিয়াল | `GET /api/agritube` — Enforces a strict agriculture-only guardrail (HTTP `400` in Bangla for non-farming searches) and serves YouTube Data API v3 or curated AIS/BARI/BRRI videos. |
| **5** | **Krishi Khata (ROI Ledger)** | ডিজিটাল কৃষি খাতা | `GET /api/khata` & `POST /api/khata` — Persists farm expenses in PostgreSQL/SQLite, auto-classifies Bangla categories (`সার`, `বীজ`, `সেচ`, `যন্ত্র ও শ্রম`), and computes ROI per bigha. |
| **6** | **BARC Smart Fertilizer Engine** | BARC সার ক্যালকুলেটর | `GET /api/fertilizer` — Deterministic BARC AEZ formulas for Urea, TSP, MoP, Gypsum, and Zinc adjusted by soil type (`দোআঁশ`, `এঁটেল`, `বেলে দোআঁশ`) and bigha area with split-dose instructions. |
| **7** | **Community Pest Radar** | রোগ রাডার ও কৃষি যন্ত্র | `GET /api/radar/outbreaks` & `POST /api/radar/outbreaks` — Haversine 5 km radius filtering for anonymized community outbreaks alongside local SAAO officer, harvester, and cold-storage contacts. |
| **8** | **AgriBazar** | দৈনিক পাইকারি বাজারদর | `GET /api/bazar/prices` — District-adjusted DAM wholesale vs. local haat prices for Boro Rice, Potato, Tomato, and Mustard with 7-day trends and Bangla sell/hold advice. |
| **+** | **Live Farm Pulse, Satellite & Planner** | লাইভ পালস, স্যাটেলাইট ও পরিকল্পনা | Live scrolling Farm Pulse ticker, Glassmorphic Farmer Spotlight, Sentinel-2 (10m) NDVI field health grid, and `Rabi` / `Kharif-1` / `Kharif-2` crop planner. |

---

## Local Setup Guide

### Prerequisites
- **Node.js** 18+ and **npm**
- (Optional) Running **ANKURA AI FastAPI Backend** on `http://127.0.0.1:8000` (if offline, the frontend automatically falls back to local demo data)

### Installation & Running Locally

```bash
# 1. Clone the repository
git clone https://github.com/ahmedkhalid008/ankura-ai.git
cd ankura-ai

# 2. Install dependencies
npm install

# 3. Configure backend API URL (optional; defaults to http://127.0.0.1:8000)
# Create .env.local with:
# VITE_API_BASE_URL=http://127.0.0.1:8000
# Or point to production Render backend:
# VITE_API_BASE_URL=https://ankura-ai-backend.onrender.com

# 4. Start the Vite development server (http://localhost:5173)
npm run dev

# 5. Type-check and build for production
npm run build
```

---

## Team Credits

Built with dedication for Bangladeshi smallholder farmers by **Team মাটির সাথী (Matir Sathi)**:
- **Team & Project Repository:** [ahmedkhalid008/ankura-ai](https://github.com/ahmedkhalid008/ankura-ai)
- **Domain Knowledge References:** Bangladesh Agricultural Research Council (**BARC**), Bangladesh Rice Research Institute (**BRRI**), Bangladesh Agricultural Research Institute (**BARI**), Department of Agricultural Extension (**DAE**), Agriculture Information Service (**AIS**), and Department of Agricultural Marketing (**DAM**).

---

## License

Released under the [MIT License](./LICENSE).
