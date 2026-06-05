/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface Zone {
  id: string;
  name: string;
  type: 'Residential' | 'Commercial' | 'Industrial' | 'Mixed';
  population: number;
  risk_level: 'High' | 'Medium' | 'Low';
  avg_daily_tons: number;
}

export interface WasteRecord {
  id: string;
  date: string; // ISO string YYYY-MM-DD
  zone_id: string;
  waste_type: 'Organic' | 'Hazardous' | 'Recyclable' | 'Landfill';
  weight_tons: number;
  overflow_incident: boolean;
  collection_time_mins: number;
  truck_id: string;
  fuel_consumed_liters: number;
  operational_cost_usd: number;
  carbon_emission_kg: number;
}

export interface TruckOperation {
  id: string;
  capacity_tons: number;
  fuel_efficiency_mpg: number;
  maintenance_status: 'Good' | 'Needs Service' | 'Scheduled';
  active_hours_today: number;
}

export interface Recommendation {
  id: string;
  zoneId: string;
  zoneName: string;
  metricTrigger: string;
  observation: string;
  recommendation: string;
  impact: string;
  priority: 'Critical' | 'High' | 'Medium' | 'Low';
  category: 'Operational' | 'Sustainability' | 'Cost Saving' | 'Resource';
}

export interface MLCluster {
  id: number;
  name: string;
  avgWeight: number;
  avgCost: number;
  overflowRate: number;
  carbonScore: number;
  zones: string[];
  description: string;
}

export interface ForecastPoint {
  date: string;
  actual_tons?: number;
  predicted_tons: number;
  error_margin: number;
  overflow_risk_pct: number;
  resource_demand_multiplier: number;
}

export interface SQLResult {
  columns: string[];
  rows: Record<string, string | number | boolean | null>[];
  queryTimeMs: number;
  errorMessage?: string;
  sqlExplanation?: string;
}

export interface DataQualityReport {
  totalRecordsProcessed: number;
  missingValuesCount: number;
  duplicatesRemoved: number;
  outliersDetected: number;
  outliersList: Array<{ id: string; zone: string; weight: number; reason: string }>;
  validationErrorsCount: number;
  dataQualityScore: number; // Percentage (e.g. 98)
}

export interface KPIMetrics {
  totalWasteCollected: number;
  collectionEfficiency: number; // %
  overflowIncidents: number;
  truckUtilization: number; // %
  totalFuelConsumption: number; // liters
  totalOperationalCost: number; // USD
  costSavingsUSD: number;
  carbonReductionTons: number;
}
