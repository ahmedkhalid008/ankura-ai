/**
 * Typed FastAPI client for ANKURA AI backend.
 * Uses VITE_API_BASE_URL when configured; otherwise uses localhost in local dev
 * and the Render FastAPI deployment in production.
 */

const DEFAULT_API_BASE_URL =
  typeof window !== 'undefined' &&
  window.location.hostname !== 'localhost' &&
  window.location.hostname !== '127.0.0.1'
    ? 'https://ankura-ai-backend.onrender.com'
    : 'http://127.0.0.1:8000';

export const API_BASE_URL = (
  import.meta.env.VITE_API_BASE_URL || DEFAULT_API_BASE_URL
).replace(/\/+$/, '');

export class ApiValidationError extends Error {
  status: number;
  constructor(status: number, message: string) {
    super(message);
    this.name = 'ApiValidationError';
    this.status = status;
  }
}

async function requestJson<T>(
  path: string,
  init?: RequestInit,
  timeoutMs = 8000
): Promise<T> {
  const controller = new AbortController();
  const timer = window.setTimeout(() => controller.abort(), timeoutMs);

  try {
    const response = await fetch(`${API_BASE_URL}${path}`, {
      ...init,
      signal: controller.signal
    });

    if (!response.ok) {
      let detail = `HTTP ${response.status}`;
      try {
        const errBody = (await response.json()) as { detail?: string };
        if (errBody?.detail) {
          detail = errBody.detail;
        }
      } catch {
        // Ignore JSON parse errors on error bodies
      }
      if (response.status >= 400 && response.status < 500) {
        throw new ApiValidationError(response.status, detail);
      }
      throw new Error(detail);
    }

    return (await response.json()) as T;
  } finally {
    window.clearTimeout(timer);
  }
}

// -------------------- Health --------------------

export async function checkBackendHealth(): Promise<boolean> {
  try {
    const res = await requestJson<{ status: string }>('/health', undefined, 3000);
    return res.status === 'healthy';
  } catch {
    return false;
  }
}

// -------------------- 1. Weather --------------------

export interface WeatherApiResponse {
  district: string;
  aez: string;
  latitude: number;
  longitude: number;
  temperature_c: number;
  humidity_percent: number;
  wind_speed_kmh: number;
  rain_probability_percent: number;
  precipitation_mm: number;
  condition_bn: string;
  spraying_safe: boolean;
  spraying_advice_bn: string;
  irrigation_advice_bn: string;
  unified_alert_bn: string;
  is_live: boolean;
  source: string;
  fetched_at: string;
}

export function fetchWeather(district: string): Promise<WeatherApiResponse> {
  const params = new URLSearchParams({ district });
  return requestJson<WeatherApiResponse>(`/api/weather?${params.toString()}`);
}

// -------------------- 2. AgriTube --------------------

export type AgriTubeCategory = 'all' | 'disease' | 'fertilizer' | 'modern';

export interface AgriVideoApiItem {
  id: string;
  title: string;
  channel: string;
  category: string;
  duration: string;
  thumbnail_url: string;
  embed_url: string;
  watch_url: string;
  source: string;
}

export interface AgriTubeApiResponse {
  query: string;
  category: string;
  total: number;
  source: string;
  guardrail_passed: boolean;
  videos: AgriVideoApiItem[];
}

export function fetchAgriTube(
  q: string,
  category: AgriTubeCategory = 'all'
): Promise<AgriTubeApiResponse> {
  const params = new URLSearchParams({
    q: q.trim() || 'ধান চাষ ও রোগ দমন',
    category
  });
  return requestJson<AgriTubeApiResponse>(`/api/agritube?${params.toString()}`);
}

// -------------------- 3. Bangla Agri-Assistant (RAG) --------------------

export interface AssistantAskPayload {
  question: string;
  district: string;
  soil_type: string;
  land_size: string;
}

export interface AssistantAskApiResponse {
  question: string;
  district: string;
  soil_type: string;
  land_size: string;
  answer_bn: string;
  mode: string;
  sources: string[];
  retrieved_chunks: {
    id: string;
    source: string;
    topic: string;
    score: number;
  }[];
}

export function askAssistant(
  payload: AssistantAskPayload
): Promise<AssistantAskApiResponse> {
  return requestJson<AssistantAskApiResponse>(
    '/api/assistant/ask',
    {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload)
    },
    65000
  );
}

// -------------------- 4. AI Crop Doctor --------------------

export interface CropDiagnosisApiResponse {
  crop: string;
  crop_key: string;
  disease: string;
  confidence: number;
  severity: string;
  low_confidence: boolean;
  organic: string;
  chemical_advice: string | null;
  safety_warning_bn: string | null;
  source: string;
  visual_metrics: {
    leaf_coverage_ratio: number;
    green_ratio: number;
    yellow_chlorosis_ratio: number;
    dark_lesion_ratio: number;
  };
}

