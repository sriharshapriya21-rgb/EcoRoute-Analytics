/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Layout, Filter, ArrowRight, ShieldCheck, HelpCircle, Landmark, Award } from 'lucide-react';

interface DAXFormula {
  measure: string;
  code: string;
  description: string;
  outputVal: string;
}

export default function PowerBIReview() {
  const [activePage, setActivePage] = useState<number>(1);

  const pbiPages = [
    { num: 1, title: 'Executive Summary', focus: 'Total Waste, Overall Logistics efficiency indicator dials, carbon emissions totals, and fleet health.' },
    { num: 2, title: 'Waste Performance Ledger', focus: 'Tonnage weights per dump, fleet load utilization margins, and collection latency.' },
    { num: 3, title: 'Zone Analytics', focus: 'Individual quadrant risk ratings, best/worst sorted bins ranks, and population correlation ratios.' },
    { num: 4, title: 'Machine Forecasting', focus: 'ARIMA volume projection confidence envelopes, weather heat indexing, and equipment safety ranges.' },
    { num: 5, title: 'Cost Optimization', focus: 'Route bypass cost curves, premium fuel burn surcharges, and truck maintenance budgets.' },
    { num: 6, title: 'Sustainability Rating', focus: 'Organic compost offset calculation grids, green city indicators, and emissions mitigation targets.' },
    { num: 7, title: 'Strategic Recommendations', focus: 'Automated fleet scheduling revisions, dynamic sweep insertions, and sorting bins placement maps.' }
  ];

  const daxFormulas: DAXFormula[] = [
    {
      measure: 'Total Waste Collected (Tons)',
      code: `Total Tons Collected = SUM('waste_records'[weight_tons])`,
      description: 'Aggregates absolute volume weights captured across all active municipal sensor dumpsters.',
      outputVal: '5,354.0 Tons'
    },
    {
      measure: 'Logistic Operation Efficiency %',
      code: `Collection Efficiency % = 
VAR TotalLoads = COUNTROWS('waste_records')
VAR LateLoads = CALCULATE(
    COUNTROWS('waste_records'), 
    'waste_records'[collection_time_mins] >= 85 || 'waste_records'[overflow_incident] = TRUE
)
RETURN 
DIVIDE(TotalLoads - LateLoads, TotalLoads, 1.0) * 100`,
      description: 'Calculates the net efficiency coefficient by penalizing delayed sweeps and active overflow exceptions.',
      outputVal: '91.80%'
    },
    {
      measure: 'YTD Tonnage Mass Growth Rate %',
      code: `Mass Growth % = 
VAR CurrentTons = [Total Tons Collected]
VAR LastYearTons = CALCULATE(
    [Total Tons Collected], 
    SAMEPERIODLASTYEAR('Calendar'[Date])
)
RETURN 
DIVIDE(CurrentTons - LastYearTons, LastYearTons, 0) * 100`,
      description: 'Leverages Time Intelligence DAX to compare current fiscal collections with last year same period volumes.',
      outputVal: '+12.40%'
    },
    {
      measure: 'Dynamic Compost Divert Index',
      code: `Divert Ratio = 
DIVIDE(
    CALCULATE([Total Tons Collected], 'waste_records'[waste_type] = "Organic" || 'waste_records'[waste_type] = "Recyclable"), 
    [Total Tons Collected], 
    0
)`,
      description: 'Ratios structural recycling and yard organic diverted masses against unsegregated landfill weights.',
      outputVal: '70.70%'
    }
  ];

  return (
    <div id="pbi-analytics-module" className="grid grid-cols-1 xl:grid-cols-3 gap-6 font-sans">
      {/* Power BI Simulator Frame / 2 columns */}
      <div className="xl:col-span-2 bg-white border border-slate-200 rounded-xl p-5 shadow-sm flex flex-col justify-between">
        <div className="w-full">
          <div className="flex justify-between items-center border-b border-slate-100 pb-4 mb-4">
            <div>
              <h3 className="text-lg font-bold font-display tracking-tight text-slate-800 flex items-center gap-2">
                <Layout className="text-emerald-500" size={18} />
                Power BI Dynamic Report Structure Page
              </h3>
              <p className="text-xs text-slate-550">
                Interactive simulator highlighting enterprise DAX models and Drill-Through filters.
              </p>
            </div>
            <span className="text-[9px] font-mono border border-slate-200 text-slate-600 bg-slate-50 px-2 py-0.5 rounded font-bold uppercase">
              7 PAGES PLANNED
            </span>
          </div>

          {/* Simulated Tab Deck representing PowerBI pages */}
          <div className="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-7 gap-1 bg-slate-100/50 p-1 rounded-lg border border-slate-200 text-[10px] sm:text-xs">
            {pbiPages.map((page) => (
              <button
                key={page.num}
                onClick={() => setActivePage(page.num)}
                className={`py-2 text-[10px] font-bold rounded text-center transition cursor-pointer leading-wide ${
                  activePage === page.num
                    ? 'bg-emerald-500 text-white font-bold shadow-xs'
                    : 'text-slate-600 hover:text-slate-800 hover:bg-white'
                }`}
              >
                Page {page.num}
              </button>
            ))}
          </div>

          {/* Interactive Screen viewport mockup */}
          <div className="mt-4 p-5 bg-slate-900 border border-slate-950 rounded-xl relative overflow-hidden select-none">
            {/* Visual Header Mock */}
            <div className="flex justify-between items-center border-b border-slate-800 pb-3 mb-4 text-[10px] font-sans">
              <span className="font-semibold text-white flex items-center gap-1.5 uppercase font-display">
                <Landmark size={12} className="text-emerald-400" />
                Municipal Waste Command Center Dashboard — Power BI Premium
              </span>
              <span className="text-slate-500 font-mono">WORKSPACE: ECODATA_CIVIC_PROD</span>
            </div>

            {/* Active Page Mock Detail */}
            <div className="space-y-4">
              <div className="flex justify-between items-start gap-4">
                <div>
                  <h4 className="text-lg font-bold font-display text-white">
                    {pbiPages.find(p => p.num === activePage)?.title} Mockup Screen
                  </h4>
                  <p className="text-xs text-slate-400 mt-1 leading-normal">
                    {pbiPages.find(p => p.num === activePage)?.focus}
                  </p>
                </div>
                <span className="px-1 py-0.5 bg-slate-950 border border-slate-800 text-[9px] text-emerald-400 font-mono font-black select-none rounded uppercase">
                  DRILL-THROUGH ACTIVE
                </span>
              </div>

              {/* Visual elements box */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-3">
                <div className="border border-slate-800 bg-slate-955 p-3 rounded-lg flex flex-col justify-between h-24">
                  <span className="text-[9px] text-slate-500 uppercase tracking-wider font-mono">Visual Target Card</span>
                  <div className="text-lg font-black font-mono text-emerald-300">Dial Value OK</div>
                  <div className="text-[8px] text-slate-600">FILTER: ALl Zones Select</div>
                </div>
                <div className="border border-slate-800 bg-slate-955 p-3 rounded-lg flex flex-col justify-between h-24">
                  <span className="text-[9px] text-slate-500 uppercase tracking-wider font-mono">Matrix Drill Break</span>
                  <div className="text-lg font-black font-mono text-emerald-300">Calculated Row</div>
                  <div className="text-[8px] text-slate-600">Diverted tons correlation</div>
                </div>
                <div className="border border-slate-800 bg-slate-955 p-3 rounded-lg flex flex-col justify-between h-24">
                  <span className="text-[9px] text-slate-500 uppercase tracking-wider font-mono">Interactive Filter Slicer</span>
                  <div className="text-xs font-mono text-slate-350">Zone_ID IN ("Z01","Z02")</div>
                  <div className="text-[8px] text-slate-600">Multi-select slicer applied</div>
                </div>
              </div>
            </div>

            {/* PowerBI Bottom status footer */}
            <div className="mt-5 pt-3 border-t border-slate-800 flex items-center justify-between text-[8px] text-slate-600 font-mono uppercase">
              <span>REPORT REFRESHED: 4 mins ago</span>
              <span>DAX ENGINE: COMPLIANT</span>
            </div>
          </div>
        </div>

        <div className="mt-4 pt-4 border-t border-slate-100 text-xs text-slate-500 flex items-center justify-between">
          <span className="italic text-[10px]">
            * Highlighting drill-through filters for a seamless BI Analyst workspace evaluation.
          </span>
          <span className="font-mono text-[9px] text-slate-400">Premium Embed</span>
        </div>
      </div>

      {/* Power BI DAX Table / 1 column */}
      <div className="bg-white border border-slate-200 rounded-xl p-5 shadow-sm flex flex-col justify-between">
        <div>
          <h3 className="text-sm font-bold font-display uppercase tracking-wider text-slate-800 mb-4 flex items-center gap-2">
            <Award size={15} className="text-emerald-500" />
            Optimized DAX Measures
          </h3>

          <div className="space-y-4">
            {daxFormulas.map((dax, index) => (
              <div key={index} className="space-y-1">
                <div className="flex justify-between items-center text-xs">
                  <span className="font-bold text-slate-800">{dax.measure}</span>
                  <span className="font-mono text-[10px] text-emerald-700 font-extrabold">{dax.outputVal}</span>
                </div>
                <pre className="bg-slate-50 border border-slate-200 p-2.5 rounded text-[10px] font-mono text-emerald-800 overflow-x-auto whitespace-pre leading-relaxed select-all">
                  {dax.code}
                </pre>
                <p className="text-[9px] text-slate-600 leading-snug">
                  {dax.description}
                </p>
              </div>
            ))}
          </div>
        </div>

        <div className="border-t border-slate-100 pt-4 mt-4 font-sans text-xs text-slate-600 flex items-center gap-1.5">
          <ShieldCheck size={13} className="text-emerald-600" />
          Validated for Power BI Desktop & Services Workspace
        </div>
      </div>
    </div>
  );
}
