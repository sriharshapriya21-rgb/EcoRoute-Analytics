/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import {
  LayoutDashboard,
  Cpu,
  BarChart3,
  Target,
  MessageSquare,
  Database,
  FileSpreadsheet,
  GitBranch,
  MapPin,
  Sparkles,
  Command,
  TrendingUp,
  Droplet,
  ChevronRight,
  ShieldCheck,
  Send,
  Loader2,
  Sun,
  Moon,
  Menu,
  ChevronLeft
} from 'lucide-react';

import { Zone, DataQualityReport, KPIMetrics, MLCluster, ForecastPoint, Recommendation } from './types';
import KPIDashboard from './components/KPIDashboard';
import CleaningPipeline from './components/CleaningPipeline';
import ExploratoryData from './components/ExploratoryData';
import ZonePerformance from './components/ZonePerformance';
import ClusteringForecasting from './components/ClusteringForecasting';
import SQLSandbox from './components/SQLSandbox';
import PowerBIReview from './components/PowerBIReview';
import ReportExport from './components/ReportExport';
import CodeResources from './components/CodeResources';

// Recruiter Modular Imports
import ExecutiveInsights from './components/ExecutiveInsights';
import DataQualityDashboardView from './components/DataQualityDashboardView';
import AdvancedSQLAnalytics from './components/AdvancedSQLAnalytics';
import PowerBIShowcaseView from './components/PowerBIShowcaseView';
import DataStorytellingModuleView from './components/DataStorytellingModuleView';
import ForecastDecisionSupport from './components/ForecastDecisionSupport';
import RecruiterPortfolioHub from './components/RecruiterPortfolioHub';

