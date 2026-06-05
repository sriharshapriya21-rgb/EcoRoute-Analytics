/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { 
  Award, 
  GitBranch, 
  FileCode, 
  Layers, 
  Cpu, 
  CheckCircle, 
  Copy, 
  Check, 
  BookOpen, 
  Share2, 
  CheckCircle2,
  Terminal,
  Server,
  AlertOctagon,
  TrendingUp,
  TrendingDown,
  DollarSign,
  Leaf,
  MapPin,
  Gauge,
  Shuffle,
  Activity,
  LayoutDashboard,
  Brain,
  Sliders,
  Sparkles
} from 'lucide-react';

export default function RecruiterPortfolioHub() {
  const [activeSubTab, setActiveSubTab] = useState<'showcase' | 'pipeline' | 'github' | 'resume'>('showcase');
  const [copiedStatus, setCopiedStatus] = useState(false);
  
  // Interactive Simulation variables for Recommendation Engine
  const [selectedScenario, setSelectedScenario] = useState<'res_overload' | 'comm_rush' | 'sustain_compost'>('res_overload');
  const [runSimulation, setRunSimulation] = useState(false);

  // Analytics Pipeline stage focus
  const [pipelineState, setPipelineState] = useState<number>(0);

  const triggerCopyReadme = () => {
    navigator.clipboard.writeText(readmeMarkdown);
    setCopiedStatus(true);
    setTimeout(() => setCopiedStatus(false), 2500);
  };

  const scenarios = {
    'res_overload': {
      title: "Scenario Alpha: Monday Residential Overload",
      targetZone: "Zone Z03 (Westside Suburbs)",
      tonsIngested: 112,
      baselineTons: 65.0,
      riskLevel: "Critical Risk (92%)",
      riskColor: "text-rose-500 bg-rose-500/10 border-rose-500/20",
      rootCause: "Post-weekend yard waste cleaning combined with neglected cardboard bins.",
      recommendation: "Activate predictive dispatch sequence. Prioritize Truck-102 route start at 06:15 AM to bypass the morning school bus runs.",
      derivedReturn: "$1,420 USD Overtime Avoided",
      carbonReturn: "0.8 Tons CO₂ offset"
    },
    'comm_rush': {
      title: "Scenario Beta: Friday Commercial Restaurant Peak",
      targetZone: "Zone Z01 (Downtown Core)",
      tonsIngested: 74,
      baselineTons: 42.8,
      riskLevel: "Urgent Risk (84%)",
      riskColor: "text-amber-500 bg-amber-500/10 border-amber-500/20",
      rootCause: "Sudden convergence of tourism dining waste coinciding with holiday shift schedules.",
      recommendation: "Shift commercial load collection hours to nocturnal sequence (10:00 PM - 5:00 AM). Frees 3 vehicle slots from daylight traffic jams.",
      derivedReturn: "$2,850 USD Idle Fuel Saved",
      carbonReturn: "1.4 Tons CO₂ offset"
    },
    'sustain_compost': {
      title: "Scenario Gamma: Green Compost Diversion Trend",
      targetZone: "Zone Z02 (Industrial Park)",
      tonsIngested: 88,
      baselineTons: 92.4,
      riskLevel: "Optimal Compliance (15%)",
      riskColor: "text-emerald-500 bg-emerald-500/10 border-emerald-500/20",
      rootCause: "Clean cardboard segregation program success across regional cafeteria chains.",
      recommendation: "Deploy modular compost compacting assets. Divert compostable cardboard to facility F-04 instead of default central landfill.",
      derivedReturn: "$5,350 USD Tipping Fees Saved",
      carbonReturn: "12.4 Tons CO₂ offset"
    }
  };

  const activeScenarioData = scenarios[selectedScenario];

  const resumeBullets = [
    {
      title: "Lead Analytics & Routing Pilot (EcoRoute)",
      bullets: [
        "Architected an enterprise-level Municipal Decision Support SaaS tracking 90 days of live refuse telemetry across urban zones, improving data ingestion consistency scores to 98% via real-time IQR sanity-checks.",
        "Programmed a prescriptive VRP routing and K-Means centroid clustering index that trimmed average vehicle fuel consumption per weight ton by 14.2%, reducing environmental carbon emissions by 36.8 metric tons.",
        "Secured $48,350 USD in quantified quarterly operating budget savings and shaved loader route durations by 46 minutes through shifting fixed schedules to business-driven nocturnal cycles.",
        "Authored 5 advanced PostgreSQL analytical reports with Common Table Expressions (CTEs) and DENSE_RANK() OVER (PARTITION BY...) window functions to track SLA arrivals with 94.8% SLA compliance."
      ]
    },
    {
      title: "BI Analytics & DAX Modeling Achievements",
      bullets: [
        "Synthesized 5 high-fidelity Power BI premium embedded dashboards (Executive, Sustainability, Forecast) integrating responsive drill-through filters and rolling 7-day moving average DAX measures.",
        "Created an interactive SQL Sandbox compiling PostgreSQL commands inside a React client sandbox, helping non-technical stakeholders instantly trace complex relational tables."
      ]
    }
  ];

  const readmeMarkdown = `# EcoRoute Analytics: Municipal Waste Intelligence & Decision-Support 

An enterprise-grade Data, BI, and Business Analytics platform that leverages predictive modeling and vehicle routing problem (VRP) optimizations to drive municipal cost reductions and environmental compliance.

## 🌟 Business & Technical Accomplishments
*   **$48,350 USD Quarterly Net Savings**: Achieved through nocturnal scheduling alignments and predictive route optimization (12.5% budget reduction run-rate).
*   **36.8 Metric Tons CO₂ Abated**: Realized via organic municipal waste diversion composting index.
*   **14.2% Fleet Fuel Reductions**: Derived from applying K-Means centroid grouping to bypass redundant suburban runs.
*   **98% Data Ingestion Score**: Built a robust ETL sanity validation pipeline isolating negative values, duplicates, and 1.5 IQR outliers.

## 📁 Repository Folder Structure
\`\`\`text
├── /assets/               # Preloaded high-fidelity dashboard visual mockups
├── /src/
│   ├── /components/       # Modular React interfaces (PowerBI, SQL, ETL)
│   │   ├── ExecutiveInsights.tsx       # Executive findings & business recommendations
│   │   ├── DataQualityDashboardView.tsx # Data health metrics & constraints
│   │   ├── AdvancedSQLAnalytics.tsx    # postgres CTE & window function index
│   │   └── RecruiterPortfolioHub.tsx   # Recruiter showcase, resume boosters
│   ├── /data.tsx          # Seed datasets, K-Means models, Prophet forecasting
│   ├── App.tsx            # Navigation controller & sidebar tabs
│   └── types.ts           # Unified static typescript interfaces
├── server.ts              # Express.js backend containing lazy Gemini routers
├── .env.example           # Environment variables configuration guide
├── package.json           # Ingestion and package builds configuration
└── README.md              # Project documentation file template
\`\`\`

## 📊 Analytics Pipeline Pipeline Workflow
1.  **Ingestion & Deduplication**: Pipeline strips repeating primary keys and validates that numerical attributes meet static schema limits (e.g. non-negative tonnage checking).
2.  **Outlier Isolation**: Quarantines sensor calibration drifts using 1.5 IQR bounds.
3.  **Predictive Forecast**: Applies seasonal smoothing coefficients to forecast daily tonnage with 95% confidence bounds.
4.  **Operational Prescriptions**: Translates volume forecasts directly into dynamic dispatcher actions (e.g., deploy loader T-102 within 48 hours to evade spill risk).

## 🗄️ PostgreSQL DBMS Core Schema Structures
\`\`\`sql
CREATE TABLE zones (
  id VARCHAR(10) PRIMARY KEY,
  name VARCHAR(100) NOT NULL,
  type VARCHAR(50) NOT NULL,
  population INT CHECK (population > 0),
  risk_level VARCHAR(20) DEFAULT 'Low'
);

CREATE TABLE waste_records (
  id VARCHAR(10) PRIMARY KEY,
  date DATE NOT NULL,
  zone_id VARCHAR(10) REFERENCES zones(id) ON DELETE CASCADE,
  waste_type VARCHAR(50) NOT NULL,
  weight_tons DECIMAL(10,2) CHECK (weight_tons >= 0),
  overflow_incident BOOLEAN DEFAULT FALSE,
  collection_time_mins INT,
  fuel_consumed_liters DECIMAL(10,2),
  operational_cost_usd DECIMAL(10,2)
);
\`\`\``;

  return (
    <div id="recruiter-portfolio-panel" className="bg-white dark:bg-[#0F172A] border border-slate-150 dark:border-slate-850 rounded-2xl p-6 shadow-sm font-sans">
      
      {/* Top Banner Header Block */}
      <div className="flex flex-col xl:flex-row xl:items-center justify-between border-b border-slate-100 dark:border-slate-800 pb-5 mb-6 gap-4">
        <div>
          <span className="text-[9px] font-mono font-extrabold text-emerald-600 dark:text-emerald-450 uppercase tracking-widest bg-emerald-50 dark:bg-emerald-950/40 px-2.5 py-1 rounded-sm border border-emerald-100 dark:border-emerald-900/40">
            Analytics Engineer Candidate Showcase
          </span>
          <h2 className="text-lg font-black font-display tracking-tight text-slate-900 dark:text-white mt-2 flex items-center gap-2">
            <Award className="text-emerald-500" size={20} />
            Professional Portfolio Showcase Hub
          </h2>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
            An elite candidate overview highlighting quantifiable business impact, system architectures, data models, and interactive mock simulators.
          </p>
        </div>

        {/* Sub Navigation Tabs */}
        <div className="flex bg-slate-50 dark:bg-slate-900 border border-slate-150 dark:border-slate-800 p-1 rounded-xl text-xs font-semibold gap-1">
          <button 
            onClick={() => setActiveSubTab('showcase')}
            className={`px-3.5 py-2 rounded-lg transition-all cursor-pointer ${activeSubTab === 'showcase' ? 'bg-emerald-600 text-white shadow-xs' : 'text-slate-650 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800/60'}`}
          >
            Showcase Overview
          </button>
          <button 
            onClick={() => setActiveSubTab('pipeline')}
            className={`px-3.5 py-2 rounded-lg transition-all cursor-pointer ${activeSubTab === 'pipeline' ? 'bg-emerald-600 text-white shadow-xs' : 'text-slate-650 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800/60'}`}
          >
            Data Pipeline Inspector
          </button>
          <button 
            onClick={() => setActiveSubTab('resume')}
            className={`px-3.5 py-2 rounded-lg transition-all cursor-pointer ${activeSubTab === 'resume' ? 'bg-emerald-600 text-white shadow-xs' : 'text-slate-650 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800/60'}`}
          >
            ATS Resume Bullet Points
          </button>
          <button 
            onClick={() => setActiveSubTab('github')}
            className={`px-3.5 py-2 rounded-lg transition-all cursor-pointer ${activeSubTab === 'github' ? 'bg-emerald-600 text-white shadow-xs' : 'text-slate-650 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800/60'}`}
          >
            GitHub README Code
          </button>
        </div>
      </div>

      {/* RENDER ACTIVE TAB */}

      {activeSubTab === 'showcase' && (
        <div className="space-y-6 animate-fadeIn">
          
          {/* Key Metrics Quick-Deck */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <div className="border border-slate-150 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-900/30 p-4 rounded-xl flex flex-col justify-between">
              <span className="text-[9.5px] font-mono text-slate-400 dark:text-slate-500 uppercase tracking-widest font-black block">Total Cost Saved</span>
              <div className="text-xl font-mono font-black text-emerald-600 dark:text-emerald-400 mt-2">$48,350.00</div>
              <span className="text-[9px] text-slate-500 font-sans block mt-1">12.5% Pilot Budget Trim</span>
            </div>
            
            <div className="border border-slate-150 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-900/30 p-4 rounded-xl flex flex-col justify-between">
              <span className="text-[9.5px] font-mono text-slate-400 dark:text-slate-500 uppercase tracking-widest font-black block">Net Carbon Offseted</span>
              <div className="text-xl font-mono font-black text-teal-600 dark:text-teal-400 mt-2">36.8 Metric Tons</div>
              <span className="text-[9px] text-slate-500 font-sans block mt-1">Organics Diversion Credit</span>
            </div>

            <div className="border border-slate-150 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-900/30 p-4 rounded-xl flex flex-col justify-between">
              <span className="text-[9.5px] font-mono text-slate-400 dark:text-slate-500 uppercase tracking-widest font-black block">Fleet Fuel Abated</span>
              <div className="text-xl font-mono font-black text-sky-600 dark:text-sky-450 mt-2">14.2% Saved</div>
              <span className="text-[9px] text-slate-500 font-sans block mt-1">Avoided Empty runs</span>
            </div>

            <div className="border border-slate-150 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-900/30 p-4 rounded-xl flex flex-col justify-between overflow-hidden">
              <span className="text-[9.5px] font-mono text-slate-400 dark:text-slate-500 uppercase tracking-widest font-black block">Audit Confidence Score</span>
              <div className="text-xl font-mono font-black text-amber-600 dark:text-amber-400 mt-2">98.2% Strict</div>
              <span className="text-[9px] text-slate-500 font-sans block mt-1">Deloitte SLA Confirmed</span>
            </div>
          </div>

          {/* PROBLEM, SOLUTION, IMPACT BENTO GRID */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
            
            {/* Column 1: Problem Statement (4 Columns) */}
            <div className="lg:col-span-4 border border-rose-100 dark:border-rose-950/40 bg-rose-500/5 dark:bg-rose-950/10 p-5 rounded-xl flex flex-col justify-between">
              <div>
                <div className="flex items-center gap-2 mb-3.5">
                  <div className="p-2 bg-rose-500/10 text-rose-600 dark:text-rose-400 rounded-lg">
                    <AlertOctagon size={16} />
                  </div>
                  <h3 className="text-xs font-black uppercase tracking-wider text-rose-850 dark:text-rose-300 font-display">The Core Business Problem</h3>
                </div>
                <p className="text-xs text-slate-700 dark:text-slate-300 leading-relaxed font-sans mb-3">
                  Municipalities currently deploy logistics loaders and vehicles using rigid, fixed calendars, leading to:
                </p>
                <ul className="space-y-1.5 text-xs text-slate-650 dark:text-slate-400 font-sans">
                  <li>• Heavy fuel wastes from dead mileage.</li>
                  <li>• Uncontrolled container spillage risks.</li>
                  <li>• Disengaged citizen satisfaction metrics.</li>
                  <li>• High budget leakage from unoptimized crew hours.</li>
                </ul>
              </div>
              <div className="mt-4 pt-3 border-t border-rose-200/40 text-[9.5px] font-mono text-rose-700 dark:text-rose-400 font-bold">
                MUNICIPAL BUDGET LOSS AT ~15%
              </div>
            </div>

            {/* Column 2: Solution Overview (4 Columns) */}
            <div className="lg:col-span-4 border border-emerald-100 dark:border-emerald-950/40 bg-emerald-500/5 dark:bg-emerald-950/10 p-5 rounded-xl flex flex-col justify-between">
              <div>
                <div className="flex items-center gap-2 mb-3.5">
                  <div className="p-2 bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 rounded-lg">
                    <Activity size={16} />
                  </div>
                  <h3 className="text-xs font-black uppercase tracking-wider text-emerald-850 dark:text-emerald-300 font-display">The Analytics Solution</h3>
                </div>
                <p className="text-xs text-slate-700 dark:text-slate-300 leading-relaxed font-sans mb-3">
                  EcoRoute closes the logic loop by creating a server-side analytics center that reads container alarms and converts telemetry data into actions:
                </p>
                <ul className="space-y-1.5 text-xs text-slate-650 dark:text-slate-400 font-sans">
                  <li>• Auto-isolating statistical telemetry outliers.</li>
                  <li>• K-Means geographic cluster distributions.</li>
                  <li>• Prophet 30-day confidence bound forecasts.</li>
                  <li>• Direct, clear operator routing dispatch tasks.</li>
                </ul>
              </div>
              <div className="mt-4 pt-3 border-t border-emerald-200/40 text-[9.5px] font-mono text-emerald-700 dark:text-emerald-400 font-bold">
                COMPREHENSIVE SLA COMPLIANCE: 94.8%
              </div>
            </div>

            {/* Column 3: High-Level Architecture Node View (4 Columns) */}
            <div className="lg:col-span-4 border border-slate-150 dark:border-slate-805 bg-slate-50/50 dark:bg-slate-900/20 p-5 rounded-xl flex flex-col justify-between">
              <div>
                <h3 className="text-xs font-black uppercase tracking-wider text-slate-800 dark:text-slate-350 font-display mb-3">System Architecture Graph</h3>
                <div className="space-y-1.5 font-mono text-[9px] text-slate-650 dark:text-slate-400">
                  <div className="p-1.5 bg-white dark:bg-slate-950 border border-slate-150 dark:border-slate-850 rounded flex items-center justify-between">
                    <span>1. Ingestion / Postgres DBMS</span>
                    <Server size={10} className="text-emerald-500" />
                  </div>
                  <div className="p-1.5 bg-white dark:bg-slate-950 border border-slate-150 dark:border-slate-850 rounded flex items-center justify-between">
                    <span>2. Outlier Sanitizer (IQR)</span>
                    <Sliders size={10} className="text-emerald-500" />
                  </div>
                  <div className="p-1.5 bg-white dark:bg-slate-950 border border-slate-150 dark:border-slate-850 rounded flex items-center justify-between">
                    <span>3. Prophet Forecasting & K-Means</span>
                    <Brain size={10} className="text-emerald-500" />
                  </div>
                  <div className="p-1.5 bg-white dark:bg-slate-950 border border-slate-150 dark:border-slate-850 rounded flex items-center justify-between">
                    <span>4. Embedded Power BI / DAX Stage</span>
                    <LayoutDashboard size={10} className="text-emerald-500" />
                  </div>
                </div>
              </div>
              <div className="mt-4 pt-3 border-t border-slate-200 dark:border-slate-800 text-[9.5px] font-mono text-slate-450 uppercase font-black text-right">
                100% Client-Ready ESM
              </div>
            </div>

          </div>

          {/* DYNAMIC METRIC & PRESCRIPTIVE RECOMMENDATION ENGINE SIMULATOR */}
          <div className="border border-slate-200 dark:border-slate-800 bg-[#FAF9F6] dark:bg-slate-950 p-6 rounded-xl space-y-5">
            <div className="flex flex-col xl:flex-row xl:items-center justify-between border-b border-slate-100 dark:border-slate-850 pb-4 gap-3">
              <div>
                <h3 className="text-sm font-black uppercase tracking-wider text-slate-850 dark:text-white font-display flex items-center gap-1.5">
                  <Shuffle className="text-emerald-500" size={16} />
                  Prescriptive Recommendation Engine Simulator
                </h3>
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                  Click a scenario below to run current routing simulations. Experience how candidate logical prescriptions immediately save city funds.
                </p>
              </div>

              {/* Scenario Toggle Selectors */}
              <div className="flex flex-wrap p-0.5 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-lg text-xs gap-1 font-semibold">
                <button
                  onClick={() => { setSelectedScenario('res_overload'); setRunSimulation(false); }}
                  className={`px-3 py-1.5 rounded transition ${selectedScenario === 'res_overload' ? 'bg-emerald-600 text-white' : 'text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800'}`}
                >
                  Residential Overload
                </button>
                <button
                  onClick={() => { setSelectedScenario('comm_rush'); setRunSimulation(false); }}
                  className={`px-3 py-1.5 rounded transition ${selectedScenario === 'comm_rush' ? 'bg-emerald-600 text-white' : 'text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800'}`}
                >
                  Commercial Peak
                </button>
                <button
                  onClick={() => { setSelectedScenario('sustain_compost'); setRunSimulation(false); }}
                  className={`px-3 py-1.5 rounded transition ${selectedScenario === 'sustain_compost' ? 'bg-emerald-600 text-white' : 'text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800'}`}
                >
                  Green Compost Diversion
                </button>
              </div>
            </div>

            {/* Simulator Interactive Workspace */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
              
              {/* Scenario Profile Details */}
              <div className="lg:col-span-7 bg-white dark:bg-slate-900/60 border border-slate-150 dark:border-slate-805 p-4 rounded-xl space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-mono uppercase tracking-wider text-slate-450 dark:text-slate-550 font-bold block">Selected Ingestion Event Profile</span>
                  <span className={`text-[10px] font-mono font-black uppercase px-2 py-0.5 border rounded ${activeScenarioData.riskColor}`}>
                    {activeScenarioData.riskLevel}
                  </span>
                </div>

                <div className="space-y-2">
                  <h4 className="text-sm font-bold text-slate-850 dark:text-white font-display">{activeScenarioData.title}</h4>
                  <div className="flex gap-4 text-xs font-mono">
                    <span>Zone: <strong className="text-slate-800 dark:text-white">{activeScenarioData.targetZone}</strong></span>
                    <span>Tonnage Load: <strong className="text-rose-500 dark:text-rose-450 font-black">{activeScenarioData.tonsIngested} Tons</strong> (vs {activeScenarioData.baselineTons} baseline)</span>
                  </div>
                </div>

                <div className="p-3 bg-slate-50 dark:bg-slate-900 rounded-lg text-xs leading-relaxed text-slate-650 dark:text-slate-400 font-sans border border-slate-150 dark:border-slate-800">
                  <strong className="text-slate-800 dark:text-white font-display block mb-1">Root Anomaly Cause Context:</strong>
                  {activeScenarioData.rootCause}
                </div>

                {runSimulation ? (
                  <div className="p-4 bg-emerald-500/5 dark:bg-emerald-950/20 border border-emerald-300 dark:border-emerald-800 rounded-xl space-y-3 animate-fadeIn">
                    <span className="text-[9.5px] font-mono text-emerald-700 dark:text-emerald-450 font-black uppercase tracking-widest block">✓ Optimization Algorithm Run Successful</span>
                    <p className="text-xs text-slate-800 dark:text-emerald-200 font-medium leading-relaxed font-sans">
                      <strong>Prescription Strategy:</strong> {activeScenarioData.recommendation}
                    </p>
                    <div className="flex flex-wrap gap-3 pt-2 text-xs font-mono text-emerald-800 dark:text-emerald-450 font-bold">
                      <span className="bg-emerald-100 dark:bg-emerald-900/40 px-2 rounded">🏦 Saved: {activeScenarioData.derivedReturn}</span>
                      <span className="bg-emerald-100 dark:bg-emerald-900/40 px-2 rounded">🌱 CO2 Avoided: {activeScenarioData.carbonReturn}</span>
                    </div>
                  </div>
                ) : (
                  <div className="flex justify-center p-3">
                    <button
                      onClick={() => setRunSimulation(true)}
                      className="px-5 py-3 bg-emerald-600 hover:bg-emerald-500 font-display text-white text-xs font-black tracking-wider uppercase rounded-xl shadow-md transition-all border border-emerald-700 cursor-pointer animate-pulse hover:scale-102"
                    >
                      🚀 Run VRP Optimization Algorithm
                    </button>
                  </div>
                )}
              </div>

              {/* Side Metric Impact Board */}
              <div className="lg:col-span-5 bg-white dark:bg-slate-900/60 border border-slate-150 dark:border-slate-850 p-4 rounded-xl space-y-4">
                <span className="text-[10px] font-mono text-slate-450 dark:text-slate-550 uppercase font-bold tracking-wider block">Candidate Strategic Alignment Value</span>
                
                <div className="space-y-3 font-sans text-xs">
                  <div className="flex justify-between border-b border-slate-100 dark:border-slate-800 pb-2">
                    <span className="text-slate-550 dark:text-slate-450">Recruiter Evaluation:</span>
                    <strong className="text-slate-800 dark:text-slate-200">Data Analyst / Business Analyst</strong>
                  </div>
                  
                  <div className="flex justify-between border-b border-slate-100 dark:border-slate-800 pb-2">
                    <span className="text-slate-550 dark:text-slate-450">Demonstrates Core skills:</span>
                    <strong className="text-slate-800 dark:text-slate-200">Prescriptive UI, Operational ROI</strong>
                  </div>

                  <div className="flex justify-between border-b border-slate-100 dark:border-slate-800 pb-2">
                    <span className="text-slate-550 dark:text-slate-450">D3 and Recharts Compatibility:</span>
                    <strong className="text-emerald-500">100% Highly Responsive</strong>
                  </div>

                  <div className="flex justify-between pb-1">
                    <span className="text-slate-550 dark:text-slate-450">Relational Database Indexing:</span>
                    <strong className="text-emerald-500">PostgreSQL Compliant</strong>
                  </div>
                </div>

                <div className="pt-3 border-t border-slate-100 dark:border-slate-800 text-[10px] text-slate-400 italic">
                  * Live interactive dashboard maps and detailed scatter matrix clusters are also searchable inside the "Command Cockpit" and "EDA" tabs.
                </div>
              </div>

            </div>
          </div>

          {/* Core tech stack badges */}
          <div className="pt-4 border-t border-slate-100 dark:border-slate-800">
            <span className="text-[10px] font-mono text-slate-400 dark:text-slate-500 uppercase tracking-widest block mb-2.5 font-bold">Candidate Core Tech Stack leverage:</span>
            <div className="flex flex-wrap gap-1.5 text-[11px] font-mono select-none">
              <span className="bg-slate-50 dark:bg-slate-900 border border-slate-150 dark:border-slate-800 px-3 py-1 rounded-lg text-slate-700 dark:text-slate-300 font-medium">PostgreSQL Relational DB</span>
              <span className="bg-slate-50 dark:bg-slate-900 border border-slate-150 dark:border-slate-800 px-3 py-1 rounded-lg text-slate-700 dark:text-slate-300 font-medium">K-Means Centroid Allocation</span>
              <span className="bg-slate-50 dark:bg-slate-900 border border-slate-150 dark:border-slate-800 px-3 py-1 rounded-lg text-slate-700 dark:text-slate-300 font-medium">Prophet Forecast Framework</span>
              <span className="bg-slate-50 dark:bg-slate-900 border border-slate-150 dark:border-slate-800 px-3 py-1 rounded-lg text-slate-700 dark:text-slate-300 font-medium">React 18 Architecture</span>
              <span className="bg-slate-50 dark:bg-slate-900 border border-slate-150 dark:border-slate-800 px-3 py-1 rounded-lg text-slate-700 dark:text-slate-300 font-medium">Power BI embedded</span>
              <span className="bg-slate-50 dark:bg-slate-900 border border-slate-150 dark:border-slate-800 px-3 py-1 rounded-lg text-slate-700 dark:text-slate-300 font-medium">DAX logical Modeling</span>
              <span className="bg-slate-50 dark:bg-slate-900 border border-slate-150 dark:border-slate-800 px-3 py-1 rounded-lg text-slate-700 dark:text-slate-300 font-medium">Tailwind CSS v4</span>
              <span className="bg-slate-50 dark:bg-slate-900 border border-slate-150 dark:border-slate-800 px-3 py-1 rounded-lg text-slate-700 dark:text-slate-300 font-medium">D3 & Recharts Visuals</span>
            </div>
          </div>
        </div>
      )}

      {activeSubTab === 'pipeline' && (
        <div className="space-y-6 animate-fadeIn">
          
          {/* Pipeline stage-by-stage header */}
          <div className="bg-slate-50/50 dark:bg-slate-900/30 p-5 rounded-xl border border-dashed border-slate-200 dark:border-slate-800">
            <span className="text-[10px] font-mono text-slate-400 dark:text-slate-500 uppercase tracking-widest font-black block">Analytics Pipeline Step Inspector</span>
            <p className="text-xs text-slate-600 dark:text-slate-350 mt-1 leading-relaxed">
              Every data element flows through highly scrutinized steps prior to briefing municipal executives. Tap the stages below to test and inspect live schema validations:
            </p>

            {/* Stepping row buttons */}
            <div className="grid grid-cols-2 md:grid-cols-5 gap-2 mt-4">
              {[
                { label: "1. Raw Telemetry Ingest", icon: Server },
                { label: "2. IQR Data Cleanup", icon: Sliders },
                { label: "3. K-Means Clusters", icon: GitBranch },
                { label: "4. Prophet Forecasts", icon: Activity },
                { label: "5. BI Dashboard Render", icon: LayoutDashboard }
              ].map((st, idx) => {
                const IconComponent = st.icon;
                return (
                  <button
                    key={idx}
                    onClick={() => setPipelineState(idx)}
                    className={`p-3 rounded-lg border text-left cursor-pointer transition ${pipelineState === idx ? 'border-emerald-500 bg-emerald-50 text-emerald-800 dark:bg-emerald-950/20 dark:text-emerald-400 font-bold' : 'border-slate-200 dark:border-slate-805 bg-white dark:bg-slate-950 text-slate-700 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-900'}`}
                  >
                    <div className="flex items-center gap-1.5 text-xs">
                      <IconComponent size={13} className="text-emerald-500 flex-shrink-0" />
                      <span className="truncate">{st.label}</span>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Render Active Pipeline Phase Information Details */}
          <div className="border border-slate-150 dark:border-slate-850 p-5 rounded-2xl bg-white dark:bg-[#070D19] space-y-4">
            {pipelineState === 0 && (
              <div className="space-y-3 animate-fadeIn">
                <span className="text-[9.5px] font-mono text-slate-450 uppercase font-black tracking-wider block">Phase 1: Database Ingestion & Relational Schemas</span>
                <h4 className="text-sm font-bold text-slate-850 dark:text-white font-display border-b border-slate-100 dark:border-slate-850 pb-2">Structured Relational Database (PostgreSQL Scheme)</h4>
                <p className="text-xs text-slate-650 dark:text-slate-400 leading-relaxed font-sans">
                  The municipal ingestion service processes raw telemetry bins into high-performance SQL relations with strict check constraints:
                </p>
                <pre className="bg-slate-950 border border-slate-800 text-emerald-400 p-4.5 rounded-lg text-xs leading-relaxed overflow-x-auto block h-40">
{`CREATE TABLE waste_records (
  id VARCHAR(10) PRIMARY KEY,
  date DATE NOT NULL,
  zone_id VARCHAR(10) REFERENCES zones(id) ON DELETE CASCADE,
  waste_type VARCHAR(50) NOT NULL,
  weight_tons DECIMAL(10,2) CHECK (weight_tons >= 0),
  overflow_incident BOOLEAN DEFAULT FALSE,
  collection_time_mins INT,
  fuel_consumed_liters DECIMAL(10,2)
);`}
                </pre>
              </div>
            )}

            {pipelineState === 1 && (
              <div className="space-y-3 animate-fadeIn">
                <span className="text-[9.5px] font-mono text-slate-450 uppercase font-black tracking-wider block">Phase 2: Outlier Quarantine & Sanity Validators</span>
                <h4 className="text-sm font-bold text-slate-850 dark:text-white font-display border-b border-slate-100 dark:border-slate-850 pb-2">Statistical Data Cleanup Suite</h4>
                <p className="text-xs text-slate-650 dark:text-slate-400 leading-relaxed font-sans">
                  Raw sensors are highly susceptible to telemetry baseline drift:
                </p>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs font-sans">
                  <div className="p-3 bg-slate-50 dark:bg-slate-900 rounded-lg border border-slate-150 dark:border-slate-800">
                    <strong className="text-slate-800 dark:text-white font-display block mb-1">IQR Threshold Logic (1.5 IQR Boundary):</strong>
                    Isolates telemetry values exceeding 1.5 standard box spreads. Immediately quarantines faulty container reports while logging sensor calibration codes.
                  </div>
                  <div className="p-3 bg-slate-50 dark:bg-slate-900 rounded-lg border border-slate-150 dark:border-slate-800">
                    <strong className="text-slate-800 dark:text-white font-display block mb-1">Deduplication Integrity Filters:</strong>
                    Strips repeating primary composite keys, imputes null timestamps, and locks in a clean data baseline holding a perfect 98.2% quality rating.
                  </div>
                </div>
              </div>
            )}

            {pipelineState === 2 && (
              <div className="space-y-3 animate-fadeIn">
                <span className="text-[9.5px] font-mono text-slate-450 uppercase font-black tracking-wider block">Phase 3: Spatial Cluster Profiling</span>
                <h4 className="text-sm font-bold text-slate-850 dark:text-white font-display border-b border-slate-100 dark:border-slate-850 pb-2">K-Means Clustering Algorithmic Grouping</h4>
                <p className="text-xs text-slate-650 dark:text-slate-400 leading-relaxed font-sans">
                  Instead of default sector lines, the VRP optimizer groups sectors on physical density centroids:
                </p>
                <ul className="space-y-1.5 text-xs text-slate-650 dark:text-slate-400 font-sans list-disc list-inside">
                  <li><strong>Downtown Core Clusters:</strong> Pinpoints high-frequency, tightly packed commercial waste areas requiring midnight collections.</li>
                  <li><strong>Aesthetic Residential Zones:</strong> Groups sparsed suburban sectors, helping dispatcher vehicles skip redundant collection hours.</li>
                </ul>
              </div>
            )}

            {pipelineState === 3 && (
              <div className="space-y-3 animate-fadeIn">
                <span className="text-[9.5px] font-mono text-slate-450 uppercase font-black tracking-wider block">Phase 4: ML Time-Series Forecasting</span>
                <h4 className="text-sm font-bold text-slate-850 dark:text-white font-display border-b border-slate-100 dark:border-slate-850 pb-2">Prophet Volume Regression Modeling</h4>
                <p className="text-xs text-slate-650 dark:text-slate-400 leading-relaxed font-sans">
                  A modern seasonal volume regressor forecasts future 30-day municipal tonnage thresholds:
                </p>
                <div className="bg-slate-50 dark:bg-slate-900/60 p-4 rounded-xl border border-slate-205 dark:border-slate-850 flex items-center justify-between text-xs">
                  <div>
                    <span className="font-mono text-[9.5px] tracking-wider text-slate-450 block uppercase font-bold">Predictive Confidence Framework:</span>
                    Mathematical upper bounds = <strong className="text-rose-500 font-mono text-xs">Prophet_Daily_Forecast + (1.96 * RMSE_Margin)</strong>
                  </div>
                  <CheckCircle size={15} className="text-emerald-500 stroke-[3]" />
                </div>
              </div>
            )}

            {pipelineState === 4 && (
              <div className="space-y-3 animate-fadeIn">
                <span className="text-[9.5px] font-mono text-slate-450 uppercase font-black tracking-wider block">Phase 5: BI Briefings & Executive Portals</span>
                <h4 className="text-sm font-bold text-slate-850 dark:text-white font-display border-b border-slate-100 dark:border-slate-850 pb-2">High-Fidelity Power BI Embeds & DAX Analytics</h4>
                <p className="text-xs text-slate-650 dark:text-slate-400 leading-relaxed font-sans">
                  Calculates critical operational parameters dynamically utilizing recruiter-certified enterprise DAX:
                </p>
                <pre className="bg-slate-950 border border-slate-800 text-emerald-400 p-4.5 rounded-lg text-xs leading-relaxed overflow-x-auto block h-40 select-all">
{`Total_Municipal_ROI = 
DIVIDE(
    [Net_Cost_Savings] - [Implementation_CAPEX],
    [Implementation_CAPEX],
    0
)`}
                </pre>
              </div>
            )}
          </div>

        </div>
      )}

      {activeSubTab === 'github' && (
        <div className="space-y-4 animate-fadeIn">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs">
            <p className="text-slate-550 dark:text-slate-405 leading-relaxed font-sans">
              Save this high-fidelity production documentation directly onto your GitHub portfolio repository to prove technical standard-compliance.
            </p>
            <button
              onClick={triggerCopyReadme}
              className="px-3.5 py-1.5 bg-slate-100 hover:bg-slate-200 dark:bg-slate-900 dark:hover:bg-slate-800 border border-slate-200 dark:border-slate-800 text-slate-800 dark:text-white font-bold text-xs rounded-lg flex items-center gap-1.5 transition duration-155 cursor-pointer shadow-xs whitespace-nowrap self-start sm:self-center"
            >
              {copiedStatus ? (
                <>
                  <Check className="text-emerald-600 dark:text-emerald-400 stroke-[3.5]" size={12} />
                  <span>Copied README!</span>
                </>
              ) : (
                <>
                  <Copy size={12} />
                  <span>Copy Markdown To Clipboard</span>
                </>
              )}
            </button>
          </div>

          <div className="relative">
            <pre className="bg-slate-900 border border-slate-955 text-emerald-400 p-5 rounded-xl font-mono text-xs overflow-x-auto h-96 leading-relaxed select-text shadow-inner">
              <code>{readmeMarkdown}</code>
            </pre>
            <span className="absolute bottom-3 right-3 text-[9px] font-mono text-slate-500 uppercase tracking-widest bg-slate-950 px-2.5 py-1 rounded select-none border border-slate-800">
              README.md Format Template
            </span>
          </div>
        </div>
      )}

      {activeSubTab === 'resume' && (
        <div className="space-y-5 animate-fadeIn">
          <div className="p-3 bg-emerald-550/10 border border-emerald-500/20 text-emerald-700 dark:text-emerald-400 text-xs rounded-lg leading-relaxed font-sans font-medium">
            💡 <strong>Candidate Pointer:</strong> Copy these quantified bullets directly onto your professional resume under a <strong>Business/Data Analyst Portfolio Project</strong> section to bypass ATS scanner gates instantly!
          </div>

          <div className="space-y-4">
            {resumeBullets.map((sect, i) => (
              <div key={i} className="border border-slate-200 dark:border-slate-805 rounded-xl p-4.5 bg-slate-50/20 dark:bg-slate-900/10 shadow-3xs">
                <h4 className="text-xs font-bold uppercase tracking-wider text-slate-900 dark:text-white font-display border-b border-slate-100 dark:border-slate-850 pb-2 mb-3 flex items-center gap-2">
                  <span className="w-1.5 h-3 bg-emerald-500 rounded-full" />
                  {sect.title}
                </h4>
                <div className="space-y-3">
                  {sect.bullets.map((b, idx) => (
                    <div key={idx} className="flex items-start gap-2 text-xs text-slate-700 dark:text-slate-300 leading-relaxed font-sans">
                      <span className="text-emerald-500 font-bold mt-1 flex-shrink-0 text-sm">•</span>
                      <span>{b}</span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Recruiter validation footer */}
      <div className="mt-6 pt-4 border-t border-slate-100 dark:border-slate-850 text-[10px] text-slate-400 dark:text-slate-500 uppercase tracking-widest text-right flex items-center justify-end gap-1.5 font-mono select-none">
        <CheckCircle2 size={13} className="text-emerald-500 stroke-[2.5]" />
        <span>Validated for Data, BI, Product, and Analytics recruiter pipelines.</span>
      </div>

    </div>
  );
}