export function diagnoseLeaf(
  file: File,
  cropType = 'rice'
): Promise<CropDiagnosisApiResponse> {
  const formData = new FormData();
  formData.append('file', file);
  formData.append('crop_type', cropType);

  return requestJson<CropDiagnosisApiResponse>(
    '/api/doctor/diagnose',
    {
      method: 'POST',
      body: formData
    },
    15000
  );
}

// -------------------- 5. Krishi Khata --------------------

export interface KhataExpenseApiItem {
  id: number;
  farmer_id: number | null;
  title: string;
  category: string;
  amount: number;
  date_label: string;
  created_at: string;
}

export interface KhataSummaryApi {
  bigha_count: number;
  total_expense: number;
  estimated_gross_revenue: number;
  net_estimated_profit: number;
  roi_percentage: number;
  cost_per_bigha: number;
  revenue_per_bigha: number;
  profit_status_bn: string;
  category_breakdown: {
    category: string;
    total_amount: number;
    count: number;
    share_percent: number;
  }[];
}

export interface KhataListApiResponse {
  entries: KhataExpenseApiItem[];
  summary: KhataSummaryApi;
}

export interface KhataCreateApiResponse {
  entry: KhataExpenseApiItem;
  auto_classified: boolean;
  summary: KhataSummaryApi;
}

export function fetchKhata(bigha?: number): Promise<KhataListApiResponse> {
  const suffix = bigha && bigha > 0 ? `?bigha=${encodeURIComponent(String(bigha))}` : '';
  return requestJson<KhataListApiResponse>(`/api/khata${suffix}`);
}

export function addKhataExpense(
  title: string,
  amount?: number,
  bigha?: number
): Promise<KhataCreateApiResponse> {
  const suffix = bigha && bigha > 0 ? `?bigha=${encodeURIComponent(String(bigha))}` : '';
  const body: { title: string; amount?: number } = { title };
  if (amount !== undefined && amount > 0) {
    body.amount = amount;
  }
  return requestJson<KhataCreateApiResponse>(`/api/khata${suffix}`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body)
  });
}

// -------------------- 6. BARC Fertilizer Calculator --------------------

export interface FertilizerDoseApiItem {
  key: string;
  name_bn: string;
  total_kg: number;
  per_bigha_kg: number;
  split_instruction_bn: string;
}

export interface FertilizerApiResponse {
  crop_key: string;
  crop_name_bn: string;
  bigha: number;
  area_decimal: number;
  soil_type: string;
  soil_factor_note_bn: string;
  doses: FertilizerDoseApiItem[];
  total_fertilizer_kg: number;
  advisory_bn: string;
  source: string;
}

export function fetchFertilizer(
  crop: string,
  bigha: number,
  soilType: string
): Promise<FertilizerApiResponse> {
  const params = new URLSearchParams({
    crop,
    bigha: String(bigha),
    soil_type: soilType
  });
  return requestJson<FertilizerApiResponse>(`/api/fertilizer?${params.toString()}`);
}

// -------------------- 7. Community Pest Radar --------------------

export interface RadarOutbreakApiItem {
  id: number;
  district: string;
  crop: string;
  disease: string;
  severity: string;
  confidence: number;
  distance_km: number;
  direction: string;
  reported_count: number;
  advisory_bn: string;
  latitude: number | null;
  longitude: number | null;
  reported_at: string;
}

export interface RadarOutbreaksApiResponse {
  district: string;
  aez: string;
  center_latitude: number;
  center_longitude: number;
  radius_km: number;
  total: number;
  outbreaks: RadarOutbreakApiItem[];
}

export function fetchRadarOutbreaks(
  district: string,
  radiusKm = 5
): Promise<RadarOutbreaksApiResponse> {
  const params = new URLSearchParams({
    district,
    radius_km: String(radiusKm)
  });
  return requestJson<RadarOutbreaksApiResponse>(
    `/api/radar/outbreaks?${params.toString()}`
  );
}

// -------------------- 8. AgriBazar Prices --------------------

export interface BazarPriceApiItem {
  crop_key: string;
  crop_name_bn: string;
  unit_bn: string;
  wholesale_price_bdt: number;
  local_haat_price_bdt: number;
  spread_bdt: number;
  trend_direction: 'up' | 'down' | 'stable';
  trend_percent: number;
  trend_label_bn: string;
  recommendation_action: 'sell' | 'hold';
  sell_hold_advice_bn: string;
  market_source: string;
}

export interface BazarPricesApiResponse {
  district: string;
  aez: string;
  updated_at: string;
  source: string;
  prices: BazarPriceApiItem[];
}

export function fetchBazarPrices(district: string): Promise<BazarPricesApiResponse> {
  const params = new URLSearchParams({ district });
  return requestJson<BazarPricesApiResponse>(`/api/bazar/prices?${params.toString()}`);
}
