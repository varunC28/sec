import React from 'react';
import { PieChart, Pie, Cell, Tooltip, Legend, ResponsiveContainer } from 'recharts';

export default function EVMStatusChart({ data }) {
  const totalEVMs = data.reduce((acc, curr) => acc + curr.value, 0);

  return (
    <div className="bg-slate-900 p-6 rounded-xl border border-slate-800 shadow-sm flex flex-col h-full relative">
      <h3 className="text-lg font-semibold text-white mb-2">EVM Deployment</h3>
      
      <div className="flex-1 w-full relative min-h-[220px]">
        <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none mt-4">
          <span className="text-3xl font-bold text-white tracking-tight">{totalEVMs}</span>
          <span className="text-xs text-slate-400 font-medium uppercase tracking-wider">Total EVMs</span>
        </div>
        
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie
              data={data}
              cx="50%"
              cy="50%"
              innerRadius={70}
              outerRadius={95}
              paddingAngle={3}
              dataKey="value"
              stroke="none"
            >
              {data.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={entry.color} />
              ))}
            </Pie>
            <Tooltip
              contentStyle={{ background: '#0f172a', border: '1px solid #1e293b', borderRadius: 8 }}
              itemStyle={{ color: '#e2e8f0', fontWeight: 500 }}
              formatter={(value) => [value, 'EVMs']}
            />
            <Legend
              verticalAlign="bottom"
              height={36}
              iconType="circle"
              iconSize={8}
              formatter={(value) => <span className="text-slate-400 text-xs font-medium">{value}</span>}
            />
          </PieChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
