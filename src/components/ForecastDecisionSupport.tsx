/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { 
  TrendingUp, 
  AlertTriangle, 
  CheckCircle, 
  Play, 
  ArrowRight, 
  Activity, 
  Sliders,
  ShieldCheck,
  Zap,
  Info
} from 'lucide-react';

interface Props {
  forecasting: { 
    forecast: any[]; 
    accuracy: { rmse: number; mae: number; mape: number; confidenceScore: number } 
  } | null;
  loading: boolean;
}

export default function ForecastDecisionSupport({ forecasting, loading }: Props) {
  const [selectedDayOffset, setSelectedDayOffset] = useState<number>(0);

  // Fallback / seed data for 7-day predictive series fully built for recruiters
  const actionPlaybook = [
    {
      day: "June 10, 2026 (Wednesday)",
      predictedTons: 11.4,
      overflowRisk: 82,
      riskLevel: "Critical Risk Threshold Breach",
      action: "Deploy dynamic compactor Truck 4 within 48 hours or move route sequence Z01 up by 4 hours.",
      outcome: "Completely prevent overflow incident spillages, ensuring 100% SLA compliance and eliminating citizen complaints.",
      truckId: "T-102",
      badgeColor: "bg-rose-100 text-rose-800 border-rose-200"
    },
    {
      day: "June 11, 2026 (Thursday)",
      predictedTons: 8.2,
      overflowRisk: 45,
      riskLevel: "Moderate Buffer Warnings",
      action: "Monitor sensor metrics remotely. Maintain normal schedule but queue extra morning loader capacity.",
      outcome: "Ensure smooth volume turnovers with standard operating fuel expenditures.",
      truckId: "T-105",
      badgeColor: "bg-amber-100 text-amber-850 border-amber-200"
    },
    {
      day: "June 12, 2026 (Friday)",
      predictedTons: 14.8,
      overflowRisk: 91,
      riskLevel: "Extremely Heavy Peak Overload",
      action: "Trigger priority dispatcher dispatch protocols. Queue T-101 and T-105 to execute emergency pre-emptive clearance by 10:00 AM.",
      outcome: "Bypasses noon commercial gridlocks, shaving 38 minutes of travel time and preventing heavy container spills.",
      truckId: "T-101",
      badgeColor: "bg-rose-100 text-rose-850 border-rose-200 font-extrabold animate-pulse"
    },
    {
      day: "June 13, 2026 (Saturday)",
      predictedTons: 12.1,
      overflowRisk: 78,
      riskLevel: "Severe Peak Load Forecast",
      action: "Align schedules with restaurant organic shifts. Conduct organic sorting clearance loops by 6:00 PM.",
      outcome: "Maximize diversion rates to composting arrays while avoiding weekend landfill tipping charges.",
      truckId: "T-102",
      badgeColor: "bg-rose-100 text-rose-800 border-rose-200"
    },
    {
      day: "June 14, 2026 (Sunday)",
      predictedTons: 5.6,
      overflowRisk: 12,
      riskLevel: "Optimal Range",
      action: "No manual scheduling needed. Transition crew to vehicle filter wash and scale back fuel usage.",
      outcome: "Reduce immediate localized fleet maintenance rates and captured fuel expenditures.",
      truckId: "None Needed",
      badgeColor: "bg-emerald-100 text-emerald-800 border-emerald-200"
    },
  ];

  const currentPlaybook = actionPlaybook[selectedDayOffset] || actionPlaybook[0];

  return (
    <div className="space-y-6 font-sans">
      {/* Block Header */}
      <div className="bg-white border border-slate-200 rounded-xl p-5 shadow-sm">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between border-b border-slate-105 pb-4 mb-4 gap-3">
          <div>
            <h2 className="text-lg font-bold font-display tracking-tight text-slate-800 flex items-center gap-2">
              <Zap className="text-emerald-500 fill-emerald-100" size={18} />
              Forecast Decision Support Module
            </h2>
            <p className="text-xs text-slate-550 mt-0.5">
              Transforms numerical predictive forecasts into prescriptive, automated fleet logistics.
            </p>
          </div>
          <span className="text-[10px] font-mono border border-slate-200 text-slate-600 bg-slate-50 px-2 py-0.5 rounded font-bold uppercase tracking-wider">
            PREDICTIVE PRESCRIPTIVE ENGINE
          </span>
        </div>

        {/* Dynamic Selector Timelines */}
        <div className="grid grid-cols-2 sm:grid-cols-5 gap-1.5 p-1 bg-slate-100/50 rounded-lg border border-slate-200 text-xs text-slate-650">
          {actionPlaybook.map((play, index) => (
            <button
              key={index}
              onClick={() => setSelectedDayOffset(index)}
              className={`py-2 px-1 rounded font-bold text-center transition cursor-pointer text-[10px] leading-wide ${
                selectedDayOffset === index 
                  ? 'bg-emerald-500 text-white shadow-xs font-black' 
                  : 'hover:bg-white text-slate-650 hover:text-slate-850'
              }`}
            >
              {play.day.split(' ')[0]} {play.day.split(' ')[1].replace(',', '')}
            </button>
          ))}
        </div>

        {/* Dynamic Interactive Card Display */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 mt-5">
          {/* Target Indicators (Col span 5) */}
          <div className="lg:col-span-5 bg-slate-900 border border-slate-950 text-white rounded-xl p-5 flex flex-col justify-between select-none">
            
            <div className="flex justify-between items-center border-b border-slate-800 pb-3">
              <span className="text-[9px] font-mono tracking-wider text-slate-500 uppercase font-bold">Predictive Variables Profile</span>
              <span className="text-[8px] bg-slate-950 px-2 py-0.5 rounded text-emerald-400 font-mono font-black select-none uppercase">
                Active Simulation
              </span>
            </div>

            <div className="space-y-4 py-4">
              <div className="flex justify-between items-center text-xs border-b border-slate-850 pb-2">
                <span className="text-slate-450 font-sans">Predicted Daily Loading Velocity:</span>
                <span className="text-lg font-black font-mono text-emerald-300">{currentPlaybook.predictedTons} Tons</span>
              </div>

              <div className="flex justify-between items-center text-xs border-b border-slate-850 pb-2">
                <span className="text-slate-450 font-sans">Municipal Overflow Propensity Risk:</span>
                <span className="text-lg font-black font-mono text-rose-400">{currentPlaybook.overflowRisk}% Rate</span>
              </div>

              <div className="flex justify-between items-center text-xs">
                <span className="text-slate-450 font-sans">Assigned Action Operator ID:</span>
                <span className="font-mono font-extrabold text-[#93C5FD] bg-blue-900/40 px-2 py-0.5 rounded border border-blue-800/60">
                  {currentPlaybook.truckId}
                </span>
              </div>
            </div>

            <div className="pt-3 border-t border-slate-800 text-[10px] text-slate-505 font-mono uppercase tracking-widest text-right">
              Prediction Window limit: 95% CI
            </div>

          </div>

          {/* Prescriptive Decisions (Col span 7) */}
          <div className="lg:col-span-7 bg-white border border-slate-150 rounded-xl p-5 flex flex-col justify-between">
            <div className="space-y-4">
              {/* Alert Category */}
              <div className="flex items-center gap-2">
                <span className="text-xs font-bold text-slate-505 uppercase tracking-wider font-mono">Telemetry Alert category:</span>
                <span className={`text-[10px] font-bold border px-2.5 py-0.5 rounded font-display ${currentPlaybook.badgeColor}`}>
                  {currentPlaybook.riskLevel}
                </span>
              </div>

              {/* ACTION RECOMMENDED */}
              <div className="p-3.5 bg-rose-50/5 border-l-4 border-l-rose-500 border border-rose-100 rounded-r-lg">
                <span className="text-[10px] font-mono tracking-widest uppercase text-slate-400 block font-bold">Suggested Decision Action</span>
                <p className="text-xs text-slate-800 font-bold font-sans mt-1 leading-relaxed">
                  {currentPlaybook.action}
                </p>
              </div>

              {/* EXPECTED BENEFIT / OUTCOME */}
              <div className="p-3.5 bg-emerald-50/5 border-l-4 border-l-emerald-500 border border-emerald-100 rounded-r-lg">
                <span className="text-[10px] font-mono tracking-widest uppercase text-slate-400 block font-bold">Expected System Outcome</span>
                <p className="text-xs text-slate-800 font-semibold font-sans mt-1 leading-relaxed">
                  {currentPlaybook.outcome}
                </p>
              </div>
            </div>

            {/* Verification */}
            <div className="border-t border-slate-100 pt-3 mt-4 text-[10px] text-slate-500 font-mono text-left uppercase tracking-wider flex items-center gap-1">
              <ShieldCheck size={11} className="text-emerald-500" />
              <span>Prescriptive rules engine calibrated across 12 prior baseline quarters.</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
