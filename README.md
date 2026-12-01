# ANKURA AI (অঙ্কুর AI) — AI-Powered Agriculture Intelligence & Farmer Empowerment Platform

> **From Seed Selection to Harvest, From Farm Management to Market Access — One Intelligent Agriculture Platform.**

**Competition:** Aethermind 2026 — National Innovation Challenge (Organized by BUCC)  
**Team Name:** মাটির সাথী (Matir Shathi)  
**Category:** Agriculture (Agro / Agritech)  
**Primary UN SDG:** SDG 2 — Zero Hunger (**Target 2.3**) | **Supporting Goals:** SDG 12 & SDG 13  

---

## 1. Competition Rule Compliance Notice (Round 1)
In strict compliance with **Section 3.2 and Section 5.3** of the Aethermind 2026 Official Rulebook:
- This repository was created after November 25, 2026.
- Prior to **December 11, 2026 at 12:00 PM**, this repository contains **strictly the Round 1 static frontend UI prototype and documentation** using simulated client-side state.
- **Zero functional backend logic, database schemas, external API integrations, or AI/ML pipelines** are included prior to the official 10-day build window (December 11–20, 2026).

---

## 2. Core System Modules (Planned 10-Day Build Architecture)
1. **AI Krishi Assistant (কৃষি অ্যাসিস্ট্যান্ট):** Natural Bangla voice (STT/TTS) and text assistant grounded in official BARC and DAE agricultural manuals via Retrieval-Augmented Generation (RAG).
2. **AI Crop Doctor (ফসল ডাক্তার):** Computer Vision disease, pest, and nutrient deficiency diagnosis for Rice, Tomato, and Potato with confidence thresholding (`<70%` triggers differential options and DAE officer escalation) and mandatory chemical safety disclaimers.
3. **Smart Crop Planning (স্মার্ট ফসল পরিকল্পনা):** Agro-Ecological Zone (AEZ) and soil-based crop recommendations, BRRI/BARI seed varieties, sowing calendars, and profitability comparisons.
4. **AI Weather & Climate Intelligence (আবহাওয়া ও জলবায়ু):** Translates hyper-local meteorological forecasts into actionable irrigation pause alerts and safe spraying windows.

---

## 3. Planned Production Tech Stack (Dec 11 – Dec 20 Sprint)
- **Frontend:** React 18, TypeScript, Tailwind CSS, Vite PWA
- **Backend API:** Python 3.11, FastAPI
- **Database & Spatial Engine:** PostgreSQL 16 + PostGIS
- **AI & ML Layer:** PyTorch (MobileNetV3/ResNet50), Google Gemini API + ChromaDB (RAG), Web Speech API / Whisper (Bangla STT/TTS)
- **Weather Data:** Open-Meteo API

---

## 4. AI & Third-Party Tool Disclosure (Section 7.2 Compliance)
In accordance with **Section 7.2 (Rules for Using AI and Outside Tools)** of the Aethermind 2026 Rulebook, we transparently disclose all AI tools, libraries, and APIs used during prototyping and planned for the build sprint:
- **Development & Prototyping Assistance:** Google Antigravity IDE and Gemini were used to assist in structuring UI components, documentation, and pitch materials.
- **UI & Icons:** React, Tailwind CSS, and Lucide React open-source icon library.
- **Planned Production APIs & Models (Post-Dec 11):** Open-Meteo Weather API, Google Gemini API (for RAG synthesis), PyTorch pretrained vision backbones, and official public agricultural guidelines from BARC (Bangladesh Agricultural Research Council) and DAE (Department of Agricultural Extension).

---

## 5. Local Setup (Static Frontend Prototype)
```bash
npm install
npm run dev
```

---

## 6. License
This project is open-source under the **MIT License**.
