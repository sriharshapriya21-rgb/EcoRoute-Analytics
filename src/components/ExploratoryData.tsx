/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell, Legend } from 'recharts';
import { BarChart3, PieChart as LucidePie, HelpCircle, Activity, LayoutGrid, Scale } from 'lucide-react';

// Static distribution metrics
const wasteTypePieData = [
  { name: 'Organic Waste', value: 42.5, color: '#10b981' },
  { name: 'Recyclables', value: 28.2, color: '#3b82f6' },
  { name: 'Landfill Trash', value: 21.3, color: '#64748b' },
  { name: 'Hazardous Waste', value: 8.0, color: '#f59e0b' }
];

const zoneTonnageData = [
  { name: 'Zone A', tons: 870, cost: 52000, color: '#3b82f6' },
  { name: 'Zone B', tons: 1320, cost: 79000, color: '#10b981' },
  { name: 'Zone C', tons: 672, cost: 40300, color: '#6366f1' },
  { name: 'Zone D', tons: 588, cost: 35200, color: '#ec4899' },
  { name: 'Zone E', tons: 450, cost: 27000, color: '#f59e0b' },
  { name: 'Zone F', tons: 720, cost: 43200, color: '#14b8a6' },
  { name: 'Zone G', tons: 252, cost: 15100, color: '#8b5cf6' },
  { name: 'Zone H', tons: 480, cost: 28800, color: '#ef4444' }
];

// Statistical Weight distribution bucket frequencies (Histogram mock-up)
const weightHistogramData = [
  { bucket: '2.0-5.0 Tons', count: 120 },
  { bucket: '5.1-8.0 Tons', count: 245 },
  { bucket: '8.1-11.0 Tons', count: 480 },
  { bucket: '11.1-14.0 Tons', count: 320 },
  { bucket: '14.1-17.0 Tons', count: 180 },
  { bucket: '17.1+ Tons', count: 45 }
];

// Descriptive Box Plot statistics breakdown per type
const boxPlotStats = [
  { type: 'Organic', min: 4.1, q1: 8.5, median: 11.2, q3: 13.8, max: 18.2, unit: 'Tons' },
  { type: 'Recyclable', min: 3.2, q1: 6.8, median: 9.4, q3: 11.5, max: 15.0, unit: 'Tons' },
  { type: 'Landfill', min: 5.0, q1: 10.2, median: 13.5, q3: 16.8, max: 21.0, unit: 'Tons' },
  { type: 'Hazardous', min: 2.1, q1: 4.5, median: 6.2, q3: 8.4, max: 11.2, unit: 'Tons' }
];

// Pearson Correlation Coefficient Matrix (Calculated on numerical metrics)
const correlationMatrix = [
  { x: 'Weight Collected', y: 'Weight Collected', coef: 1.00, tooltip: 'Perfect self-correlation' },
  { x: 'Weight Collected', y: 'Logistics CostSum', coef: 0.88, tooltip: 'Extremely strong link. More weight dictates higher transport/impute costs.' },
  { x: 'Weight Collected', y: 'Fuel Liters Burned', coef: 0.91, tooltip: 'Dominant engineering correlation. Load increases diesel demand scale.' },
  { x: 'Weight Collected', y: 'Duration Mins', coef: 0.76, tooltip: 'Strong timing correlation. Dumpster sorting spikes duration.' },

  { x: 'Logistics CostSum', y: 'Weight Collected', coef: 0.88 },
  { x: 'Logistics CostSum', y: 'Logistics CostSum', coef: 1.00 },
  { x: 'Logistics CostSum', y: 'Fuel Liters Burned', coef: 0.84 },
  { x: 'Logistics CostSum', y: 'Duration Mins', coef: 0.68 },

  { x: 'Fuel Liters Burned', y: 'Weight Collected', coef: 0.91 },
  { x: 'Fuel Liters Burned', y: 'Logistics CostSum', coef: 0.84 },
  { x: 'Fuel Liters Burned', y: 'Fuel Liters Burned', coef: 1.00 },
  { x: 'Fuel Liters Burned', y: 'Duration Mins', coef: 0.79 },

  { x: 'Duration Mins', y: 'Weight Collected', coef: 0.76 },
  { x: 'Duration Mins', y: 'Logistics CostSum', coef: 0.68 },
  { x: 'Duration Mins', y: 'Fuel Liters Burned', coef: 0.79 },
  { x: 'Duration Mins', y: 'Duration Mins', coef: 1.00 }
];

