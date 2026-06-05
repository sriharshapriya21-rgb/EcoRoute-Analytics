/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, ReferenceLine } from 'recharts';
import { Target, Activity, Share2, Award, Zap, HelpCircle } from 'lucide-react';
import { MLCluster, ForecastPoint } from '../types';

interface Props {
  clustering: { clusters: MLCluster[]; silhouetteScore: number; daviesBouldin: number } | null;
  forecasting: { forecast: ForecastPoint[]; accuracy: { rmse: number; mae: number; mape: number; confidenceScore: number } } | null;
  loading: boolean;
}

export default function ClusteringForecasting({ clustering, forecasting, loading }: Props) {
  const [activeSegment, setActiveSegment] = useState<'forecast' | 'kmeans'>('forecast');

  if (loading || !clustering || !forecasting) {
    return (
      <div id="ml-comp-loading" className="bg-white border border-slate-200 rounded-xl p-6 h-96 animate-pulse"></div>
    );
  }

  // Prep Recharts forecast series: combine historical baseline tail + future projections
  const lastHistoricalDays = [
    { date: '05-29', actual: 91.2 },
    { date: '05-30', actual: 95.5 },
    { date: '05-31', actual: 104.1 },
    { date: '06-01', actual: 118.4 },
    { date: '06-02', actual: 111.0 },
    { date: '06-03', actual: 105.2 },
    { date: '06-04', actual: 98.4 }
  ];

  const chartSeries = [
    ...lastHistoricalDays.map(h => ({
      name: h.date,
      actual: h.actual,
      predicted: h.actual, // match up
      upper: h.actual,
      lower: h.actual
    })),
    ...forecasting.forecast.map((f, idx) => {
      // Form date string
      const parts = f.date.split('-');
      const label = `${parts[1]}-${parts[2]}`;
      return {
        name: label,
        predicted: f.predicted_tons,
        upper: Number((f.predicted_tons + f.error_margin).toFixed(1)),
        lower: Number((f.predicted_tons - f.error_margin).toFixed(1)),
        overflowRisk: f.overflow_risk_pct
      };
    })
  ];

  return (
    <div id="ml-modules" className="bg-white border border-slate-200 rounded-xl p-6 shadow-sm">
      {/* Executive ML Tabs */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between border-b border-slate-100 pb-4 mb-6 gap-4">
        <div>
          <h2 className="text-xl font-bold font-display tracking-tight text-slate-850 flex items-center gap-2">
            <Zap className="text-emerald-500" size={22} />
            Machine Learning Modeling & Forecast
          </h2>
          <p className="text-xs text-slate-550 mt-1">
            Predictive daily municipal waste projections and dynamic K-Means neighborhood cluster segmentation.
          </p>
        </div>
        <div className="flex bg-slate-100 p-0.5 rounded-lg border border-slate-200 text-xs font-semibold self-start sm:self-center font-sans">
          <button
            onClick={() => setActiveSegment('forecast')}
            className={`px-4 py-2 rounded transition font-bold leading-none ${activeSegment === 'forecast' ? 'bg-emerald-500 text-white shadow-sm' : 'text-slate-550 hover:text-slate-800'}`}
          >
            Time-Series Volume Forecasting
          </button>
          <button
            onClick={() => setActiveSegment('kmeans')}
            className={`px-4 py-2 rounded transition font-bold leading-none ${activeSegment === 'kmeans' ? 'bg-emerald-500 text-white shadow-sm' : 'text-slate-550 hover:text-slate-800'}`}
          >
            K-Means Zone Clustering
          </button>
        </div>
      </div>

      {activeSegment === 'forecast' ? (
        <div id="ml-forecast-view" className="grid grid-cols-1 lg:grid-cols-3 gap-6 animate-fadeIn font-sans">
          {/* Chart Frame / Left Side */}
          <div className="lg:col-span-2 space-y-4">
            <div className="flex justify-between items-center bg-[#FAFCFF] p-3 rounded-lg border border-slate-200 shadow-sm">
              <span className="text-xs text-slate-650">Model Deployment: <strong className="text-slate-800 font-mono font-bold">ARIMA / Exponential Seasonality Smoother</strong></span>
              <span className="text-[10px] font-mono text-emerald-700 font-extrabold uppercase">Model Live — Status A1</span>
            </div>

            {/* Recharts Forecast Graph */}
            <div className="h-72 w-full mt-4">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={chartSeries} margin={{ top: 10, right: 10, left: -25, bottom: 0 }}>
                  <defs>
                    <linearGradient id="colorPredicted" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#10b981" stopOpacity={0.2} />
                      <stop offset="95%" stopColor="#10b981" stopOpacity={0} />
                    </linearGradient>
                    <linearGradient id="colorInterval" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#059669" stopOpacity={0.1} />
                      <stop offset="95%" stopColor="#059669" stopOpacity={0.01} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
                  <XAxis dataKey="name" stroke="#64748b" fontSize={11} tickLine={false} />
                  <YAxis stroke="#64748b" fontSize={11} tickLine={false} domain={[50, 160]} />
                  <Tooltip
                    contentStyle={{ backgroundColor: '#ffffff', borderColor: '#e2e8f0', borderRadius: '8px', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.05)' }}
                    labelClassName="text-slate-800 font-display text-xs font-semibold"
                    itemStyle={{ color: '#059669', fontSize: '11px' }}
                  />
                  {/* Historical actual baseline divider */}
                  <ReferenceLine x="06-04" stroke="#94a3b8" strokeDasharray="4 4" label={{ value: "Forecast T+1", fill: '#475569', fontSize: 10, position: 'top' }} />

                  {/* Shaded Area of Error margins (Upper vs Lower confidence interval bounds) */}
                  <Area
                    type="monotone"
                    dataKey="upper"
                    stroke="transparent"
                    fill="url(#colorInterval)"
                    fillOpacity={1}
                  />
                  <Area
                    type="monotone"
                    dataKey="lower"
                    stroke="transparent"
                    fill="url(#colorInterval)"
                    fillOpacity={1}
                  />

                  {/* Core predicted value trend curve */}
                  <Area
                    type="monotone"
                    dataKey="predicted"
                    stroke="#10b981"
                    strokeWidth={2}
                    fill="url(#colorPredicted)"
                    name="Predicted Tons"
                  />
                  {/* Actual baseline (historical) */}
                  <Area
                    type="monotone"
                    dataKey="actual"
                    stroke="#0284c7"
                    strokeWidth={2}
                    strokeDasharray="3 3"
                    fill="transparent"
                    name="Historic Actual (Tons)"
                  />
                </AreaChart>
              </ResponsiveContainer>
            </div>
            <p className="text-[10px] text-slate-500 italic">
              * Shaded field references the 95% Confidence prediction interval boundary, adjusting dynamically for weekly cycles.
            </p>
          </div>

          {/* Forecast Diagnostics HUD / Right Side */}
          <div className="space-y-4">
            <h4 className="text-sm font-semibold font-display text-slate-800 border-b border-slate-100 pb-2 flex items-center gap-2">
              <Target size={16} className="text-emerald-500" />
              Evaluation Statistics HUD
            </h4>

            <div className="grid grid-cols-2 gap-4">
              <div className="bg-[#FAFCFF] border border-slate-205 p-3 rounded-lg shadow-sm">
                <span className="text-[10px] text-slate-450 uppercase tracking-widest font-mono">RMSE Metric</span>
                <h5 className="text-xl font-bold font-mono text-slate-800 mt-1">{forecasting.accuracy.rmse} <span className="text-xs font-sans text-slate-500 font-normal">tons</span></h5>
                <p className="text-[9px] text-slate-550 leading-tight mt-1">Variance deviation indicator</p>
              </div>

              <div className="bg-[#FAFCFF] border border-slate-205 p-3 rounded-lg shadow-sm">
                <span className="text-[10px] text-slate-450 uppercase tracking-widest font-mono">MAE Score</span>
                <h5 className="text-xl font-bold font-mono text-slate-800 mt-1">{forecasting.accuracy.mae} <span className="text-xs font-sans text-slate-500 font-normal">tons</span></h5>
                <p className="text-[9px] text-slate-550 leading-tight mt-1">Mean absolute error break</p>
              </div>

              <div className="bg-[#FAFCFF] border border-slate-205 p-3 rounded-lg shadow-sm">
                <span className="text-[10px] text-slate-450 uppercase tracking-widest font-mono">MAPE Ratio</span>
                <h5 className="text-xl font-bold font-mono text-emerald-700 mt-1">{forecasting.accuracy.mape}%</h5>
                <p className="text-[9px] text-slate-550 leading-tight mt-1">Percentage accuracy offset</p>
              </div>

              <div className="bg-[#FAFCFF] border border-slate-205 p-3 rounded-lg shadow-sm">
                <span className="text-[10px] text-slate-450 uppercase tracking-widest font-mono">Model Confidence</span>
                <h5 className="text-xl font-bold font-mono text-cyan-705 mt-1">{forecasting.accuracy.confidenceScore}%</h5>
                <p className="text-[9px] text-slate-550 leading-tight mt-1">R-Squared variance fit</p>
              </div>
            </div>

            <div className="bg-emerald-50/45 p-4 rounded-xl border border-emerald-100 space-y-2 mt-2 shadow-sm">
              <span className="text-[10px] uppercase font-bold tracking-wider font-mono text-emerald-700 block">Forecast-Based Tactical Alert</span>
              <p className="text-xs text-slate-700 leading-normal font-sans">
                An estimated volume surge of <strong className="text-slate-900">122 Tons ( +18.4% )</strong> is forecasted on the upcoming Monday (Monday Peak seasonality index).
              </p>
              <div className="text-[11px] text-slate-500 italic pt-2 border-t border-emerald-100">
                Action: We recommend releasing reserve vehicles T-102 and T-106 at 6:00 AM.
              </div>
            </div>
          </div>
        </div>
      ) : (
        <div id="ml-kmeans-view" className="grid grid-cols-1 lg:grid-cols-3 gap-6 animate-fadeIn font-sans">
          {/* Clusters List / Left Side */}
          <div className="lg:col-span-2 space-y-4">
            <h4 className="text-sm font-semibold font-display text-slate-800 mb-2">Dynamic K-Means Cluster Segmentation</h4>
            <div className="space-y-4">
              {clustering.clusters.map((cluster) => (
                <div key={cluster.id} className="bg-[#FAFCFF] border border-slate-200 p-4 rounded-xl shadow-sm hover:translate-x-0.5 transition-all">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-2 gap-2">
                    <h5 className="font-bold text-xs text-slate-800 uppercase tracking-wider font-display flex items-center gap-1.5">
                      <span className="w-2.5 h-2.5 rounded-full bg-emerald-500" />
                      {cluster.name}
                    </h5>
                    <div className="text-[11px] font-mono text-slate-600 bg-white px-2 py-0.5 rounded border border-slate-200 shadow-sm">
                      {cluster.zones.length} zones assigned
                    </div>
                  </div>

                  <p className="text-xs text-slate-605 leading-normal mb-3 font-sans">
                    {cluster.description}
                  </p>

                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-[11px] border-t border-slate-100 pt-3">
                    <div>
                      <span className="text-slate-500 uppercase tracking-widest text-[9px] block">Avg Ton Centroid</span>
                      <strong className="text-slate-800 font-mono font-bold">{cluster.avgWeight} Tons</strong>
                    </div>
                    <div>
                      <span className="text-slate-500 uppercase tracking-widest text-[9px] block">Avg Cost Centroid</span>
                      <strong className="text-slate-800 font-mono font-bold">${cluster.avgCost}</strong>
                    </div>
                    <div>
                      <span className="text-slate-500 uppercase tracking-widest text-[9px] block">Overflow Rate</span>
                      <strong className="text-rose-600 font-mono font-bold">{cluster.overflowRate}%</strong>
                    </div>
                    <div>
                      <span className="text-slate-500 uppercase tracking-widest text-[9px] block">Efficiency Score</span>
                      <strong className="text-emerald-700 font-mono font-bold">{cluster.carbonScore}/100</strong>
                    </div>
                  </div>

                  <div className="mt-3 text-xs bg-slate-50/55 p-2 rounded border border-slate-100 flex flex-wrap gap-1 items-center">
                    <span className="text-slate-500 text-[10px] font-mono uppercase tracking-wide">Included: </span>
                    {cluster.zones.map((zone, zidx) => (
                      <span key={zidx} className="px-1.5 py-0.5 bg-white text-slate-650 rounded text-[10px] font-medium border border-slate-200 shadow-xs">
                        {zone.replace('Zone ', '')}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Spatial Math metrics HUD / Right Side */}
          <div className="space-y-4 font-sans">
            <h4 className="text-sm font-semibold font-display text-slate-800 border-b border-slate-105 pb-2 flex items-center gap-2">
              <Share2 size={16} className="text-emerald-500" />
              Cluster Separation Quality Index
            </h4>

            <div className="bg-[#FAFCFF] border border-slate-200 p-4 rounded-xl shadow-sm space-y-4">
              <div className="space-y-1">
                <div className="flex justify-between items-center text-xs">
                  <span className="text-slate-650">Silhouette Coefficient (s)</span>
                  <span className="font-mono text-emerald-705 bg-emerald-50 px-1.5 py-0.5 border border-emerald-100 rounded text-[10px] font-extrabold">
                    {clustering.silhouetteScore}
                  </span>
                </div>
                {/* Horizontal range visualizer */}
                <div className="w-full bg-slate-100 h-1.5 rounded overflow-hidden">
                  <div className="h-full bg-emerald-500 rounded" style={{ width: '74%' }} />
                </div>
                <p className="text-[9px] text-[#64748B] leading-normal font-sans">
                  Measures cluster separation sanity. Scores closer to 1.0 represent beautifully defined zones cluster boundaries.
                </p>
              </div>

              <div className="space-y-1 pt-3 border-t border-slate-100">
                <div className="flex justify-between items-center text-xs">
                  <span className="text-slate-650">Davies-Bouldin Ratio (R)</span>
                  <span className="font-mono text-indigo-705 bg-indigo-50 px-1.5 py-0.5 border border-indigo-100 rounded text-[10px] font-extrabold">
                    {clustering.daviesBouldin}
                  </span>
                </div>
                {/* Horizontal range visualizer */}
                <div className="w-full bg-slate-100 h-1.5 rounded overflow-hidden">
                  <div className="h-full bg-indigo-500 rounded" style={{ width: '58%' }} />
                </div>
                <p className="text-[9px] text-[#64748B] leading-normal font-sans">
                  Evaluates density relative to cluster-centroid-spread. Values closer to 0 represent exceptional compactness margins.
                </p>
              </div>
            </div>

            <div className="bg-indigo-50/45 p-4 rounded-xl border border-indigo-100 space-y-2 mt-2 shadow-sm font-sans">
              <span className="text-[10px] uppercase font-bold tracking-wider font-mono text-indigo-700 block flex items-center gap-1">
                <Award size={12} />
                Analyst ML Assessment
              </span>
              <p className="text-xs text-slate-650 leading-normal font-sans">
                Using three cluster-centroids successfully separates dense heavy commercial operations from long rural routes, helping our scheduling script apply different optimization models safely.
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
