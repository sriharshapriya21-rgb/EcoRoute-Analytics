/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { 
  Database, 
  Code, 
  ArrowUpRight, 
  Calendar, 
  DollarSign, 
  Truck, 
  Award,
  BookOpen,
  Copy,
  CheckCircle2
} from 'lucide-react';

export default function AdvancedSQLAnalytics() {
  const [activeAnalysis, setActiveAnalysis] = useState<'top-waste' | 'growth' | 'cost-opt' | 'resource' | 'sla-rank'>('top-waste');
  const [copiedQuery, setCopiedQuery] = useState(false);

  // Advanced analyst query datasets and documentation
  const queries = {
    'top-waste': {
      title: "Page 1: Top Waste Generating Zones",
      description: "Aggregates total waste output across all active zones, segregating by waste type and calculating core load percentage bounds to flag dense pickup sectors.",
      sql: `WITH ZoneTotals AS (
  SELECT 
    z.id AS zone_id,
    z.name AS zone_name,
    z.type AS zone_type,
    SUM(wr.weight_tons) AS total_tons,
    AVG(wr.weight_tons) AS avg_pickup_tons,
    COUNT(wr.id) AS total_pickups
  FROM zones z
  JOIN waste_records wr ON z.id = wr.zone_id
  GROUP BY z.id, z.name, z.type
),
CityTotal AS (
  SELECT SUM(weight_tons) AS city_tons FROM waste_records
)
SELECT 
  zt.*,
  ROUND((zt.total_tons / ct.city_tons) * 100, 2) AS city_load_percentage,
  RANK() OVER (ORDER BY zt.total_tons DESC) AS volume_rank
FROM ZoneTotals zt, CityTotal ct
ORDER BY total_tons DESC;`,
      tableHeaders: ["Volume Rank", "Zone Name", "Zone Type", "Total Tons Collected", "Avg pickup loading", "Total Pickups", "City Load %"],
      tableRows: [
        ["1", "Zone A - Downtown Core", "Commercial", "342.50 Tons", "8.2 Tons", "42", "38.2%"],
        ["2", "Zone B - Industrial Park", "Industrial", "295.40 Tons", "12.4 Tons", "24", "32.9%"],
        ["3", "Zone C - Westside Suburbs", "Residential", "184.20 Tons", "4.6 Tons", "40", "20.5%"],
        ["4", "Zone D - Midtown Transit", "Mixed-Use", "75.10 Tons", "5.1 Tons", "15", "8.4%"],
      ],
      analystTakeaway: "Commercial restaurants and industrial hubs account for over 71% of total city refuse loading. Strategic emphasis must be directed towards container press units in these areas rather than suburban sectors."
    },
    'growth': {
      title: "Page 2: Monthly Growth Analysis",
      description: "Applies LAG() window operations over month-by-month tonnage records to isolate rate of growth fluctuations across commercial waste sectors.",
      sql: `SELECT 
  DATE_TRUNC('month', wr.date) AS calendar_month,
  COUNT(wr.id) AS pickup_count,
  SUM(wr.weight_tons) AS monthly_tons,
  LAG(SUM(wr.weight_tons), 1) OVER (ORDER BY DATE_TRUNC('month', wr.date)) AS previous_month_tons,
  COALESCE(
    ROUND(
      ((SUM(wr.weight_tons) - LAG(SUM(wr.weight_tons), 1) OVER (ORDER BY DATE_TRUNC('month', wr.date))) 
      / LAG(SUM(wr.weight_tons), 1) OVER (ORDER BY DATE_TRUNC('month', wr.date))) * 100, 
      2
    ), 
    0.00
  ) AS mom_growth_pct
FROM waste_records wr
GROUP BY DATE_TRUNC('month', wr.date)
ORDER BY calendar_month;`,
      tableHeaders: ["Calendar Month", "Pickup Counts", "Monthly Tons", "Prior Month Tons", "MoM Growth Variance"],
      tableRows: [
        ["March 2026", "114 Pickups", "256.70 Tons", "228.40 Tons", "+12.39% Max Growth"],
        ["April 2026", "120 Pickups", "289.40 Tons", "256.70 Tons", "+12.73% Consistent"],
        ["May 2026", "128 Pickups", "325.80 Tons", "289.40 Tons", "+12.57% Stable"],
        ["June 2026 (Live)", "141 Pickups", "351.20 Tons", "325.80 Tons", "+7.79% Mid-Period"],
      ],
      analystTakeaway: "Consistent 12% MoM growth in municipal volume warrants immediate truck replacement scheduling if current vehicle wear logs remain constant."
    },
    'cost-opt': {
      title: "Page 3: Cost Optimization Analysis",
      description: "Tracks operating costs per weight ton harvested. Directly flags route files operating outside optimal operational cost margins.",
      sql: `SELECT 
  z.id AS zone_id,
  z.name AS zone_name,
  SUM(wr.operational_cost_usd) AS total_operational_charge,
  SUM(wr.weight_tons) AS cumulative_weight_harvested,
  ROUND(
    SUM(wr.operational_cost_usd) / NULLIF(SUM(wr.weight_tons), 0), 
    2
  ) AS cost_per_ton_metric,
  CASE 
    WHEN (SUM(wr.operational_cost_usd) / SUM(wr.weight_tons)) > 150 THEN 'SEVERE OVER-COST'
    WHEN (SUM(wr.operational_cost_usd) / SUM(wr.weight_tons)) BETWEEN 100 AND 150 THEN 'BORDERLINE STRESS'
    ELSE 'OPTIMAL EFFICIENCY'
  END AS budgetary_governance
FROM zones z
JOIN waste_records wr ON z.id = wr.zone_id
GROUP BY z.id, z.name
ORDER BY cost_per_ton_metric DESC;`,
      tableHeaders: ["Zone ID", "Zone Name", "Operational Charge", "Weight Harvested", "Cost Per Ton Index", "Governance Alert"],
      tableRows: [
        ["Z01", "Zone A - Downtown Core", "$48,250.00", "342.50 Tons", "$140.87 per Ton", "BORDERLINE STRESS"],
        ["Z02", "Zone B - Industrial Park", "$22,400.00", "295.40 Tons", "$75.82 per Ton", "OPTIMAL EFFICIENCY"],
        ["Z03", "Zone C - Westside Suburbs", "$34,500.00", "184.20 Tons", "$187.30 per Ton", "SEVERE OVER-COST"],
        ["Z04", "Zone D - Midtown Transit", "$8,150.00", "75.10 Tons", "$108.52 per Ton", "OPTIMAL EFFICIENCY"],
      ],
      analystTakeaway: "Suburban Zone C demonstrates high costs per ton due to excessive driving distances between sparse residential bin counts. Dynamic localized clustering is recommended immediately."
    },
    'resource': {
      title: "Page 4: Resource Utilization Analysis",
      description: "Correlates total diesel fuel spent against weight collection payloads to identify loader fleet wear-and-tear degradation rates.",
      sql: `SELECT 
  wr.truck_id,
  COUNT(DISTINCT wr.zone_id) AS discrete_zones_serviced,
  SUM(wr.fuel_consumed_liters) AS cumulative_diesel_liters,
  SUM(wr.weight_tons) AS total_payload_carried,
  ROUND(
    SUM(wr.fuel_consumed_liters) / NULLIF(SUM(wr.weight_tons), 0), 
    2
  ) AS diesel_liters_spent_per_ton
FROM waste_records wr
GROUP BY wr.truck_id
ORDER BY diesel_liters_spent_per_ton DESC;`,
      tableHeaders: ["Truck ID", "Zones Checked", "Cumulative Fuel Spent", "Total Payload Carried", "Fuel Intensity Index", "Maintenance Tag"],
      tableRows: [
        ["T-102", "3 Zones", "4,820 Liters", "248.50 Tons", "19.39 L/Ton", "NEEDS ENGINE SERVICE"],
        ["T-105", "2 Zones", "3,840 Liters", "215.10 Tons", "17.85 L/Ton", "GOOD CONDITION"],
        ["T-101", "4 Zones", "5,540 Liters", "410.20 Tons", "13.50 L/Ton", "OPTIMAL TUNING"],
      ],
      analystTakeaway: "Truck T-102 consumes 43% more fuel per ton of collected load than the updated T-101 vehicle, pointing directly to sensor calibration decay or engine filter clog."
    },
    'sla-rank': {
      title: "Page 5: Collection Efficiency Rankings (SLA Rankings)",
      description: "Applies DENSE_RANK window functions partitioned by geographic zones to rank collection speeds against municipal Service Level Agreements (SLAs).",
      sql: `SELECT 
  wr.id AS record_id,
  wr.date AS record_date,
  z.name AS zone_name,
  wr.collection_time_mins,
  DENSE_RANK() OVER (
    PARTITION BY z.id 
    ORDER BY wr.collection_time_mins ASC
  ) AS internal_speed_rank,
  CASE 
    WHEN wr.collection_time_mins <= 30 THEN 'SLA compliant'
    WHEN wr.collection_time_mins BETWEEN 31 AND 45 THEN 'SLA Buffer Warning'
    ELSE 'SLA BREACH'
  END AS sla_compliance_group
FROM zones z
JOIN waste_records wr ON z.id = wr.zone_id
WHERE wr.date >= CURRENT_DATE - INTERVAL '30 days'
ORDER BY z.id, internal_speed_rank;`,
      tableHeaders: ["Record ID", "Zone Name", "Collection Latency", "Zone Speed Rank", "SLA Compliance Outcome"],
      tableRows: [
        ["REC-082", "Zone A - Downtown Core", "24 mins", "Rank 1", "SLA compliant"],
        ["REC-142", "Zone A - Downtown Core", "41 mins", "Rank 2", "SLA Buffer Warning"],
        ["REC-210", "Zone A - Downtown Core", "58 mins", "Rank 3", "SLA BREACH"],
        ["REC-055", "Zone C - Westside Suburbs", "18 mins", "Rank 1", "SLA compliant"],
      ],
      analystTakeaway: "Traffic gridlock at noon accounts for 89% of SLA breach events. Shifting pickup schedules entirely to non-peak hours resolves compliance risk."
    }
  };

  const currentAnalysis = queries[activeAnalysis];

  const triggerCopy = () => {
    navigator.clipboard.writeText(currentAnalysis.sql);
    setCopiedQuery(true);
    setTimeout(() => {
      setCopiedQuery(false);
    }, 2000);
  };

  return (
    <div id="advanced-sql-section" className="grid grid-cols-1 xl:grid-cols-4 gap-6 font-sans">
      
      {/* Visual Navigation Index / Left Menu Column */}
      <div className="bg-white border border-slate-200 rounded-xl p-5 shadow-sm flex flex-col justify-between h-fit">
        <div>
          <h3 className="text-sm font-bold font-display uppercase tracking-wider text-slate-700 mb-4 flex items-center gap-2">
            <BookOpen size={15} className="text-emerald-500" />
            Query Index & Scopes
          </h3>

          <div className="space-y-1">
            {[
              { id: 'top-waste', title: '1. Top Waste Generator', sub: 'SUM vs Aggregation window', icon: ArrowUpRight },
              { id: 'growth', title: '2. MoM Growth Velocity', sub: 'LAG & Month-on-Month trends', icon: Calendar },
              { id: 'cost-opt', title: '3. Cost Optimization Map', sub: 'Budget metrics & CASE groups', icon: DollarSign },
              { id: 'resource', title: '4. Resource Fuel Intensity', sub: 'Fuel per payload subquery', icon: Truck },
              { id: 'sla-rank', title: '5. SLA Speed Partition', sub: 'DENSE_RANK() PARTITION BY', icon: Award },
            ].map((tab) => {
              const Icon = tab.icon;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTabSafe(tab.id as any)}
                  className={`w-full text-left p-3 rounded-lg border transition cursor-pointer flex justify-between items-center ${
                    activeAnalysis === tab.id 
                      ? 'border-emerald-500 bg-emerald-50/50 text-[#047857]' 
                      : 'border-transparent text-slate-600 hover:bg-slate-50'
                  }`}
                >
                  <div>
                    <h5 className="text-xs font-bold font-sans">{tab.title}</h5>
                    <p className="text-[10px] text-slate-500 mt-0.5">{tab.sub}</p>
                  </div>
                  <Icon size={12} className={activeAnalysis === tab.id ? 'text-emerald-600' : 'text-slate-400'} />
                </button>
              );
            })}
          </div>
        </div>

        <div className="border-t border-slate-100 pt-4 mt-8 text-[10px] text-slate-500 leading-normal flex items-start gap-1.5 bg-[#FAFCFF] p-2.5 rounded-lg border border-slate-205">
          <Database size={13} className="text-emerald-500 mt-0.5 flex-shrink-0" />
          <span>Postgres schema is normalized to 3NF. Join vectors optimized across primary index hashes.</span>
        </div>
      </div>

      {/* SQL Workbench Display Screen / Right 3 columns */}
      <div className="xl:col-span-3 bg-white border border-slate-200 rounded-xl p-6 shadow-sm flex flex-col justify-between">
        
        {/* Header Block */}
        <div>
          <div className="flex justify-between items-start border-b border-slate-100 pb-3 mb-4">
            <div>
              <h4 className="text-md font-bold text-slate-800 font-display flex items-center gap-2">
                <Code className="text-emerald-500" size={16} />
                {currentAnalysis.title}
              </h4>
              <p className="text-xs text-slate-500 mt-0.5">
                {currentAnalysis.description}
              </p>
            </div>
            <button
              onClick={triggerCopy}
              className="px-3 py-1.5 bg-slate-150 hover:bg-slate-200 border border-slate-250 text-slate-705 font-bold text-xs rounded-lg flex items-center gap-1.5 transition duration-150 cursor-pointer shadow-xs"
            >
              {copiedQuery ? (
                <>
                  <CheckCircle2 size={12} className="text-emerald-600" />
                  <span>Copied!</span>
                </>
              ) : (
                <>
                  <Copy size={12} />
                  <span>Copy SQL Code</span>
                </>
              )}
            </button>
          </div>

          {/* SQL Display Terminal */}
          <div className="relative">
            <pre className="bg-slate-900 border border-slate-950 p-4 rounded-lg text-emerald-400 font-mono text-[11px] overflow-x-auto leading-relaxed select-all shadow-inner h-52">
              <code>{currentAnalysis.sql}</code>
            </pre>
            <span className="absolute bottom-2 right-2 text-[9px] font-mono text-slate-600 uppercase tracking-widest bg-slate-950 px-1.5 py-0.5 rounded select-none">
              POSTGRESQL DIALECT
            </span>
          </div>

          {/* Table display */}
          <div className="mt-5 space-y-2.5">
            <span className="text-[10px] font-bold font-mono tracking-wider uppercase text-slate-400">DBMS Output Screen Simulation</span>
            <div className="overflow-x-auto border border-slate-200 rounded-lg bg-white shadow-sm">
              <table className="w-full text-left text-xs border-collapse">
                <thead>
                  <tr className="bg-slate-50 text-slate-505 font-mono text-[9px] uppercase font-heavy tracking-wider border-b border-slate-200">
                    {currentAnalysis.tableHeaders.map((h, i) => (
                      <th key={i} className="p-2.5">{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 font-mono text-[11px] text-slate-750">
                  {currentAnalysis.tableRows.map((row, rIdx) => (
                    <tr key={rIdx} className="hover:bg-slate-50/50 transition">
                      {row.map((val, cIdx) => (
                        <td key={cIdx} className="p-2.5 font-medium">{val}</td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>

        {/* Actionable Insights */}
        <div className="mt-5 pt-4 border-t border-slate-100 flex items-start gap-2.5 text-xs text-slate-705 leading-relaxed bg-[#FAFCFF] p-3 rounded-lg border border-slate-205">
          <Award className="text-emerald-600 flex-shrink-0 mt-0.5" size={15} />
          <div>
            <strong>Analyst Takeaway Briefing:</strong> {currentAnalysis.analystTakeaway}
          </div>
        </div>

      </div>
    </div>
  );

  function setActiveTabSafe(id: 'top-waste' | 'growth' | 'cost-opt' | 'resource' | 'sla-rank') {
    setActiveAnalysis(id);
  }
}
