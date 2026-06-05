/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { 
  FileText, 
  HelpCircle, 
  DollarSign, 
  TrendingUp, 
  Layers, 
  Sparkles,
  ArrowRight,
  ShieldCheck,
  Check,
  Calendar,
  AlertOctagon,
  TrendingDown,
  Wand2
} from 'lucide-react';

export default function DataStorytellingModuleView() {
  const [activeStory, setActiveStory] = useState<'holiday-spike' | 'truck-surcharge' | 'compost-success'>('holiday-spike');

  const stories = {
    'holiday-spike': {
      title: "Story A: The Holiday Organic Waste Surge Anomaly",
      eventDate: "May 24-26, 2026 (Memorial Day Weekend)",
      keyStat: "Organics spiked by +42.8% in Zone Z01",
      whatHappened: {
        title: "What Happened",
        details: "An unprecedented influx of restaurant refuse in Downtown Core (Zone Z01) caused local smart compactors to hit 95% capacity off-schedule by midday Saturday. Telemetry alarms fired 14 discrete fill alerts across key high-density pedestrian lanes.",
        tag: "Tonnage Peak Anomalous Event",
        color: "from-rose-500/10 to-rose-500/5 text-rose-500 border-rose-500/25",
        icon: AlertOctagon
      },
      whyItHappened: {
        title: "Why It Happened",
        details: "A perfect convergence of warm weather, heavy local tourism, and restaurant inventory clearance. Holiday crew scheduling led to a 72-minute collection latency gap during peak commercial hours. The fixed-route sequence failed to adapt to historical holiday volume loading rates.",
        tag: "Scheduling Cascades Analysis",
        color: "from-blue-500/10 to-blue-500/5 text-blue-500 border-blue-500/25",
        icon: HelpCircle
      },
      businessImpact: {
        title: "Business Impact",
        details: "Widespread trash overflow spillages generated local resident complaints, triggered clean-up overtime (amounting to $1,420 USD extra payout), and required 3 emergency loader dispatches which increased average diesel fuel consumption per weight ton by 14.5%.",
        tag: "Quarterly Financial Overhead",
        color: "from-amber-500/10 to-amber-500/5 text-amber-500 border-amber-500/25",
        icon: DollarSign
      },
      recommendedActions: {
        title: "Recommended Actions",
        details: "Deploy predictive calendar scheduling to automatically prioritize Zone Z01 routes 24 hours prior to recognized national holidays. Transition collection hours from afternoon gridlock to nocturnal slots (10:00 PM - 5:00 AM) to utilize maximum truck payload capacity and avoid traffic idle costs.",
        tag: "Strategic Remediation Roadmap",
        color: "from-emerald-500/15 to-emerald-500/5 text-emerald-500 border-emerald-500/30",
        icon: Sparkles
      }
    },
    'truck-surcharge': {
      title: "Story B: Fleet Utilization & Fuel Cost Degradation",
      eventDate: "April 2026 Monthly Analysis",
      keyStat: "Truck T-102 fuel efficiency fell to 9.2 MPG",
      whatHappened: {
        title: "What Happened",
        details: "Fuel spend logs demonstrated a consistent cost escalation trend over 6 weeks. Truck T-102 registered high fuel intensity metrics ($187 USD logistics cost per weight ton collected) while executing suburban runs in Westside Suburbs (Zone Z03).",
        tag: "Vehicle Cost Spike",
        color: "from-rose-500/10 to-rose-500/5 text-rose-500 border-rose-500/25",
        icon: TrendingUp
      },
      whyItHappened: {
        title: "Why It Happened",
        details: "Westside Suburbs is a sparse residential zone that is currently assigned the same weekly vehicle fleet hours as dense commercial zones. Truck T-102 was driving long distances between dispersed collection slots while operating at a mere 40% cargo capacity.",
        tag: "Under-capacity Mileage Run",
        color: "from-blue-500/10 to-blue-500/5 text-blue-500 border-blue-500/25",
        icon: HelpCircle
      },
      businessImpact: {
        title: "Business Impact",
        details: "Saddled the municipal budget with an estimated $12,400 USD in unnecessary diesel consumption and route wear. Under-utilized loader operations increased overall carbon emissions by 4.2 Tons of CO2-eq without improving local trash collection compliance.",
        tag: "Operating Budget Leak",
        color: "from-amber-500/10 to-amber-500/5 text-amber-500 border-amber-500/25",
        icon: TrendingDown
      },
      recommendedActions: {
        title: "Recommended Actions",
        details: "Prune 2 weekly truck routes from Zone Z03 and reallocate those vehicles to the dense Industrial Park (Zone Z02). Consolidate suburban collections into a single weekly morning window to ensure that loaders operate above 85% full capacity, immediately recouping fuel overhead.",
        tag: "Fleet Capacity Optimization",
        color: "from-emerald-500/15 to-emerald-500/5 text-emerald-500 border-emerald-500/30",
        icon: Sparkles
      }
    },
    'compost-success': {
      title: "Story C: Organics Diversion & Environmental Offset",
      eventDate: "March 1 - May 31, 2026 Quarter Pilot",
      keyStat: "36.8 Tons CO₂ Carbon Abated",
      whatHappened: {
        title: "What Happened",
        details: "Local neighborhood community green composting programs yielded a major surge in organic waste diversion rates. Residential organic cardboard separation rates improved from a baseline of 24% to an all-time pilot record of 42.8% by week 10.",
        tag: "Circular Recovery Milestone",
        color: "from-emerald-500/10 to-emerald-500/5 text-emerald-500 border-emerald-500/25",
        icon: Layers
      },
      whyItHappened: {
        title: "Why It Happened",
        details: "Dedicated public educational outreach campaigns combined with the distribution of color-coded compost collection bins. Local municipal crews prioritized collection time SLAs for green slots, ensuring prompt compost facility turnovers with zero decay bottlenecks.",
        tag: "Outreach & Priority Slicers",
        color: "from-blue-500/10 to-blue-500/5 text-blue-500 border-blue-500/25",
        icon: HelpCircle
      },
      businessImpact: {
        title: "Business Impact",
        details: "Diverted massive loads from standard landfills, generating over 36.8 Tons of certified carbon offset credits. This saved the municipal system $48,350 USD in potential tipping surcharges, boosting the city's smart green rating index to the highest tier.",
        tag: "Environmental Credit Return",
        color: "from-amber-500/10 to-amber-500/5 text-amber-500 border-amber-500/25",
        icon: DollarSign
      },
      recommendedActions: {
        title: "Recommended Actions",
        details: "Scale the organic separation model from residential zones to include industrial cafes and commercial dining districts. Standardize color-coded, solar-press compactors to lock in composting hygiene and establish a long-term municipal green baseline portfolio.",
        tag: "Scalability Directive",
        color: "from-emerald-500/20 to-emerald-600/10 text-emerald-600 dark:text-emerald-400 border-emerald-500/40",
        icon: Wand2
      }
    }
  };

  const story = stories[activeStory];

  return (
    <div className="space-y-6 font-sans">
      
      {/* Narrative Scenario selector dropdown & header */}
      <div className="bg-white dark:bg-[#0F172A] border border-slate-150 dark:border-slate-850 rounded-2xl p-6 shadow-xs">
        <div className="flex flex-col xl:flex-row items-start xl:items-center justify-between border-b border-slate-100 dark:border-slate-800 pb-5 mb-6 gap-4">
          <div>
            <h2 className="text-base font-extrabold font-display tracking-tight text-slate-900 dark:text-white flex items-center gap-2">
              <FileText className="text-emerald-500" size={18} />
              Executive Data Storytelling Module
            </h2>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
              Interactive scenario narratives translating raw telemetry variables into high-level strategic business outcomes.
            </p>
          </div>
          
          <div className="flex flex-wrap bg-slate-50 dark:bg-slate-900/60 p-1 rounded-xl border border-slate-150 dark:border-slate-800 text-xs font-semibold gap-1">
            <button
              onClick={() => setActiveStory('holiday-spike')}
              className={`px-3.5 py-2 rounded-lg transition-all duration-200 cursor-pointer ${activeStory === 'holiday-spike' ? 'bg-emerald-600 text-white shadow-xs' : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800/60'}`}
            >
              Story A: Holiday Spike
            </button>
            <button
              onClick={() => setActiveStory('truck-surcharge')}
              className={`px-3.5 py-2 rounded-lg transition-all duration-200 cursor-pointer ${activeStory === 'truck-surcharge' ? 'bg-emerald-600 text-white shadow-xs' : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800/60'}`}
            >
              Story B: Fleet Surcharges
            </button>
            <button
              onClick={() => setActiveStory('compost-success')}
              className={`px-3.5 py-2 rounded-lg transition-all duration-200 cursor-pointer ${activeStory === 'compost-success' ? 'bg-emerald-600 text-white shadow-xs' : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800/60'}`}
            >
              Story C: Sustainability Offsets
            </button>
          </div>
        </div>

        {/* Current story metadata title card */}
        <div className="bg-slate-50/50 dark:bg-slate-900/40 p-4 rounded-xl border border-slate-150 dark:border-slate-800/80 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3.5">
          <div className="flex items-center gap-3">
            <div className="p-2.5 bg-emerald-500/10 rounded-xl text-emerald-600 dark:text-emerald-400">
              <Calendar size={18} />
            </div>
            <div>
              <span className="text-[9px] font-mono font-extrabold uppercase tracking-widest text-slate-400 dark:text-slate-500 block">Active Stakeholder Story File</span>
              <h4 className="text-sm font-bold text-slate-850 dark:text-white font-display mt-0.5">{story.title}</h4>
              <span className="text-xs text-slate-500 dark:text-slate-400 font-medium">{story.eventDate}</span>
            </div>
          </div>
          <span className="text-[10px] font-mono font-black text-emerald-700 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-950/40 px-3 py-1.5 rounded-lg border border-emerald-100 dark:border-emerald-900/40 shadow-2xs">
            {story.keyStat}
          </span>
        </div>

        {/* STORY CARDS DECK (The 4 elements step sequence) */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mt-6">
          
          {/* Card 1: What Happened */}
          {(() => {
            const IconComponent = story.whatHappened.icon;
            return (
              <div className="border border-slate-150 dark:border-slate-850/80 rounded-xl p-4 flex flex-col justify-between hover:border-slate-300 dark:hover:border-slate-700 hover:shadow-xs transition duration-200 bg-white dark:bg-slate-900/30">
                <div>
                  <div className="flex items-center justify-between mb-3.5">
                    <div className="flex items-center gap-1.5">
                      <span className="w-5 h-5 rounded-lg bg-slate-100 dark:bg-slate-800 flex items-center justify-center text-slate-650 dark:text-slate-350 font-mono text-[9px] font-extrabold border border-slate-205 dark:border-slate-700">1</span>
                      <span className="text-xs font-black uppercase tracking-wider text-slate-700 dark:text-slate-300 font-display">{story.whatHappened.title}</span>
                    </div>
                    <div className={`p-1.5 rounded-lg bg-rose-500/10 text-rose-500 border border-rose-500/20`}>
                      <IconComponent size={14} />
                    </div>
                  </div>
                  <p className="text-xs text-slate-600 dark:text-slate-350 leading-relaxed font-sans">{story.whatHappened.details}</p>
                </div>
                <div className="mt-4 pt-3 border-t border-slate-100 dark:border-slate-800/80 text-[10px] font-mono text-slate-400 dark:text-slate-500 uppercase font-black tracking-wider">
                  {story.whatHappened.tag}
                </div>
              </div>
            );
          })()}

          {/* Card 2: Why It Happened */}
          {(() => {
            const IconComponent = story.whyItHappened.icon;
            return (
              <div className="border border-slate-150 dark:border-slate-850/80 rounded-xl p-4 flex flex-col justify-between hover:border-slate-300 dark:hover:border-slate-700 hover:shadow-xs transition duration-200 bg-white dark:bg-slate-900/30">
                <div>
                  <div className="flex items-center justify-between mb-3.5">
                    <div className="flex items-center gap-1.5">
                      <span className="w-5 h-5 rounded-lg bg-slate-100 dark:bg-slate-800 flex items-center justify-center text-slate-650 dark:text-slate-350 font-mono text-[9px] font-extrabold border border-slate-205 dark:border-slate-700">2</span>
                      <span className="text-xs font-black uppercase tracking-wider text-slate-700 dark:text-slate-300 font-display">{story.whyItHappened.title}</span>
                    </div>
                    <div className={`p-1.5 rounded-lg bg-blue-500/10 text-blue-500 border border-blue-500/20`}>
                      <IconComponent size={14} />
                    </div>
                  </div>
                  <p className="text-xs text-slate-600 dark:text-slate-350 leading-relaxed font-sans">{story.whyItHappened.details}</p>
                </div>
                <div className="mt-4 pt-3 border-t border-slate-100 dark:border-slate-800/80 text-[10px] font-mono text-slate-400 dark:text-slate-500 uppercase font-black tracking-wider">
                  {story.whyItHappened.tag}
                </div>
              </div>
            );
          })()}

          {/* Card 3: Business Impact */}
          {(() => {
            const IconComponent = story.businessImpact.icon;
            return (
              <div className="border border-slate-150 dark:border-slate-850/80 rounded-xl p-4 flex flex-col justify-between hover:border-slate-300 dark:hover:border-slate-700 hover:shadow-xs transition duration-200 bg-white dark:bg-slate-900/30">
                <div>
                  <div className="flex items-center justify-between mb-3.5">
                    <div className="flex items-center gap-1.5">
                      <span className="w-5 h-5 rounded-lg bg-slate-100 dark:bg-slate-800 flex items-center justify-center text-slate-650 dark:text-slate-350 font-mono text-[9px] font-extrabold border border-slate-205 dark:border-slate-700">3</span>
                      <span className="text-xs font-black uppercase tracking-wider text-slate-700 dark:text-slate-300 font-display">{story.businessImpact.title}</span>
                    </div>
                    <div className={`p-1.5 rounded-lg bg-amber-500/10 text-amber-500 border border-amber-500/20`}>
                      <IconComponent size={14} />
                    </div>
                  </div>
                  <p className="text-xs text-slate-600 dark:text-slate-350 leading-relaxed font-sans">{story.businessImpact.details}</p>
                </div>
                <div className="mt-4 pt-3 border-t border-slate-100 dark:border-slate-800/80 text-[10px] font-mono text-slate-400 dark:text-slate-500 uppercase font-black tracking-wider">
                  {story.businessImpact.tag}
                </div>
              </div>
            );
          })()}

          {/* Card 4: Recommended Actions */}
          {(() => {
            const IconComponent = story.recommendedActions.icon;
            return (
              <div className="border border-emerald-200 dark:border-emerald-900/60 bg-gradient-to-br from-emerald-500/5 to-emerald-500/0 rounded-xl p-4 flex flex-col justify-between transition duration-250 shadow-2xs">
                <div>
                  <div className="flex items-center justify-between mb-3.5">
                    <div className="flex items-center gap-1.5">
                      <span className="w-5 h-5 rounded-lg bg-emerald-100 dark:bg-emerald-950/60 text-emerald-800 dark:text-emerald-300 flex items-center justify-center font-mono text-[9px] font-black border border-emerald-200 dark:border-emerald-900/40">4</span>
                      <span className="text-xs font-black uppercase tracking-wider text-emerald-850 dark:text-emerald-300 font-display">{story.recommendedActions.title}</span>
                    </div>
                    <div className={`p-1.5 rounded-lg bg-emerald-550/15 text-emerald-600 dark:text-emerald-400 border border-emerald-500/20`}>
                      <IconComponent size={14} />
                    </div>
                  </div>
                  <p className="text-xs text-slate-700 dark:text-slate-300 leading-relaxed font-sans font-medium">{story.recommendedActions.details}</p>
                </div>
                <div className="mt-4 pt-3 border-t border-emerald-150 dark:border-emerald-900/40 text-[10px] font-mono text-emerald-700 dark:text-emerald-400 uppercase font-black tracking-wider flex items-center justify-between">
                  <span>{story.recommendedActions.tag}</span>
                  <Check size={11} className="text-emerald-600 dark:text-emerald-400 stroke-[3.5]" />
                </div>
              </div>
            );
          })()}

        </div>

        <div className="mt-6 pt-4 border-t border-slate-100 dark:border-slate-800/80 text-[10px] text-slate-405 dark:text-slate-500 font-mono text-right uppercase tracking-wider flex items-center justify-end gap-1.5 select-none">
          <ShieldCheck size={13} className="text-emerald-500" />
          <span>Validated for Executive municipal briefing sessions. Story records secured.</span>
        </div>
      </div>
    </div>
  );
}
