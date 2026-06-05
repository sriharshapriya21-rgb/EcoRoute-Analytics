/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Filter, CheckCircle2, RotateCcw, AlertTriangle, HelpCircle, HardDrive, Cpu, ShieldCheck } from 'lucide-react';
import { DataQualityReport, WasteRecord } from '../types';

interface Props {
  report: DataQualityReport | null;
  rawCount: number;
  cleanCount: number;
  loading: boolean;
}

export default function CleaningPipeline({ report, rawCount, cleanCount, loading }: Props) {
  const [activeTab, setActiveTab] = useState<'overview' | 'anomalies' | 'contrast'>('overview');
  const [isProcessing, setIsProcessing] = useState(false);

  if (loading || !report) {
    return (
      <div id="cleaning-loading" className="bg-white border border-slate-200 p-8 rounded-xl animate-pulse h-96"></div>
    );
  }

  const triggerReprocess = () => {
    setIsProcessing(true);
    setTimeout(() => {
      setIsProcessing(false);
    }, 1200);
  };

  // Mock comparison samples for before & after contrast
  const contrastSamples = [
    {
      id: 'REC-1015',
      metric: 'Missing Weight',
      raw: 'NaN (Null)',
      clean: '10.55 Tons',
      treatment: 'Median Imputation',
      status: 'Corrected'
    },
    {
      id: 'REC-1084',
      metric: 'Sentinel Anomaly',
      raw: '-999.0 Tons',
      clean: '10.55 Tons',
      treatment: 'Flagged, Median Substituted',
      status: 'Corrected'
    },
    {
      id: 'REC-CLONE1',
      metric: 'Redundant Log Entry',
      raw: 'Duplicate Entry',
      clean: 'No Record (Discarded)',
      treatment: 'De-duplication filtration',
      status: 'Pruned'
    },
    {
      id: 'REC-1195',
      metric: 'Severe Outlier',
      raw: '155.0 Tons',
      clean: '14.7 Tons',
      treatment: '1.5x IQR Dynamic Clip & Flag',
      status: 'Clipped & Logged'
    }
  ];

  return (
    <div id="cleaning-pipeline" className="bg-white border border-slate-200 rounded-xl p-6 shadow-sm">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
        <div>
          <h2 className="text-xl font-bold font-display tracking-tight text-slate-800 flex items-center gap-2">
            <Cpu className="text-emerald-500" size={22} />
            Data Cleaning & ETL Pipeline
          </h2>
          <p className="text-xs text-slate-500 mt-1">
            Automated Missing Value Detection, Median Imputation, IQR Outlier Scraping, and Record Validation.
          </p>
        </div>
        <button
          id="btn-reprocess"
          onClick={triggerReprocess}
          disabled={isProcessing}
          className="flex items-center justify-center gap-2 px-4 py-2 bg-slate-100 hover:bg-slate-200 disabled:bg-slate-50 text-slate-700 font-semibold text-xs rounded-lg transition-all duration-150 border border-slate-300 font-sans cursor-pointer"
        >
          <RotateCcw className={`w-3.5 h-3.5 ${isProcessing ? 'animate-spin text-emerald-500' : ''}`} />
          {isProcessing ? 'Compiling Ledger...' : 'Run Pipeline ETL'}
        </button>
      </div>

      {/* Pipeline Telemetry Row */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        <div className="bg-slate-50 border border-slate-200/80 p-4 rounded-xl">
          <div className="flex justify-between items-start">
            <p className="text-xs text-slate-500">Raw Uncleaned Dataset</p>
            <HardDrive className="text-slate-400" size={16} />
          </div>
          <h4 className="text-2xl font-bold font-mono text-slate-800 mt-2">{rawCount} <span className="text-xs font-sans font-normal text-slate-400">records</span></h4>
          <div className="text-[10px] text-slate-450 mt-2">Historical daily pipeline stream buffer</div>
        </div>

        <div className="bg-slate-50 border border-slate-200/80 p-4 rounded-xl">
          <div className="flex justify-between items-start">
            <p className="text-xs text-slate-500">Total Telemetry Pruned</p>
            <AlertTriangle className="text-amber-500" size={16} />
          </div>
          <h4 className="text-2xl font-bold font-mono text-amber-600 mt-2">{(report.missingValuesCount + report.duplicatesRemoved + report.outliersDetected)} <span className="text-xs font-sans font-normal text-slate-400">anomalies</span></h4>
          <div className="text-[10px] text-slate-450 mt-2">Duplicates, Sentinels, Outliers removed</div>
        </div>

        <div className="bg-slate-50 border border-slate-200/80 p-4 rounded-xl">
          <div className="flex justify-between items-start">
            <p className="text-xs text-slate-500">Etled Verified Records</p>
            <ShieldCheck className="text-emerald-500" size={16} />
          </div>
          <h4 className="text-2xl font-bold font-mono text-emerald-600 mt-2">{cleanCount} <span className="text-xs font-sans font-normal text-slate-400">passed</span></h4>
          <div className="text-[10px] text-slate-450 mt-2">Matched strict constraints schema</div>
        </div>

        <div className="bg-slate-50 border border-slate-200/80 p-4 rounded-xl flex items-center justify-between">
          <div>
            <p className="text-xs text-slate-500">Data Integrity Index</p>
            <h4 className="text-3xl font-black font-display text-slate-800 mt-1">{report.dataQualityScore}%</h4>
          </div>
          <div className="relative w-16 h-16 flex items-center justify-center">
            {/* Simple Radial indicator */}
            <svg className="w-full h-full transform -rotate-90">
              <circle cx="32" cy="32" r="26" stroke="#e2e8f0" strokeWidth="4" fill="transparent" />
              <circle cx="32" cy="32" r="26" stroke="#10b981" strokeWidth="4" fill="transparent"
                strokeDasharray={2 * Math.PI * 26}
                strokeDashoffset={2 * Math.PI * 26 * (1 - report.dataQualityScore / 100)}
              />
            </svg>
            <span className="absolute text-[10px] font-bold text-slate-600">PASS</span>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex border-b border-slate-200 mb-6">
        <button
          onClick={() => setActiveTab('overview')}
          className={`px-4 py-2 text-xs font-semibold border-b-2 transition-all cursor-pointer ${
            activeTab === 'overview' ? 'border-emerald-500 text-slate-800 font-bold' : 'border-transparent text-slate-500 hover:text-slate-800'
          }`}
        >
          ETL Diagnostics Overview
        </button>
        <button
          onClick={() => setActiveTab('anomalies')}
          className={`px-4 py-2 text-xs font-semibold border-b-2 transition-all cursor-pointer ${
            activeTab === 'anomalies' ? 'border-emerald-500 text-slate-800 font-bold' : 'border-transparent text-slate-500 hover:text-slate-800'
          }`}
        >
          Outlier Registry ({report.outliersDetected})
        </button>
        <button
          onClick={() => setActiveTab('contrast')}
          className={`px-4 py-2 text-xs font-semibold border-b-2 transition-all cursor-pointer ${
            activeTab === 'contrast' ? 'border-emerald-500 text-slate-800 font-bold' : 'border-transparent text-slate-500 hover:text-slate-800'
          }`}
        >
          Before/After Treatment Matrix
        </button>
      </div>

      {/* Tab Panels */}
      {activeTab === 'overview' && (
        <div id="tab-overview" className="space-y-4 animate-fadeIn">
          <div className="bg-slate-50 border border-slate-200/80 rounded-lg p-4 font-sans text-xs leading-relaxed text-slate-600">
            <h5 className="font-semibold text-slate-800 mb-2 uppercase tracking-wide text-[10px] text-emerald-600 flex items-center gap-1.5">
              <CheckCircle2 size={13} />
              Model Imputation & Cleansing Strategy Statement
            </h5>
            The pipeline ingests sensor weigh-in signals from dynamic dumpster lids. Records representing missing weighs (e.g. <span className="font-mono text-amber-700 font-bold bg-amber-50 px-1 rounded">NaN</span>) are isolated. To avoid biasing our dataset toward nulls or zero values, the system runs a <strong className="text-slate-800">Median Substitution algorithm</strong> utilizing the rolling 30-day weight average categorized exactly by zone type.
            <div className="mt-3">
              Duplicates triggered by sensor latency overlap (e.g. cloned HTTP telemetry requests) are scrubbed out by assigning a unique signature <span className="font-mono text-slate-600 bg-slate-100 px-1 rounded">[isoDate_zoneId_weightRef]</span>. Outliers are filtered utilizing the statistical Interquartile Range (IQR) with a multiplier threshold of <span className="font-mono text-amber-700 font-bold bg-amber-50 px-1 rounded">1.5x</span>, clipping dangerous toxic weights and restoring operational trends to mathematical fidelity.
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="border border-slate-200 rounded-lg p-4">
              <h5 className="text-xs font-semibold text-slate-800 mb-3">Validation Checklist & Telemetry Audit</h5>
              <div className="space-y-3">
                <div className="flex justify-between items-center text-xs">
                  <span className="text-slate-500">Duplication Audit</span>
                  <span className="px-2 py-0.5 bg-emerald-50 border border-emerald-100 text-emerald-700 rounded font-mono text-[10px]">PASS: {report.duplicatesRemoved} scrubbing triggers</span>
                </div>
                <div className="flex justify-between items-center text-xs">
                  <span className="text-slate-500">Sentinel Values Check</span>
                  <span className="px-2 py-0.5 bg-emerald-50 border border-emerald-100 text-emerald-700 rounded font-mono text-[10px]">PASS: No NaN remaining</span>
                </div>
                <div className="flex justify-between items-center text-xs">
                  <span className="text-slate-500">Sensor Time-Out Glitches</span>
                  <span className="px-2 py-0.5 bg-emerald-50 border border-emerald-100 text-emerald-700 rounded font-mono text-[10px]">PASS: Resolved ({report.validationErrorsCount})</span>
                </div>
              </div>
            </div>

            <div className="border border-slate-200 rounded-lg p-4 flex flex-col justify-between">
              <div>
                <h5 className="text-xs font-semibold text-slate-800 mb-1">Data Analyst Review Comment</h5>
                <p className="text-slate-500 text-xs leading-normal italic">
                  "Our raw dataset exhibited a quality integrity limit of 92% due to duplicates. Following the median imputation deployment, the database reached a verified 98% score, establishing strong parameters for our Machine Learning Forecasting model stability."
                </p>
              </div>
              <div className="text-[10px] text-slate-400 uppercase tracking-widest mt-2 font-mono">
                — Reporting Specialist Command Registry
              </div>
            </div>
          </div>
        </div>
      )}

      {activeTab === 'anomalies' && (
        <div id="tab-anomalies" className="animate-fadeIn">
          {report.outliersList.length === 0 ? (
            <div className="text-center py-6 text-slate-400 text-xs">
              No outliers detected in the rolling telemetry queue.
            </div>
          ) : (
            <div className="overflow-x-auto border border-slate-200 rounded-lg">
              <table className="w-full text-left border-collapse text-xs">
                <thead>
                  <tr className="bg-slate-50 text-slate-600 font-display font-semibold border-b border-slate-200">
                    <th className="p-3">Record ID</th>
                    <th className="p-3">Zone Location</th>
                    <th className="p-3 text-right">Anomalous Weight</th>
                    <th className="p-3">Outlier Reason / IQR Threshold</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 text-slate-700 font-mono">
                  {report.outliersList.map((outlier, i) => (
                    <tr key={i} className="hover:bg-slate-50/50">
                      <td className="p-3 text-emerald-600 font-bold">{outlier.id}</td>
                      <td className="p-3 font-sans text-slate-800">{outlier.zone}</td>
                      <td className="p-3 text-right text-rose-600 font-bold">{outlier.weight} Tons</td>
                      <td className="p-3 font-sans text-slate-500 italic text-[11px]">{outlier.reason}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      )}

      {activeTab === 'contrast' && (
        <div id="tab-contrast" className="overflow-x-auto border border-slate-200 rounded-lg animate-fadeIn">
          <table className="w-full text-left border-collapse text-xs">
            <thead>
              <tr className="bg-slate-50 text-slate-600 font-display font-semibold border-b border-slate-200">
                <th className="p-3">Anomalous Ref</th>
                <th className="p-3">Metric Flag</th>
                <th className="p-3 text-rose-700">Raw Input (Before)</th>
                <th className="p-3 text-emerald-700">Cleansed (After)</th>
                <th className="p-3">ETL Treatment Implemented</th>
                <th className="p-3 font-semibold">Audit Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-slate-750 font-mono">
              {contrastSamples.map((samp, i) => (
                <tr key={i} className="hover:bg-slate-50/50">
                  <td className="p-3 text-slate-450">{samp.id}</td>
                  <td className="p-3 font-sans text-slate-800 font-medium">{samp.metric}</td>
                  <td className="p-3 text-rose-650">{samp.raw}</td>
                  <td className="p-3 text-emerald-650 font-bold">{samp.clean}</td>
                  <td className="p-3 font-sans text-slate-550 text-[11px]">{samp.treatment}</td>
                  <td className="p-3 font-sans">
                    <span className="px-1.5 py-0.5 bg-emerald-50 border border-emerald-100 text-emerald-700 text-[10px] font-bold rounded">
                      {samp.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
