import React, { useState } from 'react';
import { ArrowUpDown } from 'lucide-react';

export default function WardTable({ wards }) {
  const [sortOrder, setSortOrder] = useState('desc');

  const sortedWards = [...wards].sort((a, b) => {
    if (sortOrder === 'desc') return b.turnout - a.turnout;
    return a.turnout - b.turnout;
  });

  const toggleSort = () => {
    setSortOrder(sortOrder === 'desc' ? 'asc' : 'desc');
  };

  const getBadgeClass = (status) => {
    switch(status) {
      case "Completed": return "bg-emerald-900/40 text-emerald-400 border border-emerald-800/50";
      case "Ongoing":   return "bg-blue-900/40  text-blue-400  border border-blue-800/50";
      case "Delayed":   return "bg-red-900/40   text-red-400   border border-red-800/50";
      default:          return "bg-slate-800 text-slate-300 border border-slate-700";
    }
  };

  const getProgressColor = (turnout) => {
    if (turnout > 60) return "bg-emerald-500";
    if (turnout >= 40) return "bg-amber-500";
    return "bg-red-500";
  };

  return (
    <div className="bg-slate-900 p-0 rounded-xl border border-slate-800 shadow-sm flex flex-col h-full overflow-hidden">
      <div className="p-5 border-b border-slate-800">
        <h3 className="text-lg font-semibold text-white">Ward Status Overview</h3>
      </div>
      
      <div className="overflow-auto h-[320px] custom-scrollbar">
        <table className="w-full text-left text-sm text-slate-300">
          <thead className="text-xs uppercase bg-slate-800/50 text-slate-400 sticky top-0 z-10">
            <tr>
              <th className="px-5 py-3 font-medium">Ward</th>
              <th className="px-5 py-3 font-medium">Status</th>
              <th className="px-5 py-3 font-medium cursor-pointer hover:text-white transition-colors" onClick={toggleSort}>
                <div className="flex items-center gap-1">
                  Turnout %
                  <ArrowUpDown size={14} className={sortOrder === 'desc' ? 'text-blue-400' : 'text-slate-500'} />
                </div>
              </th>
              <th className="px-5 py-3 font-medium text-center">EVMs</th>
              <th className="px-5 py-3 font-medium text-center">Cands</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-800/50">
            {sortedWards.map((ward) => (
              <tr key={ward.id} className="hover:bg-slate-800/30 transition-colors">
                <td className="px-5 py-3 whitespace-nowrap">
                  <span className="text-slate-400 text-xs mr-2 w-4 inline-block">{ward.id}</span>
                  <span className="font-medium text-white">{ward.name}</span>
                </td>
                <td className="px-5 py-3">
                  <span className={`px-2.5 py-1 rounded-full text-xs font-medium ${getBadgeClass(ward.status)}`}>
                    {ward.status}
                  </span>
                </td>
                <td className="px-5 py-3 w-1/3">
                  <div className="flex items-center gap-3">
                    <span className="font-medium text-white w-10">{ward.turnout}%</span>
                    <div className="w-full bg-slate-800 rounded-full h-2">
                      <div 
                        className={`h-2 rounded-full transition-all duration-1000 ease-out ${getProgressColor(ward.turnout)}`} 
                        style={{ width: `${ward.turnout}%` }}
                      ></div>
                    </div>
                  </div>
                </td>
                <td className="px-5 py-3 text-center">{ward.evms}</td>
                <td className="px-5 py-3 text-center">{ward.candidates}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
