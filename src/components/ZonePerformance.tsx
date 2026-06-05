/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useMemo } from 'react';
import { 
  MapPin, 
  AlertCircle, 
  TrendingUp, 
  TrendingDown, 
  Clock, 
  ShieldCheck, 
  Sparkles, 
  Search,
  ChevronDown,
  ChevronUp,
  ChevronLeft,
  ChevronRight,
  Filter,
  RefreshCw
} from 'lucide-react';
import { Recommendation, Zone } from '../types';

interface Props {
  zones: Zone[] | null;
  recommendations: Recommendation[] | null;
  loading: boolean;
}

type SortField = 'id' | 'name' | 'population' | 'avg_daily_tons' | 'risk_level';
type SortOrder = 'asc' | 'desc';

export default function ZonePerformance({ zones, recommendations, loading }: Props) {
  const [activeCategory, setActiveCategory] = useState<'All' | 'Operational' | 'Resource' | 'Sustainability'>('All');
  
  // Table Controls
  const [searchQuery, setSearchQuery] = useState('');
  const [threatFilter, setThreatFilter] = useState<'All' | 'High' | 'Medium' | 'Low'>('All');
  const [sortField, setSortField] = useState<SortField>('id');
  const [sortOrder, setSortOrder] = useState<SortOrder>('asc');
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 5;

  // Modern Table Filtering & Sorting
  const processedZones = useMemo(() => {
    if (!zones) return [];
    let filtered = [...zones];

    // Real-time Text Search Regex Matcher
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      filtered = filtered.filter(
        z => z.id.toLowerCase().includes(q) || z.name.toLowerCase().includes(q) || z.type.toLowerCase().includes(q)
      );
    }

    // Threat Selection Dropdown
    if (threatFilter !== 'All') {
      filtered = filtered.filter(z => z.risk_level === threatFilter);
    }

    // Column Sorter Indexer
    filtered.sort((a, b) => {
      let valA = a[sortField];
      let valB = b[sortField];

      if (typeof valA === 'string' && typeof valB === 'string') {
        return sortOrder === 'asc' ? valA.localeCompare(valB) : valB.localeCompare(valA);
      } else {
        // Numbers
        const numA = (valA as number) || 0;
        const numB = (valB as number) || 0;
        return sortOrder === 'asc' ? numA - numB : numB - numA;
      }
    });

    return filtered;
  }, [zones, searchQuery, threatFilter, sortField, sortOrder]);

  // Pagination bounds calculator
  const paginatedZones = useMemo(() => {
    const startIndex = (currentPage - 1) * itemsPerPage;
    return processedZones.slice(startIndex, startIndex + itemsPerPage);
  }, [processedZones, currentPage]);

  // Total pages based on filtered processedZones
  const totalPages = Math.ceil(processedZones.length / itemsPerPage) || 1;

  if (loading || !zones || !recommendations) {
    return (
      <div id="zone-perf-loading" className="grid grid-cols-1 xl:grid-cols-3 gap-6 animate-pulse">
        <div className="bg-slate-100 dark:bg-slate-900/50 border border-slate-200 dark:border-slate-800 h-96 rounded-2xl xl:col-span-2"></div>
         <div className="bg-slate-100 dark:bg-slate-900/50 border border-slate-200 dark:border-slate-800 h-96 rounded-2xl"></div>
      </div>
    );
  }

  // Recommendation segment filter
  const filteredRecs = recommendations.filter(
    (rec) => activeCategory === 'All' || rec.category === activeCategory
  );

  const getPriorityStyle = (priority: string) => {
    switch (priority) {
      case 'Critical':
        return 'border-rose-200/60 dark:border-rose-500/20 text-rose-800 dark:text-rose-450 bg-rose-50/50 dark:bg-rose-950/10 shadow-rose-100/10';
      case 'High':
        return 'border-amber-200/60 dark:border-amber-500/20 text-amber-800 dark:text-amber-450 bg-amber-50/40 dark:bg-amber-950/10 shadow-amber-100/10';
      case 'Medium':
        return 'border-indigo-200/60 dark:border-indigo-500/20 text-indigo-800 dark:text-indigo-440 bg-indigo-50/40 dark:bg-indigo-950/10';
      default:
        return 'border-slate-200/60 dark:border-slate-800 text-slate-800 dark:text-slate-350 bg-slate-50/40 dark:bg-slate-900/40';
    }
  };

  const getCategoryTheme = (cat: string) => {
    switch (cat) {
      case 'Operational':
        return 'bg-blue-50 dark:bg-blue-950/30 text-blue-700 dark:text-blue-400 border-blue-150 dark:border-blue-500/15';
      case 'Resource':
        return 'bg-purple-50 dark:bg-purple-950/30 text-purple-700 dark:text-purple-400 border-purple-150 dark:border-purple-500/15';
      default:
        return 'bg-teal-50 dark:bg-teal-950/30 text-teal-700 dark:text-teal-400 border-teal-150 dark:border-teal-500/15';
    }
  };

  const toggleSort = (field: SortField) => {
    if (sortField === field) {
      setSortOrder(sortOrder === 'asc' ? 'desc' : 'asc');
    } else {
      setSortField(field);
      setSortOrder('asc');
    }
    setCurrentPage(1); // Reset page on sort trigger
  };

  const getThreatBadge = (level: string) => {
    if (level === 'High') return 'text-rose-700 dark:text-rose-400 bg-rose-50 dark:bg-rose-950/20 border-rose-150 dark:border-rose-500/20';
    if (level === 'Medium') return 'text-amber-700 dark:text-amber-400 bg-amber-50 dark:bg-amber-950/20 border-amber-150 dark:border-amber-500/20';
    return 'text-emerald-700 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-950/20 border-emerald-150 dark:border-emerald-500/20';
  };

  const getStatusBadge = (id: string, risk: string) => {
    if (id === 'Z01' || id === 'Z08') return { label: 'Triage Needed', style: 'text-amber-800 dark:text-amber-400 bg-amber-50 dark:bg-amber-950/30 border-amber-200 dark:border-amber-550/30' };
    if (id === 'Z02' || id === 'Z04') return { label: 'Heavy Flow', style: 'text-cyan-805 dark:text-cyan-400 bg-cyan-50 dark:bg-cyan-950/30 border-cyan-150 dark:border-cyan-550/30' };
    if (risk === 'High') return { label: 'At Risk', style: 'text-rose-750 dark:text-rose-405 bg-rose-50 dark:bg-rose-950/30 border-rose-200 dark:border-rose-550/30' };
    return { label: 'Sufficient', style: 'text-emerald-700 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-950/30 border-emerald-150 dark:border-emerald-550/30' };
  };

  return (
    <div id="zone-analytics" className="grid grid-cols-1 xl:grid-cols-3 gap-6 font-sans">
      
      {/* 1. Zone Rankings Table / Left Side */}
      <div className="xl:col-span-2 glass-panel rounded-2xl p-6 shadow-xs flex flex-col justify-between">
        <div>
          {/* Header row split */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-6">
            <div>
              <h3 className="text-md font-bold font-display tracking-tight text-slate-800 dark:text-white flex items-center gap-2">
                <MapPin className="text-emerald-500" size={18} />
                Zone Performance & Threat Scorecard
              </h3>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                Evaluates collection dispatch latency, risk alarms, and municipal population margins.
              </p>
            </div>
            
            <div className="flex items-center gap-1.5 self-start sm:self-center">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
              <span className="text-[10px] text-emerald-700 dark:text-emerald-440 font-mono font-black uppercase tracking-wider bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-150 dark:border-emerald-500/25 px-2.5 py-1 rounded">
                Real-Time Stream
              </span>
            </div>
          </div>

          {/* Interactive Filters Grid Toolbelt */}
          <div className="grid grid-cols-1 sm:grid-cols-12 gap-3 mb-4">
            {/* Search inputs */}
            <div className="sm:col-span-7 relative">
              <Search className="absolute left-3.5 top-2.5 text-slate-400 dark:text-slate-500" size={14} />
              <input
                type="text"
                value={searchQuery}
                onChange={e => { setSearchQuery(e.target.value); setCurrentPage(1); }}
                placeholder="Search sectors, ID, or zoning types..."
                className="w-full pl-9 pr-4 py-2 bg-slate-50 dark:bg-slate-900/60 border border-slate-205 dark:border-slate-800/80 text-xs text-slate-800 dark:text-white rounded-xl placeholder-slate-450 focus:outline-none focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500/30 transition-all font-medium"
              />
            </div>

            {/* Selection Dropdowns */}
            <div className="sm:col-span-5 relative flex items-center bg-slate-50 dark:bg-slate-900/60 border border-slate-205 dark:border-slate-800/80 rounded-xl px-2.5">
              <Filter size={12} className="text-slate-400 dark:text-slate-500 mr-2 flex-shrink-0" />
              <select
                value={threatFilter}
                onChange={e => { setThreatFilter(e.target.value as any); setCurrentPage(1); }}
                className="w-full text-xs text-slate-700 dark:text-slate-300 bg-transparent py-2 border-none focus:outline-none focus:ring-0 cursor-pointer font-semibold"
              >
                <option value="All" className="bg-white dark:bg-slate-950 text-slate-800 dark:text-white">Threat Level: All</option>
                <option value="High" className="bg-white dark:bg-slate-950 text-slate-800 dark:text-white">High Threat</option>
                <option value="Medium" className="bg-white dark:bg-slate-950 text-slate-800 dark:text-white">Medium Threat</option>
                <option value="Low" className="bg-white dark:bg-slate-950 text-slate-800 dark:text-white">Low Threat</option>
              </select>
            </div>
          </div>

          {/* Table proper */}
          <div className="overflow-x-auto rounded-xl border border-slate-200 dark:border-slate-800">
            <table className="w-full text-left border-collapse text-xs">
              <thead>
                <tr className="bg-slate-50/80 dark:bg-slate-900/40 text-slate-550 dark:text-slate-400 font-display font-bold border-b border-slate-200 dark:border-slate-800 select-none">
                  <th onClick={() => toggleSort('id')} className="p-3.5 cursor-pointer hover:bg-slate-100 dark:hover:bg-slate-900/80 transition-colors">
                    <div className="flex items-center gap-1 font-semibold uppercase tracking-wider text-[10px]">
                      Sector ID
                      {sortField === 'id' && (sortOrder === 'asc' ? <ChevronUp size={11} /> : <ChevronDown size={11} />)}
                    </div>
                  </th>
                  <th onClick={() => toggleSort('name')} className="p-3.5 cursor-pointer hover:bg-slate-100 dark:hover:bg-slate-900/80 transition-colors">
                    <div className="flex items-center gap-1 font-semibold uppercase tracking-wider text-[10px]">
                      Sector Name
                      {sortField === 'name' && (sortOrder === 'asc' ? <ChevronUp size={11} /> : <ChevronDown size={11} />)}
                    </div>
                  </th>
                  <th onClick={() => toggleSort('population')} className="p-3.5 text-right cursor-pointer hover:bg-slate-100 dark:hover:bg-slate-900/80 transition-colors">
                    <div className="flex items-center justify-end gap-1 font-semibold uppercase tracking-wider text-[10px]">
                      Population
                      {sortField === 'population' && (sortOrder === 'asc' ? <ChevronUp size={11} /> : <ChevronDown size={11} />)}
                    </div>
                  </th>
                  <th onClick={() => toggleSort('avg_daily_tons')} className="p-3.5 text-right cursor-pointer hover:bg-slate-100 dark:hover:bg-slate-900/80 transition-colors">
                    <div className="flex items-center justify-end gap-1 font-semibold uppercase tracking-wider text-[10px]">
                      Avg Daily Tons
                      {sortField === 'avg_daily_tons' && (sortOrder === 'asc' ? <ChevronUp size={11} /> : <ChevronDown size={11} />)}
                    </div>
                  </th>
                  <th onClick={() => toggleSort('risk_level')} className="p-3.5 text-center cursor-pointer hover:bg-slate-100 dark:hover:bg-slate-900/80 transition-colors">
                    <div className="flex items-center justify-center gap-1 font-semibold uppercase tracking-wider text-[10px]">
                      Threat Level
                      {sortField === 'risk_level' && (sortOrder === 'asc' ? <ChevronUp size={11} /> : <ChevronDown size={11} />)}
                    </div>
                  </th>
                  <th className="p-3.5 text-center font-semibold uppercase tracking-wider text-[10px]">Status Index</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-slate-800 text-slate-700 dark:text-slate-300">
                {paginatedZones.length === 0 ? (
                  <tr>
                    <td colSpan={6} className="p-8 text-center text-slate-450 dark:text-slate-500 font-medium">
                      No matching sector records found. Try modifying queries.
                    </td>
                  </tr>
                ) : (
                  paginatedZones.map((zone) => {
                    const status = getStatusBadge(zone.id, zone.risk_level);
                    return (
                      <tr key={zone.id} className="hover:bg-slate-50/40 dark:hover:bg-slate-900/20 group transition-colors">
                        <td className="p-3.5 font-mono text-xs font-bold text-slate-500 dark:text-slate-450">
                          {zone.id}
                        </td>
                        <td className="p-3.5 font-semibold text-slate-900 dark:text-white font-sans">
                          {zone.name.includes(' - ') ? zone.name.split(' - ')[1] : zone.name}
                          <span className="block text-[10px] font-mono text-slate-400 font-normal mt-0.5">{zone.type}</span>
                        </td>
                        <td className="p-3.5 text-right font-mono text-slate-650 dark:text-slate-400 font-semibold">
                          {zone.population.toLocaleString()}
                        </td>
                        <td className="p-3.5 text-right font-mono text-slate-900 dark:text-white font-bold">
                          {zone.avg_daily_tons} <span className="text-[10px] text-slate-400 font-normal">tons</span>
                        </td>
                        <td className="p-3.5 text-center">
                          <span className={`px-2.5 py-0.5 rounded-full text-[9px] font-extrabold border ${getThreatBadge(zone.risk_level)}`}>
                            {zone.risk_level}
                          </span>
                        </td>
                        <td className="p-3.5 text-center">
                          <span className={`px-2.5 py-0.5 rounded-full text-[9px] font-black border tracking-wide uppercase ${status.style}`}>
                            {status.label}
                          </span>
                        </td>
                      </tr>
                    );
                  })
                )}
              </tbody>
            </table>
          </div>
        </div>

        {/* Dynamic Pagination Hub */}
        {processedZones.length > itemsPerPage && (
          <div className="flex items-center justify-between border-t border-slate-100 dark:border-slate-800 pt-4 mt-6">
            <span className="text-[10px] font-mono text-slate-450 dark:text-slate-500 uppercase tracking-widest font-black">
              Showing {(currentPage - 1) * itemsPerPage + 1} - {Math.min(currentPage * itemsPerPage, processedZones.length)} of {processedZones.length} Sectors
            </span>

            <div className="flex gap-2 text-xs">
              <button
                onClick={() => setCurrentPage(prev => Math.max(prev - 1, 1))}
                disabled={currentPage === 1}
                className="p-1.5 rounded-lg border border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-400 hover:bg-slate-55 dark:hover:bg-slate-900 bg-white dark:bg-slate-950 disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer transition"
              >
                <ChevronLeft size={14} />
              </button>
              
              <div className="flex items-center gap-1 font-mono text-xs text-slate-700 dark:text-slate-300">
                <span className="font-extrabold text-emerald-600 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-950/30 px-2 py-0.5 rounded border border-emerald-150 dark:border-emerald-500/20">{currentPage}</span>
                <span className="opacity-40">/</span>
                <span>{totalPages}</span>
              </div>

              <button
                onClick={() => setCurrentPage(prev => Math.min(prev + 1, totalPages))}
                disabled={currentPage === totalPages}
                className="p-1.5 rounded-lg border border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-400 hover:bg-slate-55 dark:hover:bg-slate-900 bg-white dark:bg-slate-950 disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer transition"
              >
                <ChevronRight size={14} />
              </button>
            </div>
          </div>
        )}
      </div>

      {/* 2. Tactical Recommendations List / Right Side */}
      <div className="glass-panel rounded-2xl p-6 shadow-xs flex flex-col justify-between">
        <div className="w-full">
          <div className="flex justify-between items-start mb-4">
            <div>
              <h3 className="text-md font-bold font-display tracking-tight text-slate-800 dark:text-white flex items-center gap-2">
                <Sparkles className="text-emerald-500" size={17} />
                Prescriptive Intelligence Engines
              </h3>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                Data-driven logistics rules generated based on current threshold overflows.
              </p>
            </div>
          </div>

          {/* Filtering buttons */}
          <div className="flex gap-1 overflow-x-auto pb-4 border-b border-slate-100 dark:border-slate-800/80 mb-4 text-[10px]">
            {(['All', 'Operational', 'Resource', 'Sustainability'] as const).map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-2.5 py-1.5 rounded-lg transition-all font-bold cursor-pointer uppercase tracking-wider font-mono ${
                  activeCategory === cat
                    ? 'bg-emerald-500 text-white shadow-xs font-black'
                    : 'bg-slate-100 dark:bg-slate-900/60 text-slate-500 dark:text-slate-400 hover:bg-slate-200 dark:hover:bg-slate-800 hover:text-slate-800 dark:hover:text-amber-200 border border-slate-200/50 dark:border-slate-800/40'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Recommendation Cards */}
          <div className="space-y-4 max-h-[380px] overflow-y-auto pr-1">
            {filteredRecs.length === 0 ? (
              <div className="text-center py-12 text-slate-400 dark:text-slate-500 text-xs">
                No active recommendations triggered in this filter segment.
              </div>
            ) : (
              filteredRecs.map((rec) => (
                <div
                  key={rec.id}
                  className={`p-4 rounded-xl border flex flex-col justify-between hover:translate-x-0.5 transition-all bg-white dark:bg-slate-900/35 shadow-xs ${getPriorityStyle(
                    rec.priority
                  )}`}
                >
                  <div className="flex justify-between items-center mb-2.5">
                    <span className="font-mono text-[9px] uppercase font-black tracking-widest text-[#64748B] dark:text-slate-400">
                      {rec.zoneName.replace('Zone ', '')}
                    </span>
                    <span className={`px-2 py-0.5 rounded-md font-mono text-[9px] font-black border uppercase tracking-wider ${getCategoryTheme(rec.category)}`}>
                      {rec.category}
                    </span>
                  </div>

                  <p className="text-xs text-slate-900 dark:text-slate-100 font-bold leading-relaxed">
                    {rec.recommendation}
                  </p>

                  <div className="mt-3 text-[11px] leading-relaxed text-slate-600 dark:text-slate-350 font-sans border-t border-slate-100 dark:border-slate-800/60 pt-2.5 bg-slate-50/50 dark:bg-slate-950/40 rounded-lg p-2">
                    <strong>Observation:</strong> {rec.observation}
                  </div>

                  <div className="mt-3 flex justify-between items-center text-[10px] font-mono select-none">
                    <span className="text-emerald-700 dark:text-emerald-400 font-black tracking-wider uppercase bg-emerald-50 dark:bg-emerald-950/30 px-1.5 py-0.5 rounded">{rec.metricTrigger}</span>
                    <span className="text-slate-450 dark:text-slate-400 uppercase font-bold text-[9px]">Priority: {rec.priority}</span>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>

        <div className="mt-4 pt-4 border-t border-slate-100 dark:border-slate-800/60 flex items-center justify-between text-[11px] text-slate-500 dark:text-slate-400">
          <span className="flex items-center gap-1">
            <Clock size={12} className="text-slate-400" />
            Decision matrix synchronized with telemetry alerts.
          </span>
          <span className="font-mono text-slate-450 dark:text-slate-500 font-bold text-[9.5px]">RULES ENG</span>
        </div>
      </div>
    </div>
  );
}
