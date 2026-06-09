import React from 'react';
import { AlertCircle } from 'lucide-react';

export default function ActivityFeed({ complaints }) {
  const getChipStyle = (status) => {
    switch(status) {
      case "Open":        return "bg-red-900/60 text-red-300 border border-red-800";
      case "In Progress": return "bg-amber-900/60 text-amber-300 border border-amber-800";
      case "Resolved":    return "bg-emerald-900/60 text-emerald-300 border border-emerald-800";
      default:            return "bg-slate-800 text-slate-300 border border-slate-700";
    }
  };

  const getDotColor = (status) => {
    switch(status) {
      case "Open":        return "bg-red-500 ring-red-900/30";
      case "In Progress": return "bg-amber-500 ring-amber-900/30";
      case "Resolved":    return "bg-emerald-500 ring-emerald-900/30";
      default:            return "bg-slate-500 ring-slate-800";
    }
  };

  return (
    <div className="bg-slate-900 p-6 rounded-xl border border-slate-800 shadow-sm flex flex-col h-full overflow-hidden">
      <div className="flex items-center gap-2 mb-6">
        <AlertCircle size={20} className="text-amber-500" />
        <h3 className="text-lg font-semibold text-white">Live Incident Feed</h3>
      </div>
      
      <div className="flex-1 overflow-y-auto pr-2 custom-scrollbar">
        <div className="space-y-0">
          {complaints.map((complaint, i) => (
            <div key={complaint.id} className="relative pl-6 pb-6 last:pb-0">
              {/* Vertical line connecting timeline dots, don't show on last item */}
              {i !== complaints.length - 1 && (
                <div className="absolute top-2 left-[5px] bottom-[-8px] w-px bg-slate-700" />
              )}
              
              {/* Timeline dot */}
              <div className={`absolute top-1.5 left-0 w-3 h-3 rounded-full ring-4 ${getDotColor(complaint.status)}`} />
              
              <div className="bg-slate-800/40 p-3 rounded-lg border border-slate-700/50 hover:bg-slate-800/60 transition-colors">
                <div className="flex justify-between items-start mb-2">
                  <span className="text-xs font-semibold text-blue-400">{complaint.ward}</span>
                  <span className="text-xs text-slate-500 font-medium">{complaint.time}</span>
                </div>
                
                <p className="text-sm text-white font-medium mb-2">{complaint.type}</p>
                
                <div className="flex justify-between items-center mt-2">
                  <span className="text-xs text-slate-400">{complaint.officer}</span>
                  <span className={`text-[10px] uppercase font-bold tracking-wide px-2 py-0.5 rounded-full ${getChipStyle(complaint.status)}`}>
                    {complaint.status}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