export default function App() {
  const [activeTab, setActiveTab] = useState<'cockpit' | 'cleaning' | 'eda' | 'ml' | 'ai' | 'sql' | 'pbi' | 'reports' | 'dev' | 'portfolio'>('cockpit');

  // Collapsible navigational trackers & dark mode
  const [isSidebarCollapsed, setIsSidebarCollapsed] = useState<boolean>(() => {
    if (typeof window !== 'undefined') {
      return localStorage.getItem('sidebar_collapsed') === 'true';
    }
    return false;
  });
  const [isMobileOpen, setIsMobileOpen] = useState<boolean>(false);
  const [isDarkMode, setIsDarkMode] = useState<boolean>(() => {
    if (typeof window !== 'undefined') {
      const saved = localStorage.getItem('theme');
      return saved === 'dark' || (!saved && window.matchMedia('(prefers-color-scheme: dark)').matches);
    }
    return false;
  });

  // Dark Mode context toggle hook
  useEffect(() => {
    if (isDarkMode) {
      document.documentElement.classList.add('dark');
      localStorage.setItem('theme', 'dark');
    } else {
      document.documentElement.classList.remove('dark');
      localStorage.setItem('theme', 'light');
    }
  }, [isDarkMode]);

  const toggleSidebar = () => {
    setIsSidebarCollapsed(prev => {
      const state = !prev;
      localStorage.setItem('sidebar_collapsed', String(state));
      return state;
    });
  };

  // Sub-Navigation Toggles to integrate recruiter sections beautifully
  const [cockpitView, setCockpitView] = useState<'telemetry' | 'insights'>('telemetry');
  const [cleaningView, setCleaningView] = useState<'pipeline' | 'quality'>('pipeline');
  const [sqlView, setSqlView] = useState<'sandbox' | 'advanced'>('sandbox');
  const [pbiView, setPbiView] = useState<'review' | 'showcase'>('review');
  const [aiView, setAiView] = useState<'orchestrator' | 'storytelling'>('orchestrator');

  // Backend Synchronized States
  const [zones, setZones] = useState<Zone[] | null>(null);
  const [cleaningReport, setCleaningReport] = useState<DataQualityReport | null>(null);
  const [kpiMetrics, setKPIMetrics] = useState<KPIMetrics | null>(null);
  const [rawRecordsCount, setRawRecordsCount] = useState<number>(0);
  const [cleanRecordsCount, setCleanRecordsCount] = useState<number>(0);

  const [clustering, setClustering] = useState<{ clusters: MLCluster[]; silhouetteScore: number; daviesBouldin: number } | null>(null);
  const [forecasting, setForecasting] = useState<{ forecast: ForecastPoint[]; accuracy: { rmse: number; mae: number; mape: number; confidenceScore: number } } | null>(null);
  const [recommendations, setRecommendations] = useState<Recommendation[] | null>(null);

  const [loadingDataset, setLoadingDataset] = useState(true);
  const [loadingML, setLoadingML] = useState(true);

  // Gemini AI Narrative states
  const [customAIPrompt, setCustomAIPrompt] = useState('');
  const [aiNarrative, setAINarrative] = useState('');
  const [loadingAI, setLoadingAI] = useState(false);
  const [aiEnabled, setAIEnabled] = useState(false);

  // Initial Data Bootstrap
  useEffect(() => {
    async function bootstrapSystem() {
      try {
        // Fetch baseline dataset summary
        const resDataset = await fetch('/api/dataset-summary');
        const dataDataset = await resDataset.json();
        setZones(dataDataset.zones);
        setCleaningReport(dataDataset.report);
        setKPIMetrics(dataDataset.kpi);
        setRawRecordsCount(dataDataset.rawCount);
        setCleanRecordsCount(dataDataset.cleanCount);
        setLoadingDataset(false);

        // Fetch ML forecasting & clustering parameters
        const resML = await fetch('/api/analytics-ml');
        const dataML = await resML.json();
        setClustering(dataML.clustering);
        setForecasting(dataML.forecasting);
        setLoadingML(false);

        // Derive structural baseline recommendations
        const derivedRecs = [
          {
            id: 'REC-O-Z01',
            zoneId: 'Z01',
            zoneName: 'Zone A - Downtown Core',
            metricTrigger: 'Overflow Rate: 16.5%',
            observation: 'Downtown Core experiences peak surges and sensor dumps.',
            recommendation: 'Deploy 2 secondary EcoPress smart compactor bins and align collection schedules.',
            impact: 'Cuts local blowing trash events by 35% in dense pedestrian lanes.',
            priority: 'Critical' as const,
            category: 'Resource' as const
          },
          {
            id: 'REC-C-Z02',
            zoneId: 'Z02',
            zoneName: 'Zone B - Industrial Park',
            metricTrigger: 'Avg Collection Gap: 72 mins',
            observation: 'Industrial Park collections suffer consistent bottlenecks from heavy grid crossings.',
            recommendation: 'Move logistics window from day-shift to nocturnal slots (10PM - 5AM).',
            impact: 'Reduces operational fuel burn costs by estimated 14% quarterly.',
            priority: 'High' as const,
            category: 'Operational' as const
          },
          {
            id: 'REC-S-Z03',
            zoneId: 'Z03',
            zoneName: 'Zone C - Westside Suburbs',
            metricTrigger: 'sorting deficit ratio',
            observation: 'High commercial cardboard fractions currently misdirected directly to landfill bins.',
            recommendation: 'Launch community sorting outreach campaigns and assign colored recycle slots.',
            impact: 'Improves cardboard circular recovery divert index by 24% in residential sectors.',
            priority: 'Medium' as const,
            category: 'Sustainability' as const
          }
        ];
        setRecommendations(derivedRecs);

        // Initial default fetch of AI brief
        fetchAIExtraBrief('General operational logistics and carbon savings targets.');
      } catch (err) {
        console.error('Error during analytical bootstrap:', err);
      }
    };

    bootstrapSystem();
  }, []);

  const fetchAIExtraBrief = async (focusPrompt: string) => {
    setLoadingAI(true);
    try {
      const response = await fetch('/api/ai-insights', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ customPrompt: focusPrompt })
      });
      const data = await response.json();
      setAINarrative(data.narrative);
      setAIEnabled(data.aiEnabled);
    } catch (err) {
      console.error('Gemini insights engine timed out.', err);
    } finally {
      setLoadingAI(false);
    }
  };

  const handleAISubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!customAIPrompt.trim()) return;
    fetchAIExtraBrief(customAIPrompt);
  };

  // Safe custom Markdown formatter helper
  const renderCustomMarkdown = (md: string) => {
    if (!md) return <p className="text-xs text-slate-550">Loading AI intelligence briefs...</p>;
    const lines = md.split('\n');
    return lines.map((line, idx) => {
      // Headers
      if (line.startsWith('### ')) {
        return (
          <h4 key={idx} className="text-sm font-bold text-emerald-650 mt-5 mb-2 font-display">
            {line.replace('### ', '')}
          </h4>
        );
      }
      if (line.startsWith('## ')) {
        return (
          <h3 key={idx} className="text-md font-bold text-slate-900 mt-6 mb-3 font-display border-b border-slate-200 pb-1">
            {line.replace('## ', '')}
          </h3>
        );
      }
      // Bullet Bold items matching standard lists
      if (line.startsWith('* **') || line.startsWith('- **')) {
        const cleaned = line.replace(/^[\*\-]\s+/, '');
        return (
          <div key={idx} className="flex items-start gap-1.5 text-xs text-slate-700 mt-2.5 pl-2 leading-relaxed font-sans">
            <span className="text-emerald-500 mt-1.5 flex-shrink-0 text-[12px]">•</span>
            <span>{cleaned}</span>
          </div>
        );
      }
      // Simple Bullet items
      if (line.startsWith('* ') || line.startsWith('- ')) {
        return (
          <div key={idx} className="flex items-start gap-1.5 text-xs text-slate-700 mt-1.5 pl-2 leading-relaxed font-sans">
            <span className="text-emerald-500 font-bold mt-1 shadow-sm">•</span>
            <span>{line.replace(/^[\*\-]\s+/, '')}</span>
          </div>
        );
      }
      // Number arrays
      if (/^\d+\.\s+/.test(line)) {
        return (
          <div key={idx} className="text-xs text-slate-700 mt-2.5 pl-4 flex items-start gap-2 font-sans select-none">
            <span className="font-mono text-emerald-600 font-bold">{line.match(/^\d+/)?.[0]}.</span>
            <span className="leading-relaxed">{line.replace(/^\d+\.\s+/, '')}</span>
          </div>
        );
      }
      // Default text lines
      if (line.trim() === '') return <div key={idx} className="h-2" />;
      return (
        <p key={idx} className="text-xs text-slate-650 leading-relaxed font-sans mt-2">
          {line}
        </p>
      );
    });
  };

  return (
    <div id="command-center-app" className="min-h-screen flex flex-col justify-between bg-[#F8FAFC] dark:bg-[#090D16] text-slate-800 dark:text-slate-100 font-sans transition-colors duration-200">
      {/* Top Header Deck — Municipal Command Center styling */}
      <header className="bg-white dark:bg-[#0F172A] border-b border-slate-100 dark:border-slate-850 sticky top-0 z-50 px-6 py-4 flex flex-col md:flex-row md:items-center justify-between gap-4 shadow-xs">
        <div className="flex items-center justify-between w-full md:w-auto">
          <div className="flex items-center gap-3">
            <div className="p-2.5 bg-emerald-500/10 border border-emerald-500/20 text-emerald-600 dark:text-emerald-400 rounded-xl flex items-center justify-center shadow-xs">
              <Command size={20} className="stroke-[2.5]" />
            </div>
            <div>
              <h1 className="text-md font-black tracking-tight font-display text-slate-900 dark:text-white flex items-center gap-2">
                EcoRoute Analytics
                <span className="px-2 py-0.5 bg-emerald-50 dark:bg-emerald-950/50 border border-emerald-200 dark:border-emerald-800 text-emerald-700 dark:text-emerald-400 text-[9px] font-mono font-bold rounded uppercase">
                  Enterprise SaaS Edition
                </span>
              </h1>
              <p className="text-[10px] text-slate-500 dark:text-slate-400 uppercase tracking-widest font-mono font-bold">
                Predictive Municipal Waste Intelligence & Decision Support
              </p>
            </div>
          </div>

          {/* Hamburger menu for mobile navigation */}
          <button 
            onClick={() => setIsMobileOpen(!isMobileOpen)}
            className="md:hidden p-2 rounded-lg border border-slate-200 dark:border-slate-800 hover:bg-slate-50 dark:hover:bg-slate-900 transition-colors"
          >
            <Menu size={18} />
          </button>
        </div>

        {/* Dynamic status indicators & Premium Theme Toggle */}
        <div className="flex items-center gap-4 text-xs select-none">
          {/* Theme Switching Button */}
          <button
            onClick={() => setIsDarkMode(!isDarkMode)}
            title={isDarkMode ? "Switch to Light Mode" : "Switch to Dark Mode"}
            className="p-2 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900/60 hover:bg-slate-100 dark:hover:bg-slate-900 text-slate-700 dark:text-amber-400 transition-all duration-300 shadow-2xs hover:scale-105 cursor-pointer flex items-center justify-center"
          >
            {isDarkMode ? <Sun size={15} className="stroke-[2.5]" /> : <Moon size={15} className="stroke-[2.5]" />}
          </button>

          <div className="bg-slate-50/50 dark:bg-slate-900/50 border border-slate-150 dark:border-slate-850 rounded-xl px-3.5 py-2 flex items-center gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-ping" />
            <span className="text-slate-605 dark:text-slate-400 font-mono text-[9px] uppercase tracking-wider font-bold">Server: Live Sync</span>
          </div>
          
          <div className="bg-slate-50/50 dark:bg-slate-900/50 border border-slate-150 dark:border-slate-850 rounded-xl px-3.5 py-2 flex items-center gap-2">
            <ShieldCheck size={14} className="text-emerald-500" />
            <span className="text-slate-605 dark:text-slate-400 font-mono text-[9px] uppercase tracking-wider font-bold">Deloitte SLA OK</span>
          </div>
        </div>
      </header>

      {/* Primary Work Grid */}
      <div className="max-w-[1600px] w-full mx-auto p-4 md:p-6 lg:p-8 grid grid-cols-1 md:grid-cols-12 gap-6 flex-grow animate-fadeIn">
        
        {/* Navigation Deck — left sidebar panel (Desktop version) */}
        <nav className={`hidden md:flex flex-col ${isSidebarCollapsed ? 'md:col-span-1' : 'md:col-span-3'} bg-white dark:bg-[#0F172A] border border-slate-150 dark:border-slate-850 p-4 rounded-2xl h-fit space-y-1.5 shadow-sm transition-all duration-300`}>
          {/* Header row to trigger Collapse toggle */}
          <div className="flex items-center justify-between px-1 mb-1">
            {!isSidebarCollapsed && (
              <span className="text-[9.5px] font-mono text-slate-400 dark:text-slate-500 tracking-widest uppercase block font-extrabold">
                SaaS Modules
              </span>
            )}
            <button
              onClick={toggleSidebar}
              title={isSidebarCollapsed ? "Expand Sidebar (Ctrl+\\)" : "Collapse Sidebar (Ctrl+\\)"}
              className="p-1.5 rounded-lg border border-slate-150 dark:border-slate-800/80 text-slate-450 hover:text-slate-850 dark:text-slate-500 dark:hover:text-emerald-400 hover:bg-slate-50 dark:hover:bg-slate-900 ml-auto cursor-pointer transition-all"
            >
              <ChevronLeft size={13} className={`transform transition-transform duration-300 ${isSidebarCollapsed ? 'rotate-180' : ''}`} />
            </button>
          </div>

          <span className={`px-2.5 py-1 text-[9px] font-mono text-emerald-700 dark:text-emerald-400 tracking-widest uppercase block mb-1 font-black ${isSidebarCollapsed ? 'text-center' : ''}`}>
            {isSidebarCollapsed ? '👔' : '👔 Portfolio Workspace'}
          </span>
          <button
            onClick={() => setActiveTab('portfolio')}
            title="Recruiter Portfolio Hub"
            className={`w-full flex items-center ${isSidebarCollapsed ? 'justify-center p-2.5' : 'justify-between p-3'} rounded-xl text-xs font-bold tracking-wide transition-all duration-150 cursor-pointer ${
              activeTab === 'portfolio'
                ? 'bg-emerald-600 text-white border border-emerald-700 shadow-md scale-102 font-black'
                : 'bg-emerald-50/30 dark:bg-emerald-950/10 text-emerald-800 dark:text-emerald-400 border border-emerald-100/60 dark:border-emerald-900/40 hover:bg-emerald-50 dark:hover:bg-emerald-950/20'
            }`}
          >
            <span className="flex items-center gap-2.5">
              <ShieldCheck size={15} className={`flex-shrink-0 ${activeTab === 'portfolio' ? 'text-white' : 'text-emerald-650'}`} />
              {!isSidebarCollapsed && <span>Portfolio Recruiter Hub</span>}
            </span>
            {!isSidebarCollapsed && <ChevronRight size={10} className={`opacity-80 transition-transform ${activeTab === 'portfolio' ? 'translate-x-0.5 rotate-90' : ''}`} />}
          </button>

          <div className="h-px bg-slate-100 dark:bg-slate-800/60 my-1" />

          {!isSidebarCollapsed && (
            <span className="px-2.5 py-1 text-[9.5px] font-mono text-slate-400 dark:text-slate-500 tracking-widest uppercase block pt-2 pb-1 font-bold">
              Operational Slides
            </span>
          )}

          {[
            { id: 'cockpit', label: 'Command Cockpit', icon: LayoutDashboard },
            { id: 'cleaning', label: 'ETL Pipeline & Diagnostics', icon: Cpu },
            { id: 'eda', label: 'Exploratory Analytics (EDA)', icon: BarChart3 },
            { id: 'ml', label: 'Forecasting & K-Means', icon: Target },
            { id: 'ai', label: 'AI Municipal Stories', icon: MessageSquare },
            { id: 'sql', label: 'SQL Server Sandbox', icon: Database },
            { id: 'pbi', label: 'Power BI Executive Deck', icon: FileSpreadsheet },
            { id: 'reports', label: 'Reports Hub & Exporter', icon: Sparkles },
            { id: 'dev', label: 'Developer Resource Depot', icon: GitBranch }
          ].map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                title={item.label}
                onClick={() => {
                  setActiveTab(item.id as any);
                  if (item.id === 'cockpit') setCockpitView('telemetry');
                  if (item.id === 'cleaning') setCleaningView('pipeline');
                  if (item.id === 'sql') setSqlView('sandbox');
                  if (item.id === 'pbi') setPbiView('review');
                  if (item.id === 'ai') setAiView('orchestrator');
                }}
                className={`w-full flex items-center ${isSidebarCollapsed ? 'justify-center p-2.5' : 'justify-between p-3'} rounded-xl text-xs font-semibold tracking-wide transition-all duration-150 cursor-pointer ${
                  isActive
                    ? 'bg-slate-100 dark:bg-slate-900 text-slate-900 dark:text-emerald-400 border border-slate-200/50 dark:border-slate-800 shadow-2xs font-bold'
                    : 'text-slate-650 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white border border-transparent hover:bg-slate-50 dark:hover:bg-slate-900/40'
                }`}
              >
                <span className="flex items-center gap-2.5">
                  <Icon size={15} className={`flex-shrink-0 ${isActive ? 'text-emerald-500' : ''}`} />
                  {!isSidebarCollapsed && <span>{item.label}</span>}
                </span>
                {!isSidebarCollapsed && <ChevronRight size={10} className={`opacity-40 hover:opacity-100 transition-transform ${isActive ? 'translate-x-0.5 opacity-90' : ''}`} />}
              </button>
            );
          })}
        </nav>

        {/* Navigation Drawer — (Mobile version) */}
        {isMobileOpen && (
          <div className="md:hidden fixed inset-0 z-40 bg-slate-950/40 backdrop-blur-xs flex">
            <div className="w-4/5 max-w-[280px] bg-white dark:bg-[#0F172A] p-5 h-full flex flex-col space-y-4 shadow-xl border-r border-slate-150 dark:border-slate-800 animate-slideRight">
              <div className="flex items-center justify-between">
                <span className="text-xs font-black uppercase tracking-wider font-display text-slate-850 dark:text-white">Workspace SlideDeck</span>
                <button onClick={() => setIsMobileOpen(false)} className="text-slate-400 hover:text-slate-600 text-xs font-bold">Close</button>
              </div>

              <div className="space-y-1">
                <button
                  onClick={() => { setActiveTab('portfolio'); setIsMobileOpen(false); }}
                  className={`w-full flex items-center justify-between p-3 rounded-xl text-xs font-black transition-all ${activeTab === 'portfolio' ? 'bg-emerald-600 text-white' : 'bg-slate-50 dark:bg-slate-900 text-slate-700 dark:text-slate-300'}`}
                >
                  <span className="flex items-center gap-2.5">
                    <ShieldCheck size={15} />
                    Recruiter Portfolio Hub
                  </span>
                </button>

                <div className="h-0.5 my-2" />

                {[
                  { id: 'cockpit', label: 'Command Cockpit', icon: LayoutDashboard },
                  { id: 'cleaning', label: 'ETL Pipeline & Diagnostics', icon: Cpu },
                  { id: 'eda', label: 'Exploratory Analytics (EDA)', icon: BarChart3 },
                  { id: 'ml', label: 'Forecasting & K-Means', icon: Target },
                  { id: 'ai', label: 'AI Municipal Stories', icon: MessageSquare },
                  { id: 'sql', label: 'SQL Server Sandbox', icon: Database },
                  { id: 'pbi', label: 'Power BI Executive Deck', icon: FileSpreadsheet },
                  { id: 'reports', label: 'Reports Hub & Exporter', icon: Sparkles },
                  { id: 'dev', label: 'Developer Resource Depot', icon: GitBranch }
                ].map((item) => {
                  const Icon = item.icon;
                  const isActive = activeTab === item.id;
                  return (
                    <button
                      key={item.id}
                      onClick={() => {
                        setActiveTab(item.id as any);
                        setIsMobileOpen(false);
                        if (item.id === 'cockpit') setCockpitView('telemetry');
                        if (item.id === 'cleaning') setCleaningView('pipeline');
                        if (item.id === 'sql') setSqlView('sandbox');
                        if (item.id === 'pbi') setPbiView('review');
                        if (item.id === 'ai') setAiView('orchestrator');
                      }}
                      className={`w-full flex items-center justify-between p-3 rounded-xl text-xs font-semibold transition-all ${isActive ? 'bg-slate-100 dark:bg-slate-900 text-slate-900 dark:text-emerald-400 border border-slate-200 dark:border-slate-800' : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'}`}
                    >
                      <span className="flex items-center gap-2.5">
                        <Icon size={15} />
                        <span>{item.label}</span>
                      </span>
                      <ChevronRight size={10} />
                    </button>
                  );
                })}
              </div>
            </div>
            <div className="flex-grow" onClick={() => setIsMobileOpen(false)} />
          </div>
        )}

        {/* Visual Canvas — right panels depending on slide tab select */}
        <main className={`${isSidebarCollapsed ? 'md:col-span-11' : 'md:col-span-9'} space-y-6 transition-all duration-300`}>
          {activeTab === 'portfolio' && (
            <div id="slide-portfolio" className="animate-fadeIn">
              <RecruiterPortfolioHub />
            </div>
          )}

          {activeTab === 'cockpit' && (
            <div id="slide-cockpit" className="space-y-6">
              {/* Inner Subtabs Switcher */}
              <div className="flex border-b border-slate-200 pb-1.5 gap-4 text-xs font-bold font-sans">
                <button
                  onClick={() => setCockpitView('telemetry')}
                  className={`pb-2 border-b-2 transition duration-150 cursor-pointer ${
                    cockpitView === 'telemetry' ? 'border-emerald-500 text-emerald-800 font-extrabold' : 'border-transparent text-slate-500 hover:text-slate-800'
                  }`}
                >
                  📟 Live Telemetry Cockpit
                </button>
                <button
                  onClick={() => setCockpitView('insights')}
                  className={`pb-2 border-b-2 transition duration-150 cursor-pointer ${
                    cockpitView === 'insights' ? 'border-emerald-500 text-emerald-800 font-extrabold' : 'border-transparent text-slate-500 hover:text-slate-800'
                  }`}
                >
                  📊 Executive Insights & Recommendation Engine
                </button>
              </div>

              {cockpitView === 'telemetry' ? (
                <>
                  {/* Scorecard KPIs */}
                  <KPIDashboard metrics={kpiMetrics} loading={loadingDataset} />

                  {/* Grid performance rankings & alert dispatcher */}
                  <ZonePerformance zones={zones} recommendations={recommendations} loading={loadingDataset || loadingML} />
                </>
              ) : (
                <ExecutiveInsights zones={zones} metrics={kpiMetrics} />
              )}
            </div>
          )}

          {activeTab === 'cleaning' && (
            <div id="slide-cleaning" className="animate-fadeIn space-y-6">
              <div className="flex border-b border-slate-200 pb-1.5 gap-4 text-xs font-bold font-sans">
                <button
                  onClick={() => setCleaningView('pipeline')}
                  className={`pb-2 border-b-2 transition duration-150 cursor-pointer ${
                    cleaningView === 'pipeline' ? 'border-emerald-500 text-emerald-800 font-extrabold' : 'border-transparent text-slate-500 hover:text-slate-800'
                  }`}
                >
                  ⚙️ Ingestion & Diagnostics Pipeline
                </button>
                <button
                  onClick={() => setCleaningView('quality')}
                  className={`pb-2 border-b-2 transition duration-150 cursor-pointer ${
                    cleaningView === 'quality' ? 'border-emerald-500 text-emerald-800 font-extrabold' : 'border-transparent text-slate-500 hover:text-slate-800'
                  }`}
                >
                  🛡️ Data Quality Audit Dashboard
                </button>
              </div>

              {cleaningView === 'pipeline' ? (
                <CleaningPipeline
                  report={cleaningReport}
                  rawCount={rawRecordsCount}
                  cleanCount={cleanRecordsCount}
                  loading={loadingDataset}
                />
              ) : (
                <DataQualityDashboardView report={cleaningReport} rawCount={rawRecordsCount} cleanCount={cleanRecordsCount} />
              )}
            </div>
          )}

          {activeTab === 'eda' && (
            <div id="slide-eda" className="animate-fadeIn">
              <ExploratoryData />
            </div>
          )}

          {activeTab === 'ml' && (
            <div id="slide-ml" className="animate-fadeIn space-y-6">
              <ClusteringForecasting clustering={clustering} forecasting={forecasting} loading={loadingML} />
              <ForecastDecisionSupport forecasting={forecasting} loading={loadingML} />
            </div>
          )}

          {activeTab === 'ai' && (
            <div id="slide-ai" className="space-y-6 animate-fadeIn">
              <div className="flex border-b border-slate-200 pb-1.5 gap-4 text-xs font-bold font-sans">
                <button
                  onClick={() => setAiView('orchestrator')}
                  className={`pb-2 border-b-2 transition duration-150 cursor-pointer ${
                    aiView === 'orchestrator' ? 'border-emerald-500 text-emerald-800 font-extrabold' : 'border-transparent text-slate-500 hover:text-slate-800'
                  }`}
                >
                  🤖 Gemini Live Ingestion Briefs
                </button>
                <button
                  onClick={() => setAiView('storytelling')}
                  className={`pb-2 border-b-2 transition duration-150 cursor-pointer ${
                    aiView === 'storytelling' ? 'border-emerald-500 text-emerald-800 font-extrabold' : 'border-transparent text-slate-500 hover:text-slate-800'
                  }`}
                >
                  📖 Curated Stakeholder Story Files
                </button>
              </div>

              {aiView === 'orchestrator' ? (
                <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
                  {/* Custom input prompts / Left 1 col */}
                  <div className="bg-white border border-slate-200 p-5 rounded-xl shadow-sm flex flex-col justify-between">
                    <form onSubmit={handleAISubmit} className="space-y-4">
                      <div>
                        <h3 className="text-md font-bold font-display text-slate-800 flex items-center gap-2">
                          <Sparkles className="text-emerald-500" size={16} />
                          AI Insights Orchestrator
                        </h3>
                        <p className="text-xs text-slate-500 mt-1">
                          Query server-side Gemini intelligence models dynamically using actual municipal variables.
                        </p>
                      </div>

                      <div className="space-y-2 pt-3 border-t border-slate-100 text-xs">
                        <label className="text-[10px] font-mono text-slate-500 uppercase tracking-widest block font-bold">Focus Area / Prompt Parameters</label>
                        <textarea
                          value={customAIPrompt}
                          onChange={(e) => setCustomAIPrompt(e.target.value)}
                          placeholder="e.g. Map out carbon fuel correlations and suggest vehicle pruning pathways."
                          className="w-full h-28 bg-slate-50 border border-slate-200 rounded-lg p-3 text-slate-800 text-xs placeholder-slate-450 focus:outline-none focus:border-emerald-500/60 resize-none leading-relaxed"
                        />
                      </div>

                      <button
                        type="submit"
                        disabled={loadingAI}
                        className="w-full py-2.5 bg-emerald-500 hover:bg-emerald-600 disabled:bg-slate-100 text-white font-bold text-xs rounded-lg flex items-center justify-center gap-2 transition duration-200 cursor-pointer"
                      >
                        {loadingAI ? (
                          <>
                            <Loader2 className="w-3.5 h-3.5 animate-spin text-white" />
                            Prompting Gemini...
                          </>
                        ) : (
                          <>
                            <Send size={12} fill="#FFF" className="text-white" />
                            Generate AI Narrative
                          </>
                        )}
                      </button>
                    </form>

                    <div className="pt-4 border-t border-slate-100 flex justify-between items-center text-[10px] text-slate-500 font-mono">
                      <span>Gemini Model alias:</span>
                      <span className="text-emerald-600 font-bold">gemini-3.5-flash</span>
                    </div>
                  </div>

                  {/* Renders result markdown response / Right 2 columns */}
                  <div className="xl:col-span-2 bg-white border border-slate-200 p-6 rounded-2xl relative shadow-sm flex flex-col justify-between max-h-[500px] overflow-y-auto">
                    <div>
                      <div className="flex justify-between items-center border-b border-slate-100 pb-3 mb-4 text-[10px] font-mono">
                        <span className="text-slate-500 uppercase tracking-wide flex items-center gap-1">
                          <ShieldCheck size={11} className="text-emerald-500" />
                          Secure Server-Side AI Output
                        </span>
                        <span className="text-slate-450">
                          {aiEnabled ? 'API KEY VERIFIED' : 'LOCAL ENGINE SIMULATION'}
                        </span>
                      </div>

                      {loadingAI ? (
                        <div className="flex flex-col items-center justify-center py-24 gap-3 text-slate-450 text-xs font-mono">
                          <Loader2 className="w-6 h-6 animate-spin text-emerald-500" />
                          Compiling Municipal Story...
                        </div>
                      ) : (
                        <div className="space-y-4">
                          {renderCustomMarkdown(aiNarrative)}
                        </div>
                      )}
                    </div>

                    {!loadingAI && (
                      <div className="mt-8 pt-4 border-t border-slate-100 text-[10px] text-slate-400 uppercase tracking-widest font-mono select-none">
                        * Pro tip: Click secrets inside Settings to configure your live API credentials.
                      </div>
                    )}
                  </div>
                </div>
              ) : (
                <DataStorytellingModuleView />
              )}
            </div>
          )}

          {activeTab === 'sql' && (
            <div id="slide-sql" className="space-y-6 animate-fadeIn">
              <div className="flex border-b border-slate-200 pb-1.5 gap-4 text-xs font-bold font-sans">
                <button
                  onClick={() => setSqlView('sandbox')}
                  className={`pb-2 border-b-2 transition duration-150 cursor-pointer ${
                    sqlView === 'sandbox' ? 'border-emerald-500 text-emerald-800 font-extrabold' : 'border-transparent text-slate-500 hover:text-slate-800'
                  }`}
                >
                  💻 Interactive Developer SQL Sandbox
                </button>
                <button
                  onClick={() => setSqlView('advanced')}
                  className={`pb-2 border-b-2 transition duration-150 cursor-pointer ${
                    sqlView === 'advanced' ? 'border-emerald-500 text-emerald-800 font-extrabold' : 'border-transparent text-slate-500 hover:text-slate-800'
                  }`}
                >
                  📊 Advanced Corporate SQL Analytics Pages
                </button>
              </div>

              {sqlView === 'sandbox' ? (
                <SQLSandbox />
              ) : (
                <AdvancedSQLAnalytics />
              )}
            </div>
          )}

          {activeTab === 'pbi' && (
            <div id="slide-pbi" className="space-y-6 animate-fadeIn">
              <div className="flex border-b border-slate-200 pb-1.5 gap-4 text-xs font-bold font-sans">
                <button
                  onClick={() => setPbiView('review')}
                  className={`pb-2 border-b-2 transition duration-150 cursor-pointer ${
                    pbiView === 'review' ? 'border-emerald-500 text-emerald-800 font-extrabold' : 'border-transparent text-slate-500 hover:text-slate-800'
                  }`}
                >
                  📖 Power BI Schema & DAX Documentation
                </button>
                <button
                  onClick={() => setPbiView('showcase')}
                  className={`pb-2 border-b-2 transition duration-150 cursor-pointer ${
                    pbiView === 'showcase' ? 'border-emerald-500 text-emerald-800 font-extrabold' : 'border-transparent text-slate-500 hover:text-slate-800'
                  }`}
                >
                  🖥️ Executive Embedded Report Showcase
                </button>
              </div>

              {pbiView === 'review' ? (
                <PowerBIReview />
              ) : (
                <PowerBIShowcaseView />
              )}
            </div>
          )}

          {activeTab === 'reports' && (
            <div id="slide-reports" className="animate-fadeIn">
              <ReportExport metrics={kpiMetrics} loading={loadingDataset} />
            </div>
          )}

          {activeTab === 'dev' && (
            <div id="slide-dev" className="animate-fadeIn">
              <CodeResources />
            </div>
          )}
        </main>
      </div>

      {/* Compact visual footer */}
      <footer className="border-t border-slate-200 py-4 px-6 text-center text-[10px] text-slate-500 bg-white">
        <p className="font-mono">
          EcoRoute Analytics © 2026. Designed with extreme attention to municipal logistics modeling. Responsive command system.
        </p>
      </footer>
    </div>
  );
}
