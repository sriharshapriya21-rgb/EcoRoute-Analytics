/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { FileText, Download, Printer, CheckCircle, ShieldAlert, Sparkles, Scale } from 'lucide-react';
import { KPIMetrics } from '../types';

interface Props {
  metrics: KPIMetrics | null;
  loading: boolean;
}

export default function ReportExport({ metrics, loading }: Props) {
  const [downloadingCsv, setDownloadingCsv] = useState(false);
  const [reportType, setReportType] = useState<'executive' | 'monthly' | 'forecast'>('executive');

  const triggerDownloadCsv = async () => {
    setDownloadingCsv(true);
    try {
      window.open('/api/export-csv', '_blank');
    } catch (err) {
      console.error('Download failed', err);
    } finally {
      setTimeout(() => {
        setDownloadingCsv(false);
      }, 1000);
    }
  };

  const triggerPrint = () => {
    window.print();
  };

  if (loading || !metrics) {
    return (
      <div id="export-loading" className="bg-slate-900 border border-slate-800 p-8 rounded-xl h-96 animate-pulse"></div>
    );
  }

  return (
    <div id="report-hub" className="grid grid-cols-1 xl:grid-cols-3 gap-6 font-sans">
      {/* Exporter UI controls / Left 1 column */}
      <div className="bg-white border border-slate-200 p-5 rounded-xl shadow-sm flex flex-col justify-between">
        <div className="space-y-4">
          <div>
            <h3 className="text-lg font-bold font-display text-slate-800 flex items-center gap-2">
              <FileText className="text-emerald-500" size={18} />
              Operational Reports Hub
            </h3>
            <p className="text-xs text-slate-550 mt-1">
              Download complete raw tabular datasets into Excel/CSV or generate high-fidelity PDF printouts.
            </p>
          </div>

          {/* Report types selection */}
          <div className="space-y-2 pt-3 border-t border-slate-100 text-xs">
            <span className="text-slate-500 font-mono uppercase tracking-wider text-[10px] block">Select Report Template</span>
            <button
              onClick={() => setReportType('executive')}
              className={`w-full text-left p-3 rounded-lg border transition cursor-pointer flex justify-between items-center ${
                reportType === 'executive' ? 'border-emerald-500 bg-emerald-50/50 text-slate-800' : 'border-slate-200 bg-slate-50/50 text-slate-600 hover:text-slate-850 hover:border-slate-300'
              }`}
            >
              <div>
                <strong>Executive Summary Report</strong>
                <p className="text-[10px] text-slate-500 mt-0.5">High-level KPIs & Sustainability Scorecard</p>
              </div>
              <Printer size={14} className="text-slate-450" />
            </button>

            <button
              onClick={() => setReportType('monthly')}
              className={`w-full text-left p-3 rounded-lg border transition cursor-pointer flex justify-between items-center ${
                reportType === 'monthly' ? 'border-emerald-500 bg-emerald-50/50 text-slate-800' : 'border-slate-200 bg-slate-50/50 text-slate-600 hover:text-slate-850 hover:border-slate-300'
              }`}
            >
              <div>
                <strong>Monthly Performance Audits</strong>
                <p className="text-[10px] text-slate-500 mt-0.5">Weekly volume trends and delay statistics</p>
              </div>
              <Printer size={14} className="text-slate-450" />
            </button>

            <button
              onClick={() => setReportType('forecast')}
              className={`w-full text-left p-3 rounded-lg border transition cursor-pointer flex justify-between items-center ${
                reportType === 'forecast' ? 'border-emerald-500 bg-emerald-50/50 text-slate-800' : 'border-slate-200 bg-slate-50/50 text-slate-600 hover:text-slate-850 hover:border-slate-300'
              }`}
            >
              <div>
                <strong>Predictive Demand Report</strong>
                <p className="text-[10px] text-slate-500 mt-0.5">Time Series forecast confidence bound limits</p>
              </div>
              <Printer size={14} className="text-slate-450" />
            </button>
          </div>
        </div>

        {/* Buttons Deck */}
        <div className="space-y-2 pt-4 border-t border-slate-100">
          <button
            id="btn-csv-download"
            onClick={triggerDownloadCsv}
            disabled={downloadingCsv}
            className="w-full flex items-center justify-center gap-2 px-4 py-2.5 bg-slate-100 hover:bg-slate-200 text-slate-700 font-semibold text-xs rounded-lg transition-all border border-slate-250 cursor-pointer shadow-xs"
          >
            <Download className="w-3.5 h-3.5 text-emerald-600" />
            {downloadingCsv ? 'Structuring CSV rows...' : 'Export Clean Data (Excel/CSV)'}
          </button>
          <button
            id="btn-print-report"
            onClick={triggerPrint}
            className="w-full flex items-center justify-center gap-2 px-4 py-2.5 bg-emerald-500 hover:bg-emerald-600 text-white font-bold text-xs rounded-lg transition-all cursor-pointer shadow-sm"
          >
            <Printer className="w-3.5 h-3.5" />
            Print Report (PDF Printout)
          </button>
        </div>
      </div>

      {/* Printable Preview Sheet Container / Right 2 columns */}
      <div className="xl:col-span-2 bg-white border border-slate-200 p-5 rounded-xl shadow-sm flex flex-col justify-between">
        <div className="w-full">
          <span className="text-[10px] font-mono text-slate-500 uppercase tracking-widest block mb-3">Report Document Preview Sheet</span>

          {/* Clean White printable A4-styled form document preview */}
          <div id="printable-preview-card" className="bg-white text-slate-900 p-6 rounded-xl shadow-md space-y-5 font-sans relative border border-slate-200 border-t-[8px]! border-t-emerald-500">
            {/* Header */}
            <div className="flex justify-between items-start border-b border-slate-200 pb-4">
              <div>
                <h4 className="text-md font-bold text-slate-950 uppercase tracking-tight">EcoRoute Analytics Corporation</h4>
                <p className="text-[10px] text-slate-550 mt-0.5 uppercase tracking-wider font-mono">Municipal Waste Decision-Support Summary</p>
              </div>
              <div className="text-right text-[10px] font-mono text-slate-500">
                <div>DATE: {new Date().toISOString().split('T')[0]}</div>
                <div>ID: EUR-EPT-2026-A</div>
              </div>
            </div>

            {/* Title / Description */}
            <div className="space-y-1">
              <h5 className="text-sm font-extrabold text-slate-900 border-l-2 border-emerald-500 pl-2 leading-none uppercase">
                {reportType === 'executive' && 'Quarterly Municipal Refuse Executive Audit'}
                {reportType === 'monthly' && 'Monthly Performance Audit & Operations Log'}
                {reportType === 'forecast' && 'Weekly Predictive Demand Volume Forecast'}
              </h5>
              <p className="text-[11px] text-slate-500">
                {reportType === 'executive' && 'High-level compilation of operational logistics cost, overall carbon displacement credits, and predictive route compliance.'}
                {reportType === 'monthly' && 'Details historical daily log averages, vehicle fuel efficiency ratios, and sorting infractions grouped by sector.'}
                {reportType === 'forecast' && 'Validates exponential demand forecasting boundaries and high-volume surge alarms planned.'}
              </p>
            </div>

            {/* Statistics grid on white page */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3 bg-slate-50 border border-slate-200 p-3 rounded-lg text-slate-800">
              <div>
                <span className="text-[8px] uppercase tracking-wider text-slate-400 font-bold block">Tonnage Weight</span>
                <strong className="text-xs font-mono text-slate-950 font-bold">{metrics.totalWasteCollected.toLocaleString()} Tons</strong>
              </div>
              <div>
                <span className="text-[8px] uppercase tracking-wider text-slate-400 font-bold block">Eff. Ratio</span>
                <strong className="text-xs font-mono text-slate-950 font-bold">{metrics.collectionEfficiency}%</strong>
              </div>
              <div>
                <span className="text-[8px] uppercase tracking-wider text-slate-400 font-bold block">Net Spend</span>
                <strong className="text-xs font-mono text-slate-950 font-bold">${metrics.totalOperationalCost.toLocaleString()} USD</strong>
              </div>
              <div>
                <span className="text-[8px] uppercase tracking-wider text-slate-400 font-bold block">CO2 Diverted</span>
                <strong className="text-xs font-mono text-slate-950 font-bold">{metrics.carbonReductionTons} Tons</strong>
              </div>
            </div>

            {/* Mini visual elements depending on report type */}
            <div className="text-[11px] leading-relaxed text-slate-700 space-y-2 border-t border-slate-100 pt-3">
              <p>
                <strong>Audit Compliance Statement:</strong> Following a detailed review of municipal telemetry and sensor dumps matching the 60-day historical interval, the system successfully completed dynamic deduplication. Data cleanup measures resolved {metrics.overflowIncidents} anomalies.
              </p>
              <p>
                <strong>Logistical Directives:</strong> High risk sectors (specifically Downtown Zone A and Industrial Zone B) continue to represent approximately 54% of overall fuel burns and operating costs due to traffic delay and sorting infractions.
              </p>
            </div>

            {/* Signature Block */}
            <div className="flex justify-between items-end pt-6 border-t border-slate-100 text-[10px] text-slate-600 font-sans">
              <span className="flex items-center gap-1">
                <Scale size={11} className="text-slate-400" />
                Municipal Rating Code compliant
              </span>
              <div className="text-right">
                <div className="font-mono text-[9px] text-slate-500 uppercase">Authorized Signature</div>
                <div className="border-t border-slate-350 w-28 mt-2.5 h-0" />
              </div>
            </div>
          </div>
        </div>

        <div className="mt-4 pt-4 border-t border-slate-100 flex items-center justify-between text-[10px] text-slate-500">
          <span>* Tip: Clicking "Print Report" loads your browser's PDF layout setup.</span>
          <span className="font-mono">Page 1 of 1</span>
        </div>
      </div>
    </div>
  );
}
