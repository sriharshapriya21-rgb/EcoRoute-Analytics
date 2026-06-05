/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { 
  BarChart, 
  Settings, 
  Sliders, 
  AreaChart, 
  TrendingUp, 
  DollarSign, 
  Leaf, 
  Maximize2, 
  BookOpen,
  Calendar,
  Layers,
  ChevronDown,
  Info
} from 'lucide-react';

export default function PowerBIShowcaseView() {
  const [activeReport, setActiveReport] = useState<'exec' | 'forecast' | 'kpi' | 'trend' | 'sustainability'>('exec');
  const [selectedZoneFilter, setSelectedZoneFilter] = useState('All Zones');
  const [selectedClassFilter, setSelectedClassFilter] = useState('All Sectors');

  const reportsList = {
    'exec': {
      title: "Executive Dashboard",
      focus: "High-level summary for City Directors & ESG councils. Highlights total budget spend vs carbon abatement targets.",
      dax: `// High-impact executive DAX measure
Total_Municipal_ROI = 
DIVIDE(
    [Net_Cost_Savings] - [Implementation_CAPEX],
    [Implementation_CAPEX],
    0
)`,
      daxDoc: "Measures overall return on logistical investment across the 90-day smart pilot, ignoring baseline fixed vehicle depreciation coefficients.",
      visuals: [
        { type: "Card", title: "Active Municipal Budget", value: "$412.5K", delta: "-8.4% vs Baseline", color: "text-emerald-500" },
        { type: "Gauge", title: "Carbon Offset Target Achieved", value: "81.4%", delta: "+12.2% Compliant", color: "text-emerald-400" },
        { type: "Card", title: "Fleet Duty-Cycle Load", value: "82.6%", delta: "Optimal Zone", color: "text-blue-400" }
      ],
      insights: [
        "VRP Route Optimization delivered $48,350 USD net savings in the first quarter of deployment.",
        "Downtown Core (Zone Z01) accounts for the largest budget strain at 38% due to pedestrian bin density overrides."
      ]
    },
    'forecast': {
      title: "Forecast Dashboard",
      focus: "Machine Learning projections showing daily waste volume. Tracks confidence intervals and potential spill risks.",
      dax: `// Forecast upper confidence interval calculation
Prophet_Upper_Limit_Tons = 
[Actual_Daily_Tons] + ( [Forecast_Error_Margin] * 1.96 )`,
      daxDoc: "Formulates standard 95% confidence bounds over forecasted values to automatically flag zones with critical volume drift risks.",
      visuals: [
        { type: "Card", title: "Predicted 30D Volume Velocity", value: "12,450 Tons", delta: "+4.1% MoM Trend", color: "text-amber-500" },
        { type: "Gauge", title: "Predictive Overflow Alarm Trigger", value: "88.2%", delta: "Critical in Sector Z01", color: "text-rose-450" },
        { type: "Card", title: "RMSE Margin of Error", value: "2.14 Tons", delta: "Excellent confidence score", color: "text-emerald-500" }
      ],
      insights: [
        "Predicted tonnage is forecasted to hit a seasonal peak in July due to summer tourism.",
        "VRP Fleet scheduler is advised to scale active vehicles in Zone 1 by 15.4% over the upcoming 60 days."
      ]
    },
    'kpi': {
      title: "KPI Dashboard",
      focus: "Granular operational indicators. Tracks fleet performance, collection speeds, on-time arrivals, and sensor uptimes.",
      dax: `// Collection Speed Performance Rank
Collection_Latency_Score = 
ABS(
    AVERAGE(waste_records[collection_time_mins]) - 30
)`,
      daxDoc: "Measures total absolute variance from the 30-minute standard SLA benchmark. Lower scores represent higher compliance speeds.",
      visuals: [
        { type: "Card", title: "SLA Arrival Compliance Rate", value: "94.8%", delta: "+2.3% improved", color: "text-emerald-500" },
        { type: "Gauge", title: "Telemetry Sensor Ping Success", value: "98.2%", delta: "Highly Durable", color: "text-teal-400" },
        { type: "Card", title: "Avg Container Fill Level", value: "62.4%", delta: "Optimal trigger limit", color: "text-emerald-400" }
      ],
      insights: [
        "On-time arrivals hit an all-time pilot high of 97.4% in Westside Suburbs. High correlation found with custom morning transit maps.",
        "Delay times are heavily tied to peak afternoon congestion slots between 12:30 PM and 2:00 PM."
      ]
    },
    'trend': {
      title: "Trend Dashboard",
      focus: "Time series histories mapping volume. Identifies micro-loading shifts and holiday spike behaviors.",
      dax: `// Roll-up 7-Day Moving Average Tonnage
M_Avg_7Day_Tons = 
AVERAGEX(
    DATESINPERIOD('Calendar'[Date], LASTDATE('Calendar'[Date]), -7, DAY),
    [Total_Weight_Tons]
)`,
      daxDoc: "Applies simple roll-up filters over a calendar dimension block to smooth out daily micro-spikes and present clean trend lines.",
      visuals: [
        { type: "Card", title: "Weekly Moving Vol Avg", value: "524.2 Tons", delta: "+1.2% variance", color: "text-blue-450" },
        { type: "Gauge", title: "Cardboard Recycle Ratio", value: "42.8%", delta: "+6.2% Organic split", color: "text-emerald-450" },
        { type: "Card", title: "Total Sensor Reports Rec.", value: "4,640 Pings", delta: "100% telemetry coverage", color: "text-violet-400" }
      ],
      insights: [
        "Aesthetic recyclables volume rose by 14.5% during local neighborhood community sorting programs.",
        "Per-ton diesel expenses dropped consistently for 6 consecutive weeks post-VRP deployment."
      ]
    },
    'sustainability': {
      title: "Sustainability Dashboard",
      focus: "Monitors green performance. Measures carbon offsets, organics composting rates, and waste diversion indexes.",
      dax: `// Carbon avoidance formula based on organics diversion
CO2_Offset_Credit_Tons = 
( [Organic_Tons_Diverted] * 0.85 ) - ( [Waste_Tons_Landfilled] * 0.12 )`,
      daxDoc: "Calculates net environmental offsets achieved by diverting heavy composting inputs from standard landfills.",
      visuals: [
        { type: "Card", title: "Net CO₂ Carbon Avoided", value: "36.8 Tons", delta: "Equal to 842 tree saplings", color: "text-emerald-400" },
        { type: "Gauge", title: "Compost Diversion Rate", value: "74.8%", delta: "Goal: 80% achieved", color: "text-emerald-500" },
        { type: "Card", title: "Landfill Refuse Ratio", value: "25.2%", delta: "Perfect progressive drop", color: "text-teal-400" }
      ],
      insights: [
        "Westside and East Waterfront residential segments are leading green carbon credits across the municipal pilot.",
        "Hazardous and e-waste collection programs successfully captured 1.4 Tons of heavy metals off soil pathways."
      ]
    }
  };

  const report = reportsList[activeReport];

  return (
    <div className="space-y-6 font-sans">
      
      {/* Visual Navigation Menu */}
      <div className="bg-white dark:bg-[#0F172A] border border-slate-150 dark:border-slate-850 rounded-2xl p-6 shadow-xs">
        <div className="flex flex-col xl:flex-row items-start xl:items-center justify-between border-b border-slate-100 dark:border-slate-800 pb-5 mb-5 gap-4">
          <div>
            <h2 className="text-base font-extrabold font-display tracking-tight text-slate-900 dark:text-white flex items-center gap-2">
              <Layers className="text-emerald-500" size={18} />
              Power BI Embedded Workspace Simulator
            </h2>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
              Check planned dashboard pages, interactive DAX calculations, and high-fidelity embedded visual mockups.
            </p>
          </div>
          <div className="flex flex-wrap bg-slate-50 dark:bg-slate-900/40 p-1 rounded-xl border border-slate-150 dark:border-slate-800 text-xs font-semibold gap-1">
            {[
              { id: 'exec', label: 'Executive' },
              { id: 'forecast', label: 'ML Projections' },
              { id: 'kpi', label: 'Compliance KPIs' },
              { id: 'trend', label: 'Trend Timelines' },
              { id: 'sustainability', label: 'Sustainability' }
            ].map((btn) => (
              <button
                key={btn.id}
                onClick={() => setActiveReport(btn.id as any)}
                className={`px-3.5 py-2 rounded-lg transition-all duration-200 cursor-pointer ${activeReport === btn.id ? 'bg-emerald-600 text-white shadow-xs' : 'text-slate-650 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800/60'}`}
              >
                {btn.label}
              </button>
            ))}
          </div>
        </div>

        {/* Embedded Filter Bar simulator */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 bg-slate-50 dark:bg-slate-900/60 p-4 rounded-xl border border-slate-150 dark:border-slate-800 text-xs mb-6">
          <div className="flex items-center gap-2">
            <span className="font-bold text-slate-550 dark:text-slate-400 font-mono text-[9px] uppercase tracking-wider">Region:</span>
            <div className="relative w-full">
              <select 
                value={selectedZoneFilter}
                onChange={(e) => setSelectedZoneFilter(e.target.value)}
                className="w-full bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-805 rounded-lg p-2 text-xs focus:outline-none focus:border-emerald-500 dark:text-white"
              >
                <option>All Zones</option>
                <option>Downtown Core (Z01)</option>
                <option>Industrial Park (Z02)</option>
                <option>Westside Suburbs (Z03)</option>
              </select>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <span className="font-bold text-slate-550 dark:text-slate-400 font-mono text-[9px] uppercase tracking-wider">Sector:</span>
            <div className="relative w-full">
              <select 
                value={selectedClassFilter} 
                onChange={(e) => setSelectedClassFilter(e.target.value)}
                className="w-full bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-805 rounded-lg p-2 text-xs focus:outline-none focus:border-emerald-500 dark:text-white"
              >
                <option>All Sectors</option>
                <option>Commercial</option>
                <option>Residential</option>
                <option>Industrial</option>
              </select>
            </div>
          </div>

          <div className="flex items-center gap-2 justify-end md:col-span-2 text-[10px] text-slate-500 dark:text-slate-400 font-mono">
            <span>Power BI Engine Version: <strong className="text-slate-705 dark:text-white">Premium Cloud Pro</strong></span>
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-ping" />
          </div>
        </div>

        {/* HIGH-FIDELITY EMBEDDED DASHBOARD CONTAINER MOCKUP */}
        <div className="border border-slate-300 dark:border-slate-800 bg-slate-900 dark:bg-slate-950/80 rounded-2xl p-6 relative overflow-hidden select-none shadow-md">
          {/* Mock Screen Top Control Ribbon */}
          <div className="flex justify-between items-center border-b border-slate-800 pb-4 mb-5 text-[9.5px] font-sans">
            <span className="text-white font-extrabold flex items-center gap-1.5 uppercase font-display tracking-wider">
              <BarChart size={13} className="text-emerald-400" />
              Power BI Embedded Platform — {report.title}
            </span>
            <div className="flex items-center gap-3 text-slate-400 font-mono">
              <span>Filter Applied: {selectedZoneFilter} • {selectedClassFilter}</span>
              <span className="px-2 py-0.5 bg-slate-950 text-slate-400 border border-slate-850 rounded font-black select-none uppercase text-[8px] tracking-widest">
                Ratio 16:9
              </span>
            </div>
          </div>

          {/* KPI Widget Deck */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
            {report.visuals.map((vis, i) => (
              <div key={i} className="bg-[#0D1527] border border-slate-800 p-4.5 rounded-xl flex flex-col justify-between h-26 shadow-2xs hover:border-slate-700 transition">
                <span className="text-[9.5px] text-slate-500 uppercase tracking-widest font-mono font-bold block">{vis.type}: {vis.title}</span>
                <div className={`text-2xl font-black font-mono leading-none my-1 tracking-tight ${vis.color}`}>{vis.value}</div>
                <span className="text-[9px] text-[#10B981] font-bold font-sans flex items-center gap-1">⏱️ {vis.delta}</span>
              </div>
            ))}
          </div>

          {/* Large Graphical Visualization Wireframe Mockup */}
          <div className="grid grid-cols-1 xl:grid-cols-12 gap-5">
            
            {/* The Visual Stage (SVG simulation) (8 columns) */}
            <div className="xl:col-span-8 bg-[#070D19] border border-slate-800 rounded-xl p-4.5 flex flex-col justify-between h-60">
              <div className="flex justify-between items-center mb-1">
                <span className="text-[9.5px] font-mono uppercase tracking-wider text-slate-500">Visual Component: Time-Series Cluster Distribution Map</span>
                <span className="text-[8px] bg-slate-900 text-slate-450 px-2 py-0.5 rounded uppercase font-mono border border-slate-800">D3 Live View</span>
              </div>
              
              {/* Dynamic SVG Mockup Chart based on tab */}
              <div className="flex-grow flex items-end justify-between px-4 pb-2 pt-4 h-32 relative">
                {/* Horizontal reference lines */}
                <div className="absolute inset-x-0 top-1/4 border-t border-slate-800/80 border-dashed pointer-events-none" />
                <div className="absolute inset-x-0 top-2/4 border-t border-slate-800/80 border-dashed pointer-events-none" />
                <div className="absolute inset-x-0 top-3/2 border-t border-slate-800/80 pointer-events-none" />

                {/* Animated graphic representing actual visual types */}
                <div className="w-full flex items-end justify-around h-26">
                  {[35, 65, 45, 80, 55, 95, 75].map((val, idx) => (
                    <div key={idx} className="flex flex-col items-center w-8 gap-1.5 z-10">
                      <div 
                        className="w-full rounded-t-sm transition-all duration-500 bg-gradient-to-t from-emerald-600/60 to-emerald-400 border border-emerald-500/50 hover:to-emerald-300"
                        style={{ height: `${val}%` }}
                      />
                      <span className="text-[8px] font-mono text-slate-500">Wk {idx+1}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="flex justify-between items-center border-t border-slate-850 pt-3 text-[8.5px] text-slate-500 font-mono uppercase">
                <span>Data coverage range: 100% verified</span>
                <span>Active coordinates: (24.85, 122.34)</span>
              </div>
            </div>

            {/* Sidebar metadata contextual briefs (4 columns) */}
            <div className="xl:col-span-4 bg-[#070D19] border border-slate-800 rounded-xl p-4.5 flex flex-col justify-between h-60">
              <div>
                <span className="text-[9.5px] font-mono uppercase tracking-wider text-slate-550 block">Report Page Drill-Through</span>
                <h5 className="text-xs font-bold text-slate-205 mt-2 font-display">{report.title} Page Notes</h5>
                <p className="text-[11px] text-slate-400 leading-normal mt-1.5 font-sans">
                  {report.focus}
                </p>
              </div>

              <div className="space-y-1.5 border-t border-slate-850 pt-3 mt-3">
                <span className="text-[9px] font-mono text-slate-500 uppercase tracking-widest block font-bold">Automated Observations:</span>
                {report.insights.map((ins, i) => (
                  <div key={i} className="flex items-start gap-1.5 text-[10.5px] text-slate-400 font-sans leading-relaxed">
                    <span className="text-emerald-500 font-bold flex-shrink-0">•</span>
                    <span>{ins}</span>
                  </div>
                ))}
              </div>
            </div>

          </div>

          {/* Bottom status bar representing desktop taskbar */}
          <div className="mt-5 pt-3.5 border-t border-slate-800 flex items-center justify-between text-[8px] text-slate-500 font-mono uppercase">
            <span>Microsoft Power BI Framework v2.102 • Embedding Compliant</span>
            <span>Refreshed: 100% up-to-date</span>
          </div>

        </div>
      </div>

      {/* COMPACT DETAILED DAX FORMULATION MODULE */}
      <div className="bg-white dark:bg-[#0F172A] border border-slate-150 dark:border-slate-850 rounded-2xl p-6 shadow-xs">
        <div className="border-b border-slate-100 dark:border-slate-800 pb-4 mb-5">
          <h3 className="text-sm font-bold font-display uppercase tracking-wider text-slate-900 dark:text-white flex items-center gap-2">
            <BookOpen size={15} className="text-emerald-500" />
            Recruiter-Specific DAX Measures Portfolio Details
          </h3>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
            The calculations of this municipal waste model rely on enterprise DAX formulas implemented to support drill-through filters.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* DAX Code panel */}
          <div className="lg:col-span-8 relative">
            <pre className="bg-slate-50 dark:bg-slate-900 border border-slate-150 dark:border-slate-805 p-4.5 rounded-xl text-emerald-800 dark:text-emerald-400 font-mono text-[11px] overflow-x-auto h-48 leading-relaxed select-all">
              <code>{report.dax}</code>
            </pre>
            <span className="absolute bottom-2 right-2 text-[9px] font-mono text-slate-500 dark:text-slate-400 bg-white dark:bg-slate-950 border border-slate-200 dark:border-slate-800 px-2 py-0.5 rounded select-none">
              DAX Expression
            </span>
          </div>

          {/* DAX explanatory notes */}
          <div className="lg:col-span-4 space-y-3.5 text-xs text-slate-650 dark:text-slate-400 leading-relaxed bg-slate-50/50 dark:bg-slate-900/30 p-4.5 rounded-xl border border-dashed border-slate-200 dark:border-slate-805">
            <h5 className="font-bold text-slate-900 dark:text-white font-display flex items-center gap-1.5 uppercase tracking-wider text-[11px]">
              <Info size={14} className="text-emerald-600" />
              DAX Logical Model Context
            </h5>
            <p>
              <strong>Measure Scope:</strong> {report.title}
            </p>
            <p>
               {report.daxDoc}
            </p>
            <div className="text-[10px] text-slate-400 dark:text-slate-500 italic">
              * Note: Formula utilizes filter-context propagation across multiple dimensional tables (Calendar, Regions, and Fact Table) ensuring 100% SLA validation.
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