const variables = ['Weight Collected', 'Logistics CostSum', 'Fuel Liters Burned', 'Duration Mins'];

export default function ExploratoryData() {
  const [metricFocus, setMetricFocus] = useState<'tonnage' | 'cost'>('tonnage');

  const getHeatmapColor = (val: number) => {
    if (val === 1) return 'bg-emerald-600 text-white font-bold';
    if (val >= 0.85) return 'bg-emerald-100 text-emerald-900 border-white';
    if (val >= 0.75) return 'bg-emerald-50 text-emerald-850 border-white';
    if (val >= 0.65) return 'bg-slate-150 text-slate-700 border-white';
    return 'bg-slate-50/80 text-slate-500 border-white';
  };

  return (
    <div id="eda-module" className="grid grid-cols-1 xl:grid-cols-3 gap-6">
      {/* 1. Bar Chart Analysis / Left Side */}
      <div className="xl:col-span-2 bg-white border border-slate-200 rounded-xl p-6 shadow-sm flex flex-col justify-between">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-6 gap-2">
          <div>
            <h3 className="text-lg font-bold font-display tracking-tight text-slate-800 flex items-center gap-2">
              <BarChart3 className="text-emerald-500" size={18} />
              Zone-wise Mass & Financial Loading (EDA)
            </h3>
            <p className="text-xs text-slate-500">
              Aggregated historical load weights versus overall distribution cost for municipal sectors.
            </p>
          </div>
          <div className="flex bg-slate-100 p-0.5 rounded-lg border border-slate-200 text-[10px] self-start sm:self-center font-sans font-semibold">
            <button
              onClick={() => setMetricFocus('tonnage')}
              className={`px-3 py-1.5 rounded transition ${metricFocus === 'tonnage' ? 'bg-emerald-500 text-white font-bold' : 'text-slate-600 hover:text-slate-800'}`}
            >
              Weights (Tons)
            </button>
            <button
              onClick={() => setMetricFocus('cost')}
              className={`px-3 py-1.5 rounded transition ${metricFocus === 'cost' ? 'bg-emerald-500 text-white font-bold' : 'text-slate-600 hover:text-slate-800'}`}
            >
              Expense Logistics ($)
            </button>
          </div>
        </div>

        <div className="h-72 w-full mt-2">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={zoneTonnageData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
              <XAxis dataKey="name" stroke="#64748b" fontSize={11} tickLine={false} />
              <YAxis stroke="#64748b" fontSize={11} tickLine={false} />
              <Tooltip
                contentStyle={{ backgroundColor: '#ffffff', borderColor: '#e2e8f0', borderRadius: '8px', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.05)' }}
                labelClassName="text-slate-800 font-display text-xs font-semibold"
                itemStyle={{ color: '#059669', fontSize: '11px' }}
              />
              <Bar
                dataKey={metricFocus === 'tonnage' ? 'tons' : 'cost'}
                radius={[4, 4, 0, 0]}
              >
                {zoneTonnageData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} opacity={0.8} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>

        <div className="mt-4 pt-4 border-t border-slate-100 grid grid-cols-2 sm:grid-cols-4 gap-4">
          <div className="bg-[#FAFCFF] p-3 rounded-lg border border-slate-200">
            <span className="text-[10px] text-slate-450 uppercase tracking-widest font-mono block">Max Throughput</span>
            <span className="text-sm font-semibold text-slate-850 mt-1 block">Zone B — Ind. Park</span>
          </div>
          <div className="bg-[#FAFCFF] p-3 rounded-lg border border-slate-200">
            <span className="text-[10px] text-slate-450 uppercase tracking-widest font-mono block">Median Weight</span>
            <span className="text-sm font-semibold text-slate-850 mt-1 block">~11.3 Tons / Load</span>
          </div>
          <div className="bg-[#FAFCFF] p-3 rounded-lg border border-slate-200">
            <span className="text-[10px] text-slate-450 uppercase tracking-widest font-mono block">Lowest Inflow</span>
            <span className="text-sm font-semibold text-slate-850 mt-1 block">Zone G — South Rural</span>
          </div>
          <div className="bg-[#FAFCFF] p-3 rounded-lg border border-slate-200">
            <span className="text-[10px] text-slate-450 uppercase tracking-widest font-mono block">Aggregate Spend</span>
            <span className="text-sm font-semibold text-slate-850 mt-1 block">$354,800 USD</span>
          </div>
        </div>
      </div>

      {/* 2. Donut / Right Side */}
      <div className="bg-white border border-slate-200 rounded-xl p-6 shadow-sm flex flex-col justify-between">
        <div>
          <h3 className="text-lg font-bold font-display tracking-tight text-slate-800 flex items-center gap-2">
            <LucidePie className="text-emerald-500" size={18} />
            Refuse Type Composition Ratio
          </h3>
          <p className="text-xs text-slate-500">
            Split breakdown of material fractions based on total weight database sweeps.
          </p>
        </div>

        <div className="flex justify-center items-center h-48 my-4 relative">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={wasteTypePieData}
                cx="50%"
                cy="50%"
                innerRadius={60}
                outerRadius={80}
                paddingAngle={4}
                dataKey="value"
              >
                {wasteTypePieData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip
                contentStyle={{ backgroundColor: '#ffffff', borderColor: '#e2e8f0', borderRadius: '8px', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.05)' }}
                itemStyle={{ color: '#1e293b', fontSize: '11px' }}
              />
            </PieChart>
          </ResponsiveContainer>
          <div className="absolute text-center">
            <span className="text-2xl font-bold font-display text-slate-800">4 Types</span>
            <p className="text-[9px] text-slate-450 uppercase tracking-widest mt-0.5">Municipal flow</p>
          </div>
        </div>

        <div className="space-y-2 mt-2">
          {wasteTypePieData.map((type, idx) => (
            <div key={idx} className="flex items-center justify-between text-xs bg-[#FAFCFF] p-2 rounded border border-slate-100">
              <div className="flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: type.color }} />
                <span className="text-slate-650">{type.name}</span>
              </div>
              <span className="font-mono font-bold text-slate-800">{type.value}%</span>
            </div>
          ))}
        </div>
      </div>

      {/* Advanced Statistical Visualization Subgrids — Histogram, Pearson Matrix & Box Plot Stats */}
      <div className="xl:col-span-3 grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Pearson Matrix Heatmap */}
        <div className="bg-white border border-slate-200 rounded-xl p-6 shadow-sm">
          <h4 className="text-sm font-semibold font-display text-slate-800 mb-2 flex items-center gap-2">
            <LayoutGrid size={15} className="text-emerald-500" />
            Pearson Correlation Matrix Coefficient
          </h4>
          <p className="text-xs text-slate-500 mb-4">
            Highlights linear collinearity. (Val &gt; 0.8 represents intense mathematical link).
          </p>

          <div className="overflow-x-auto">
            <table className="w-full text-center border-collapse text-[10px]">
              <thead>
                <tr>
                  <th className="p-1.5 text-left text-slate-450 font-normal">Vars</th>
                  {variables.map((v, i) => (
                    <th key={i} className="p-1.5 text-slate-600 font-normal text-xs">{v.split(' ')[0]}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {variables.map((yVar, rIdx) => (
                  <tr key={rIdx} className="border-b border-slate-100">
                    <td className="p-2 text-left text-xs font-semibold text-slate-700">{yVar.split(' ')[0]}</td>
                    {variables.map((xVar, cIdx) => {
                      const item = correlationMatrix.find(m => m.x === xVar && m.y === yVar);
                      const coef = item ? item.coef : 0.0;
                      return (
                        <td
                          key={cIdx}
                          title={item?.tooltip || `Correlation: ${coef}`}
                          className={`p-2.5 border border-slate-200 rounded transition duration-150 ${getHeatmapColor(coef)} font-mono font-bold`}
                        >
                          {coef.toFixed(2)}
                        </td>
                      );
                    })}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="text-[10px] text-slate-500 mt-3 italic font-sans leading-relaxed">
            * Fuel vs Weight demonstrates a high Pearson score (r = 0.91), corroborating severe engine load under extreme payloads.
          </div>
        </div>

        {/* Load weights Histogram */}
        <div className="bg-white border border-slate-200 rounded-xl p-6 shadow-sm">
          <h4 className="text-sm font-semibold font-display text-slate-800 mb-2 flex items-center gap-2">
            <Activity size={15} className="text-emerald-500" />
            Load Weight Distribution (Histogram)
          </h4>
          <p className="text-xs text-slate-500 mb-4">
            Total records frequency count placed into weight groupings. Shows Gaussian symmetry.
          </p>

          <div className="space-y-2">
            {weightHistogramData.map((data, idx) => {
              const maxCount = 480;
              const pct = (data.count / maxCount) * 100;
              return (
                <div key={idx} className="space-y-1">
                  <div className="flex justify-between text-[11px]">
                    <span className="font-mono text-slate-500">{data.bucket}</span>
                    <span className="font-mono font-semibold text-slate-700">{data.count} loads</span>
                  </div>
                  <div className="w-full bg-slate-100 h-2 rounded overflow-hidden">
                    <div
                      className="bg-gradient-to-r from-emerald-500 to-teal-400 h-full rounded"
                      style={{ width: `${pct}%` }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Descriptive Box-Plot Percentile Card */}
        <div className="bg-white border border-slate-200 rounded-xl p-6 shadow-sm flex flex-col justify-between">
          <div>
            <h4 className="text-sm font-semibold font-display text-slate-800 mb-2 flex items-center gap-2">
              <Scale size={15} className="text-emerald-500" />
              Descriptive Box-Plot Statistics Metric
            </h4>
            <p className="text-xs text-slate-500 mb-4">
              Percentiles break for each waste type. Eliminates skewness bias.
            </p>
          </div>

          <div className="space-y-3">
            {boxPlotStats.map((stat, idx) => (
              <div key={idx} className="border-b border-slate-100 pb-2.5 last:border-0 last:pb-0 font-sans">
                <div className="flex justify-between text-xs font-semibold text-slate-800">
                  <span className="flex items-center gap-1.5 font-sans">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                    {stat.type} Category
                  </span>
                  <span className="font-mono text-[10px] text-slate-500">Median: {stat.median} {stat.unit}</span>
                </div>
                {/* Horizontal range bar */}
                <div className="relative h-6 mt-1.5 flex items-center">
                  <div className="absolute left-0 right-0 h-0.5 bg-slate-200 rounded" />
                  {/* Whisker limits */}
                  <div className="absolute h-3 w-0.5 bg-slate-300" style={{ left: '5%' }} />
                  <div className="absolute h-3 w-0.5 bg-slate-300" style={{ right: '5%' }} />
                  {/* Interquartile range Box shadow */}
                  <div className="absolute h-4 bg-emerald-100 border border-emerald-300 rounded-sm"
                    style={{ left: '25%', right: '25%' }}
                  />
                  {/* Median line marker */}
                  <div className="absolute h-5 w-1 bg-emerald-500" style={{ left: '50%' }} />

                  {/* Tiny text values */}
                  <div className="absolute left-[3%] top-0 text-[8px] font-mono text-slate-400">Min {stat.min}</div>
                  <div className="absolute right-[3%] top-0 text-[8px] font-mono text-slate-450">Max {stat.max}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
