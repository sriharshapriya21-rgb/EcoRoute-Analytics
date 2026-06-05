/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { 
  Trash2, 
  AlertTriangle, 
  Droplet, 
  DollarSign, 
  Leaf, 
  Truck, 
  CheckCircle, 
  Sparkles,
  TrendingUp,
  TrendingDown,
  ArrowRight
} from 'lucide-react';
import { KPIMetrics } from '../types';

interface Props {
  metrics: KPIMetrics | null;
  loading: boolean;
}

export default function KPIDashboard({ metrics, loading }: Props) {
  if (loading || !metrics) {
    return (
      <div id="kpi-loading" className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 animate-pulse">
        {[...Array(8)].map((_, i) => (
          <div key={i} className="bg-slate-100 dark:bg-slate-900/50 border border-slate-200 dark:border-slate-800/80 h-32 rounded-2xl"></div>
        ))}
      </div>
    );
  }

  const kpiList = [
    {
      id: 'kpi-waste',
      title: 'Total Refuse Collected',
      value: `${metrics.totalWasteCollected.toLocaleString()} Tons`,
      trend: '+12.4%',
      trendDirection: 'up' as const,
      trendText: 'vs last month',
      color: 'emerald',
      icon: Trash2,
      subtext: 'High-density weight total'
    },
    {
      id: 'kpi-efficiency',
      title: 'Collection On-Time Rate',
      value: `${metrics.collectionEfficiency}%`,
      trend: 'Goal 95%',
      trendDirection: 'neutral' as const,
      trendText: 'SLA target index',
      color: 'blue',
      icon: CheckCircle,
      subtext: 'Operational arrival rating'
    },
    {
      id: 'kpi-overflow',
      title: 'Container Overflows',
      value: `${metrics.overflowIncidents} Events`,
      trend: '-8.0%',
      trendDirection: 'down' as const,
      trendText: 'spill cases avoided',
      color: 'rose',
      icon: AlertTriangle,
      subtext: 'Predictive sensor triage'
    },
    {
      id: 'kpi-fleet',
      title: 'Fleet Capacity Ratio',
      value: `${metrics.truckUtilization}%`,
      trend: 'Optimal 85%',
      trendDirection: 'neutral' as const,
      trendText: 'Active route loading',
      color: 'amber',
      icon: Truck,
      subtext: 'Balanced container sweeps'
    },
    {
      id: 'kpi-fuel',
      title: 'Fleet Fuel Consumed',
      value: `${metrics.totalFuelConsumption.toLocaleString()} L`,
      trend: '-4.2%',
      trendDirection: 'down' as const,
      trendText: 'carbon routing bypass',
      color: 'indigo',
      icon: Droplet,
      subtext: 'Normalized fuel burn'
    },
    {
      id: 'kpi-cost',
      title: 'Gross Logistics Cost',
      value: `$${metrics.totalOperationalCost.toLocaleString()}`,
      trend: '-11.3%',
      trendDirection: 'down' as const,
      trendText: 'budget run-rate',
      color: 'slate',
      icon: DollarSign,
      subtext: 'Quarterly fleet net spend'
    },
    {
      id: 'kpi-savings',
      title: 'System Cost Savings',
      value: `$${metrics.costSavingsUSD.toLocaleString()}`,
      trend: '12.5% ROI',
      trendDirection: 'up' as const,
      trendText: 'VRP routing returns',
      color: 'violet',
      icon: Sparkles,
      subtext: 'Quantified dynamic savings'
    },
    {
      id: 'kpi-carbon',
      title: 'Carbon Abated Total',
      value: `${metrics.carbonReductionTons} Tons CO₂`,
      trend: 'Target Met',
      trendDirection: 'up' as const,
      trendText: 'Offset credits earned',
      color: 'teal',
      icon: Leaf,
      subtext: 'Smart green rating tier'
    }
  ];

  const getColorTheme = (color: string) => {
    switch (color) {
      case 'emerald':
        return {
          bg: 'bg-emerald-50 dark:bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border-emerald-100 dark:border-emerald-500/20',
          indicator: 'text-emerald-600 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-950/40'
        };
      case 'blue':
        return {
          bg: 'bg-blue-50 dark:bg-blue-500/10 text-blue-600 dark:text-blue-400 border-blue-100 dark:border-blue-500/20',
          indicator: 'text-blue-600 dark:text-blue-400 bg-blue-50 dark:bg-blue-950/40'
        };
      case 'rose':
        return {
          bg: 'bg-rose-50 dark:bg-rose-500/10 text-rose-600 dark:text-rose-400 border-rose-100 dark:border-rose-500/20',
          indicator: 'text-rose-600 dark:text-rose-400 bg-rose-50 dark:bg-rose-950/40'
        };
      case 'amber':
        return {
          bg: 'bg-amber-50 dark:bg-amber-500/10 text-amber-600 dark:text-amber-400 border-amber-100 dark:border-amber-500/20',
          indicator: 'text-amber-600 dark:text-amber-400 bg-amber-50 dark:bg-amber-950/40'
        };
      case 'indigo':
        return {
          bg: 'bg-indigo-50 dark:bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 border-indigo-100 dark:border-indigo-500/20',
          indicator: 'text-indigo-600 dark:text-indigo-400 bg-indigo-50 dark:bg-indigo-950/40'
        };
      case 'violet':
        return {
          bg: 'bg-violet-50 dark:bg-violet-500/10 text-violet-600 dark:text-violet-400 border-violet-100 dark:border-violet-500/20',
          indicator: 'text-violet-600 dark:text-violet-400 bg-violet-50 dark:bg-violet-950/40'
        };
      case 'teal':
        return {
          bg: 'bg-teal-50 dark:bg-teal-500/10 text-teal-600 dark:text-teal-400 border-teal-100 dark:border-teal-500/20',
          indicator: 'text-teal-600 dark:text-teal-400 bg-teal-50 dark:bg-teal-950/40'
        };
      default:
        return {
          bg: 'bg-slate-50 dark:bg-slate-500/10 text-slate-600 dark:text-slate-400 border-slate-100 dark:border-slate-500/20',
          indicator: 'text-slate-600 dark:text-slate-400 bg-slate-50 dark:bg-slate-950/40'
        };
    }
  };

  return (
    <div id="kpi-panel" className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
      {kpiList.map((card) => {
        const Icon = card.icon;
        const theme = getColorTheme(card.color);
        return (
          <div
            id={card.id}
            key={card.id}
            className="glass-panel group relative rounded-2xl p-5 shadow-xs transition-all duration-300 hover:-translate-y-1 hover:shadow-md cursor-pointer flex flex-col justify-between overflow-hidden"
          >
            {/* Hover visual accent glow */}
            <div className="absolute inset-0 bg-gradient-to-br from-transparent via-transparent to-slate-500/3 group-hover:to-slate-500/5 dark:group-hover:to-slate-100/5 pointer-events-none transition-all" />

            <div className="flex items-start justify-between">
              <div>
                <p className="text-[11px] uppercase tracking-wider text-slate-450 dark:text-slate-400 font-bold font-sans">
                  {card.title}
                </p>
                <h3 className="text-2xl font-black font-display tracking-tight text-slate-900 dark:text-white mt-1.5 leading-none">
                  {card.value}
                </h3>
              </div>
              <div className={`p-2.5 rounded-xl border transition-transform duration-300 group-hover:scale-105 ${theme.bg}`}>
                <Icon size={18} className="stroke-[2]" />
              </div>
            </div>

            <div className="mt-4 pt-3.5 border-t border-slate-100 dark:border-slate-800/80 flex items-center justify-between">
              <span className={`text-[11px] font-bold px-2 py-0.5 rounded-md flex items-center gap-1 ${theme.indicator}`}>
                {card.trendDirection === 'up' && (
                  <TrendingUp size={12} className="stroke-[2.5]" />
                )}
                {card.trendDirection === 'down' && (
                  <TrendingDown size={12} className="stroke-[2.5]" />
                )}
                {card.trendDirection === 'neutral' && (
                  <ArrowRight size={12} className="stroke-[2.5]" />
                )}
                <span>{card.trend}</span>
              </span>
              <span className="text-[10px] text-slate-450 dark:text-slate-400 truncate max-w-[120px] font-medium">
                {card.trendText}
              </span>
            </div>
          </div>
        );
      })}
    </div>
  );
}
