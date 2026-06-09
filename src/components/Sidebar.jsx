import React from 'react';
import { NavLink } from 'react-router-dom';
import { 
  LayoutDashboard, 
  Box, 
  Users, 
  FileCheck, 
  BookOpen, 
  AlertTriangle, 
  Activity, 
  Award, 
  Mail, 
  FileText, 
  Ticket 
} from 'lucide-react';

const navItems = [
  { path: '/', label: 'Dashboard', icon: LayoutDashboard },
  { path: '/evm', label: 'EVM Management', icon: Box },
  { path: '/parties', label: 'Polling Parties', icon: Users },
  { path: '/nominations', label: 'Nominations', icon: FileCheck },
  { path: '/voters', label: 'Voter Rolls', icon: BookOpen },
  { path: '/complaints', label: 'Complaints', icon: AlertTriangle },
  { path: '/turnout', label: 'Live Turnout', icon: Activity },
  { path: '/results', label: 'Results', icon: Award },
  { path: '/postal', label: 'Postal Ballots', icon: Mail },
  { path: '/mcc', label: 'MCC Reports', icon: FileText },
  { path: '/slips', label: 'Voter Slips', icon: Ticket },
];

export default function Sidebar() {
  return (
    <aside className="w-64 bg-sec-navy text-white flex flex-col h-screen shrink-0">
      <div className="p-6 border-b border-white/10">
        <h1 className="text-2xl font-bold text-white tracking-tight flex items-center gap-2">
          <span className="w-8 h-8 rounded bg-sec-saffron flex items-center justify-center text-sec-navy">
            <Activity size={20} />
          </span>
          SEC EMS
        </h1>
        <p className="text-sec-saffron text-xs mt-1 font-medium">Chandigarh Elections 2026</p>
      </div>
      
      <nav className="flex-1 overflow-y-auto py-4">
        <ul className="space-y-1 px-3">
          {navItems.map((item) => (
            <li key={item.path}>
              <NavLink
                to={item.path}
                className={({ isActive }) =>
                  `flex items-center gap-3 px-3 py-2 rounded-lg transition-colors text-sm font-medium ${
                    isActive 
                      ? 'bg-sec-saffron text-sec-navy shadow-sm' 
                      : 'text-white/80 hover:bg-white/10 hover:text-white'
                  }`
                }
              >
                <item.icon size={18} />
                {item.label}
              </NavLink>
            </li>
          ))}
        </ul>
      </nav>
      
      <div className="p-4 border-t border-white/10">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-white/20 flex items-center justify-center">
            <Users size={20} className="text-white" />
          </div>
          <div>
            <p className="text-sm font-medium">Admin User</p>
            <p className="text-xs text-white/60">State Election Comm.</p>
          </div>
        </div>
      </div>
    </aside>
  );
}
