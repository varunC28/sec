import React from 'react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

export default function TurnoutChart({ data }) {
  return (
    <div className="bg-slate-900 p-6 rounded-xl border border-slate-800 shadow-sm flex flex-col h-full relative overflow-hidden">
      <div className="flex justify-between items-start mb-6">
        <div>
          <h3 className="text-lg font-semibold text-white">Voter Turnout — Hourly Progression</h3>
          <p className="text-slate-400 text-sm mt-1">As of 4:00 PM</p>
        </div>
        <div className="flex items-center gap-2">
          <span className="relative flex h-3 w-3">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-3 w-3 bg-emerald-500"></span>
          </span>
          <span className="text-emerald-400 text-sm font-medium">Live</span>
        </div>
      </div>

      <div className="flex-1 w-full h-full min-h-[240px]">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={data} margin={{ top: 10, right: 20, left: 0, bottom: 0 }}>
            <defs>
              <linearGradient id="turnoutGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#1e40af" stopOpacity={0.4} />
                <stop offset="95%" stopColor="#1e40af" stopOpacity={0.02} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" vertical={false} />
            <XAxis dataKey="time" tick={{ fill: '#94a3b8', fontSize: 11 }} axisLine={false} tickLine={false} />
            <YAxis tick={{ fill: '#94a3b8', fontSize: 11 }} domain={[0, 100]} unit="%" axisLine={false} tickLine={false} />
            <Tooltip
              contentStyle={{ background: '#0f172a', border: '1px solid #1e40af', borderRadius: 8 }}
              labelStyle={{ color: '#e2e8f0', marginBottom: 4 }}
              itemStyle={{ color: '#60a5fa' }}
            />
            <Area
              type="monotone"
              dataKey="turnout"
              stroke="#3b82f6"
              strokeWidth={3}
              fill="url(#turnoutGrad)"
              dot={false}
              activeDot={{ r: 5, fill: '#60a5fa', stroke: '#0f172a', strokeWidth: 2 }}
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
