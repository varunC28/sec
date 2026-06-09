import React from 'react';
import KPICards from '../components/dashboard/KPICards';
import TurnoutChart from '../components/dashboard/TurnoutChart';
import EVMStatusChart from '../components/dashboard/EVMStatusChart';
import WardTable from '../components/dashboard/WardTable';
import ActivityFeed from '../components/dashboard/ActivityFeed';

import { 
  kpiData, 
  hourlyTurnout, 
  evmStatusData, 
  wardsData, 
  complaintsData,
  electionMeta
} from '../lib/mockData';

export default function Dashboard() {
  return (
    <div className="space-y-6 max-w-7xl mx-auto pb-10">
      
      {/* Header Strip */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 bg-slate-900 p-4 rounded-xl shadow-sm border border-slate-800">
        <h1 className="text-xl font-bold text-white tracking-tight">
          {electionMeta.name} — Command Dashboard
        </h1>
        <div className="flex items-center gap-3 bg-slate-800/80 px-4 py-2 rounded-lg border border-slate-700">
          <span className="relative flex h-2.5 w-2.5">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500"></span>
          </span>
          <span className="text-sm font-medium text-slate-300">
            {electionMeta.phase} | {electionMeta.totalWards} Wards | As of 4:00 PM
          </span>
        </div>
      </div>

      {/* Top row — 5 KPI cards */}
      <div className="animate-in fade-in slide-in-from-bottom-4 duration-700">
        <KPICards kpiData={kpiData} totalWards={electionMeta.totalWards} />
      </div>

      {/* Middle row — Turnout chart (2/3 width) + EVM donut (1/3 width) */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 animate-in fade-in slide-in-from-bottom-4 duration-700 delay-150 fill-mode-both">
        <div className="lg:col-span-2 h-full">
          <TurnoutChart data={hourlyTurnout} />
        </div>
        <div className="lg:col-span-1 h-full">
          <EVMStatusChart data={evmStatusData} />
        </div>
      </div>

      {/* Bottom row — Ward table (2/3) + Activity feed (1/3) */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 animate-in fade-in slide-in-from-bottom-4 duration-700 delay-300 fill-mode-both">
        <div className="lg:col-span-2 h-full">
          <WardTable wards={wardsData} />
        </div>
        <div className="lg:col-span-1 h-[400px]">
          <ActivityFeed complaints={complaintsData} />
        </div>
      </div>

    </div>
  );
}
