<div align="center">
  <img src="./src/assets/logo.jpeg" alt="ANKURA AI Official Logo" width="280" />

  <h1>ANKURA AI (অঙ্কুর AI)</h1>
  <p><strong>AI-Powered Agriculture Intelligence Platform for Smallholder Farmers in Bangladesh</strong></p>
  <p><em>Team মাটির সাথী (Matir Sathi) • Advancing UN SDG Target 2.3, SDG 12 & SDG 13</em></p>

  <p>
    <a href="https://ankura-ai.vercel.app/">
      <img src="https://img.shields.io/badge/Live_Prototype-Vercel-00C853?style=for-the-badge&logo=vercel&logoColor=white" alt="Live Prototype" />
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
    <img src="https://img.shields.io/badge/FastAPI-Backend_Roadmap-009688?style=flat-square&logo=fastapi&logoColor=white" alt="FastAPI" />
    <img src="https://img.shields.io/badge/PostGIS-Spatial_DB-336791?style=flat-square&logo=postgresql&logoColor=white" alt="PostGIS" />
  </p>
</div>

---

## Overview

Nearly **80% of Bangladeshi farmers are smallholders** who lose **15%–30% of their annual yield** due to delayed disease diagnosis, improper pesticide usage, middleman price exploitation, and sudden climate shocks.

**ANKURA AI (অঙ্কুর AI)** is a Bangla-first, mobile-responsive Progressive Web App (PWA) acting as a complete digital farming companion—from seed selection and fertilizer calculation to disease detection, satellite crop monitoring, and wholesale market intelligence.

---

## Core Platform Modules (11 Interactive Features)

| Module | Bangla Name | What It Solves |
| :--- | :--- | :--- |
| **1. Dynamic Farm Profile** | কৃষক ও জমির প্রোফাইল | Adapts all recommendations to the farmer's district (**AEZ**), soil type (`দোআঁশ`, `এঁটেল`, `বেলে দোআঁশ`), and land size (`বিঘা`). |
| **2. Bangla AI Assistant** | AI কৃষি অ্যাসিস্ট্যান্ট | Voice-first (`bn-BD` Web Speech API) & text Q&A grounded in **BARC** & **DAE** agronomic guidelines with native Bangla audio playback. |
| **3. AI Crop Doctor** | AI ফসল ডাক্তার | Leaf disease diagnosis with severity estimation and a **<70% confidence safety guardrail** that blocks chemical recommendations and routes farmers to an SAAO officer. |
| **4. AgriTube** | কৃষি ভিডিও টিউটোরিয়াল | Strict agriculture-only video hub filtering out non-farming content and curating verified tutorials from **AIS, BARI, and BRRI**. |
| **5. AgriBazar** | দৈনিক পাইকারি বাজারদর | Compares local haat prices vs. wholesale mandi rates (**DAM** data model) with 7-day price trend sell/hold guidance. |
| **6. Satellite Field Watch** | স্যাটেলাইট ফসল স্বাস্থ্য | **Sentinel-2 (10m)** NDVI/NDWI grid heatmap detecting chlorophyll stress and water deficit before visible yellowing appears. |
| **7. Krishi Khata** | ডিজিটাল কৃষি খাতা | Bangla expense & ROI ledger calculating total input cost, estimated revenue, and net profit per bigha. |
| **8. Smart Fertilizer Engine** | BARC সার ক্যালকুলেটর | Deterministic **BARC AEZ** calculator computing exact split doses (kg) of Urea, TSP, MoP, Gypsum, and Zinc. |
| **9. Community Pest Radar** | রোগ রাডার ও কৃষি যন্ত্র | 5 km hyperlocal outbreak early-warning alerts paired with one-tap contacts for **SAAO officers**, harvester rentals, and cold storages. |
| **10. Smart Crop Planner** | ফসল ও মৌসুম পরিকল্পনা | Season-aware (`Rabi`, `Kharif-1`, `Kharif-2`) crop suitability, sowing windows, and expected yield/profit projections. |
| **11. Hyperlocal Weather** | আবহাওয়া ও স্প্রে সতর্কতা | Rain-probability-driven spraying alerts and irrigation advisories to prevent pesticide wash-off. |

---

## System Architecture (Full-Stack Roadmap)

```text
[Farmer Mobile / PWA (React + TypeScript + Tailwind)]
         │
         ├──► Bangla Voice & Text UI (Web Speech API)
         │
         ▼
[FastAPI Gateway (Python)]
         ├──► RAG Knowledge Engine ──► ChromaDB / pgvector (BARC & DAE Manuals)
         ├──► AI Crop Doctor CV    ──► PyTorch / ONNX MobileNetV3 (<70% Safety Guardrail)
         ├──► Spatial & Pest Radar ──► PostgreSQL + PostGIS (AEZ & 5 km Outbreak Queries)
         ├──► AgriTube Guardrail   ──► YouTube Data API v3 (Whitelisted Agri Channels)
         └──► Climate & Market ETL ──► Open-Meteo API + DAM Wholesale Price Bulletins