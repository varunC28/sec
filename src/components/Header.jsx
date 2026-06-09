import React, { useState, useEffect } from 'react';
import { Bell, Search, Settings } from 'lucide-react';

export default function Header() {
  const [time, setTime] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  return (
    <header className="h-16 bg-white border-b border-slate-200 flex items-center justify-between px-8 shrink-0 shadow-sm z-10">
      <div className="flex items-center gap-6">
        <h2 className="text-lg font-semibold text-slate-800">
          Municipal Corporation of Chandigarh Election-2026
        </h2>
        <span className="px-2.5 py-1 bg-sec-green/10 text-sec-green text-xs font-semibold rounded-full border border-sec-green/20">
          35 Wards
        </span>
      </div>

      <div className="flex items-center gap-6">
        <div className="text-sm font-medium text-slate-600 bg-slate-100 px-3 py-1.5 rounded-lg border border-slate-200">
          {time.toLocaleDateString('en-IN', { weekday: 'short', day: 'numeric', month: 'short', year: 'numeric' })}
          {' • '}
          <span className="text-sec-navy">{time.toLocaleTimeString('en-IN')}</span>
        </div>

        <div className="flex items-center gap-4 text-slate-500">
          <button className="hover:text-sec-navy transition-colors">
            <Search size={20} />
          </button>
          <button className="hover:text-sec-navy transition-colors relative">
            <Bell size={20} />
            <span className="absolute -top-1 -right-1 w-2 h-2 bg-red-500 rounded-full"></span>
          </button>
          <button className="hover:text-sec-navy transition-colors">
            <Settings size={20} />
          </button>
        </div>
      </div>
    </header>
  );
}
