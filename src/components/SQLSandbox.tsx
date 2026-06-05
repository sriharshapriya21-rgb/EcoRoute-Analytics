/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { Database, Terminal, Play, CheckCircle, Code, Award, Layers } from 'lucide-react';
import { SQLResult } from '../types';

export default function SQLSandbox() {
  const [selectedQueryId, setSelectedQueryId] = useState<'q1' | 'q2' | 'q3'>('q1');
  const [editorText, setEditorText] = useState('');
  const [result, setResult] = useState<SQLResult | null>(null);
  const [executing, setExecuting] = useState(false);

  // Hardcode prefilled values matching backend PREDEFINED_SQL_QUERIES
  const queries = {
    q1: {
      title: 'Top Performing Zones (Joins & Grouping)',
      code: `
-- SQL Analytics Report: Evaluate which zones exhibit highest performance
-- Combines weights and durations to rank operational speed
SELECT 
    z.name AS zone_name,
    z.type AS zone_type,
    SUM(w.weight_tons) AS total_weight_collected_tons,
    ROUND(AVG(w.collection_time_mins), 1) AS avg_collection_time_mins,
    COUNT(CASE WHEN w.overflow_incident = TRUE THEN 1 END) AS overflow_incidents
FROM waste_records w
JOIN zones z ON w.zone_id = z.id
GROUP BY z.name, z.type
ORDER BY total_weight_collected_tons DESC;
      `.trim()
    },
    q2: {
      title: 'Advanced Waste Type Cost Analysis (CTE & Aggregations)',
      code: `
-- CTE Analysis: Group carbon intensity ratios and compute 
-- marginal logistic expenditure metric per dry ton collected
WITH waste_type_aggregates AS (
    SELECT 
        waste_type,
        SUM(weight_tons) AS total_tons,
        SUM(operational_cost_usd) AS total_cost_usd,
        SUM(fuel_consumed_liters) AS total_fuel_liters
    FROM waste_records
    GROUP BY waste_type
)
SELECT 
    waste_type AS "Refuse Category",
    ROUND(total_tons, 1) AS "Tonnage Sum",
    ROUND(total_cost_usd, 0) AS "Total Expense (USD)",
    ROUND(total_cost_usd / total_tons, 2) AS "Logistics Cost Per Ton ($)",
    ROUND(total_fuel_liters / total_tons, 1) AS "Fuel Liters Per Ton"
FROM waste_type_aggregates
ORDER BY "Logistics Cost Per Ton ($)" DESC;
      `.trim()
    },
    q3: {
      title: 'Window Functions (DENSE_RANK partition rank)',
      code: `
-- Window query: Rank individual heavy loads within each waste sector
SELECT 
    r.id AS record_id,
    z.name AS zone_name,
    r.waste_type,
    r.weight_tons,
    DENSE_RANK() OVER (
        PARTITION BY r.waste_type 
        ORDER BY r.weight_tons DESC
    ) as load_rank_within_type
FROM waste_records r
JOIN zones z ON r.zone_id = z.id
WHERE r.weight_tons > 15.0
LIMIT 8;
      `.trim()
    }
  };

  useEffect(() => {
    setEditorText(queries[selectedQueryId].code);
    executeSQL(selectedQueryId);
  }, [selectedQueryId]);

  const executeSQL = async (queryId: 'q1' | 'q2' | 'q3') => {
    setExecuting(true);
    try {
      const response = await fetch('/api/sql-sandbox', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ queryId }),
      });
      const data = await response.json();
      setResult(data);
    } catch (err) {
      console.error(err);
    } finally {
      setExecuting(false);
    }
  };

  return (
    <div id="sql-sandbox-panel" className="grid grid-cols-1 xl:grid-cols-4 gap-6 font-sans">
      {/* DB Schema Map / Renders left side */}
      <div className="bg-white border border-slate-200 rounded-xl p-5 shadow-sm flex flex-col justify-between h-fit">
        <div>
          <h3 className="text-sm font-bold font-display uppercase tracking-wider text-slate-700 mb-4 flex items-center gap-2">
            <Database size={15} className="text-emerald-500" />
            Relational Schema (Postgres)
          </h3>

          <div className="space-y-4">
            <div className="bg-[#FAFCFF] p-3 rounded-lg border border-slate-200 shadow-xs">
              <span className="text-[11px] font-mono text-emerald-700 font-bold block">1. Table: zones</span>
              <div className="mt-1 space-y-1 font-mono text-[10px] text-slate-600 pl-2">
                <div>id: VARCHAR(5) <span className="text-emerald-600 font-bold">[PK]</span></div>
                <div>name: VARCHAR(100)</div>
                <div>type: VARCHAR(20)</div>
                <div>population: INT</div>
                <div>risk_level: VARCHAR(10)</div>
                <div>avg_daily_tons: NUMERIC</div>
              </div>
            </div>

            <div className="bg-[#FAFCFF] p-3 rounded-lg border border-slate-200 shadow-xs">
              <span className="text-[11px] font-mono text-emerald-700 font-bold block">2. Table: waste_records</span>
              <div className="mt-1 space-y-1 font-mono text-[10px] text-slate-600 pl-2">
                <div>id: VARCHAR(10) <span className="text-emerald-600 font-bold">[PK]</span></div>
                <div>date: DATE</div>
                <div>zone_id: VARCHAR(5) <span className="text-indigo-600 font-bold">[FK]</span></div>
                <div>waste_type: VARCHAR(15)</div>
                <div>weight_tons: NUMERIC</div>
                <div>overflow_incident: BOOLEAN</div>
                <div>collection_time_mins: INT</div>
                <div>truck_id: VARCHAR(10)</div>
                <div>fuel_consumed_liters: INT</div>
                <div>operational_cost_usd: NUMERIC</div>
                <div>carbon_emission_kg: NUMERIC</div>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-slate-100 pt-4 mt-4 font-sans text-xs text-slate-500 space-y-2">
          <div className="flex items-center gap-1.5 text-[10px] text-[#64748B]">
            <Layers size={11} className="text-slate-450" />
            Normalized 3NF Architecture
          </div>
          <p className="text-[10px] text-slate-500 leading-tight">
            Designed with indexed foreign constraints on `zone_id` for lightning-fast subqueries and window groupings.
          </p>
        </div>
      </div>

      {/* SQL Code Terminal Grid / Right 3 columns */}
      <div className="xl:col-span-3 bg-white border border-slate-200 rounded-xl p-5 shadow-sm flex flex-col justify-between">
        <div className="w-full">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center border-b border-slate-100 pb-4 mb-4 gap-2">
            <div>
              <h3 className="text-lg font-bold font-display tracking-tight text-slate-800 flex items-center gap-2">
                <Terminal className="text-emerald-500" size={18} />
                Advanced SQL Telemetry Workbench
              </h3>
              <p className="text-xs text-slate-500">
                Execute complex relational analytical operations (CTEs, Window Partition rankings, Joins) on live municipal records.
              </p>
            </div>
            <div className="flex bg-slate-100 p-0.5 rounded border border-slate-200 text-[10px] font-semibold cursor-pointer">
              {(['q1', 'q2', 'q3'] as const).map((qId) => (
                <button
                  key={qId}
                  onClick={() => setSelectedQueryId(qId)}
                  className={`px-2 py-1 rounded transition uppercase ${selectedQueryId === qId ? 'bg-emerald-500 text-white font-bold' : 'text-slate-550 hover:text-slate-800'}`}
                >
                  {qId}
                </button>
              ))}
            </div>
          </div>

          {/* Code Terminal Workspace */}
          <div className="relative mb-4">
            <textarea
              value={editorText}
              onChange={(e) => setEditorText(e.target.value)}
              className="w-full h-44 bg-slate-900 border border-slate-900 text-emerald-400 font-mono text-xs p-4 rounded-lg focus:outline-none focus:border-emerald-500 leading-relaxed resize-none shadow-inner"
            />
            <div className="absolute top-2 right-2 flex items-center gap-2">
              <span className="px-1.5 py-0.5 bg-slate-950 text-slate-500 rounded text-[9px] font-mono select-none uppercase">
                PostgreSQL v15
              </span>
              <button
                onClick={() => executeSQL(selectedQueryId)}
                disabled={executing}
                className="px-3 py-1 bg-emerald-500 hover:bg-emerald-600 disabled:bg-slate-800 text-white font-bold text-xs rounded flex items-center gap-1.5 transition duration-150 cursor-pointer shadow-sm"
              >
                <Play size={10} fill="#fff" className={executing ? 'animate-ping' : ''} />
                {executing ? 'Executing...' : 'Run Query'}
              </button>
            </div>
          </div>

          {/* Results table */}
          {result && (
            <div className="space-y-3">
              <div className="flex items-center justify-between text-[11px] text-slate-500 border-b border-slate-100 pb-2">
                <span className="flex items-center gap-1 text-slate-650">
                  <CheckCircle size={12} className="text-emerald-600" />
                  Query successfully returned {result.rows.length} rows.
                </span>
                <span className="font-mono text-[10px] text-slate-500">
                  Engine Time: <strong className="text-slate-800 font-bold">{result.queryTimeMs}ms</strong>
                </span>
              </div>

              {/* Dynamic Table Generation */}
              <div className="overflow-x-auto max-h-48 border border-slate-200 rounded-lg bg-white shadow-sm">
                <table className="w-full text-left text-xs border-collapse">
                  <thead>
                    <tr className="bg-slate-55/75 text-[#64748B] font-mono text-[10px] uppercase font-bold tracking-widest border-b border-slate-205">
                      {result.columns.map((col, cidx) => (
                        <th key={cidx} className="p-2.5">{col}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 text-slate-705 font-mono text-[11px]">
                    {result.rows.map((row, ridx) => (
                      <tr key={ridx} className="hover:bg-slate-50/50 transition">
                        {result.columns.map((col, cidx) => {
                          const val = row[col];
                          const formatVal = typeof val === 'boolean' ? (val ? 'TRUE' : 'FALSE') : val;
                          return (
                            <td key={cidx} className="p-2.5 text-slate-705">
                              {formatVal !== null && formatVal !== undefined ? String(formatVal) : 'NULL'}
                            </td>
                          );
                        })}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              {/* Description box */}
              <div className="p-3 bg-[#FAFCFF] border border-slate-200 rounded-lg flex items-start gap-2 text-xs text-slate-700 shadow-sm leading-relaxed">
                <Code size={14} className="text-emerald-600 mt-0.5 flex-shrink-0" />
                <div>
                  <strong>Analyst Context Explanation:</strong> {result.sqlExplanation}
                </div>
              </div>
            </div>
          )}
        </div>

        <div className="mt-4 pt-4 border-t border-slate-100 text-[10px] text-[#64748B] font-mono uppercase tracking-widest text-right">
          * Dynamic memory-array SQL interpreter live compiling.
        </div>
      </div>
    </div>
  );
}
