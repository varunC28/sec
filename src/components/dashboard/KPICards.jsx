import React, { useState, useEffect } from 'react';
import { MapPin, Users, Cpu, UserCheck, TrendingUp } from 'lucide-react';

export default function KPICards({ kpiData, totalWards }) {
  const cards = [
    { label: "Total Wards",      value: totalWards,               icon: MapPin,       color: "bg-blue-900 text-blue-200",    accent: "#1e40af" },
    { label: "Registered Voters",value: kpiData.totalVoters,      icon: Users,        color: "bg-indigo-900 text-indigo-200",accent: "#4338ca" },
    { label: "EVMs Deployed",    value: kpiData.totalEVMs,        icon: Cpu,          color: "bg-emerald-900 text-emerald-200",accent:"#065f46"},
    { label: "Candidates",       value: kpiData.totalCandidates,  icon: UserCheck,    color: "bg-amber-900 text-amber-200", accent: "#92400e" },
    { label: "Overall Turnout",  value: kpiData.overallTurnout,   icon: TrendingUp,   color: "bg-red-900 text-red-200",   accent: "#991b1b", suffix: "%" },
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
      {cards.map((card, i) => (
        <KPICard key={i} card={card} index={i} />
      ))}
    </div>
  );
}

function KPICard({ card, index }) {
  const [displayValue, setDisplayValue] = useState(0);

  useEffect(() => {
    let startTimestamp = null;
    const duration = 1200;
    const startValue = 0;
    const endValue = card.value;

    const delay = index * 120;
    
    let animationFrameId;

    const step = (timestamp) => {
      if (!startTimestamp) startTimestamp = timestamp;
      const progress = Math.min((timestamp - startTimestamp) / duration, 1);
      
      const current = Math.floor(progress * (endValue - startValue) + startValue);
      setDisplayValue(current);
      
      if (progress < 1) {
        animationFrameId = window.requestAnimationFrame(step);
      } else {
        setDisplayValue(endValue);
      }
    };

    const timeoutId = setTimeout(() => {
      animationFrameId = window.requestAnimationFrame(step);
    }, delay);

    return () => {
      clearTimeout(timeoutId);
      if (animationFrameId) window.cancelAnimationFrame(animationFrameId);
    };
  }, [card.value, index]);

  return (
    <div 
      className="bg-slate-900 rounded-xl p-5 shadow-sm border border-slate-800 transition-transform duration-300 hover:-translate-y-1 relative overflow-hidden"
      style={{ borderLeftColor: card.accent, borderLeftWidth: '4px' }}
    >
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-slate-400 font-medium text-sm">{card.label}</h3>
        <div className={`p-2 rounded-lg ${card.color}`}>
          <card.icon size={20} />
        </div>
      </div>
      <div className="flex items-baseline">
        <h2 className="text-3xl font-bold text-white tracking-tight">
          {displayValue}{card.suffix || ''}
        </h2>
      </div>
    </div>
  );
}
