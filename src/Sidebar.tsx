import React from 'react';
import { 
  LayoutDashboard, 
  HeartPulse, 
  Droplets, 
  Bug, 
  ClipboardList, 
  Settings,
  Hexagon as HiveIcon
} from 'lucide-react';
import { cn } from './lib/utils';

const navItems = [
  { icon: LayoutDashboard, label: 'Dashboard', active: true },
  { icon: HeartPulse, label: 'Hive Health' },
  { icon: Droplets, label: 'Honey Yield' },
  { icon: Bug, label: 'Pest Control' },
  { icon: ClipboardList, label: 'Inspection Logs' },
];

export function Sidebar() {
  return (
    <aside className="w-64 bg-background-dark border-r border-white/5 flex flex-col h-screen sticky top-0">
      <div className="p-6 flex items-center gap-3">
        <div className="bg-primary rounded-lg p-2 flex items-center justify-center">
          <HiveIcon className="w-6 h-6 text-background-dark fill-current" />
        </div>
        <div>
          <h1 className="text-lg font-bold leading-tight tracking-tight">BeeKeeper Pro</h1>
          <p className="text-[10px] text-primary/60 uppercase tracking-wider font-semibold">Management Suite</p>
        </div>
      </div>

      <nav className="flex-1 px-4 space-y-1 py-4">
        {navItems.map((item) => (
          <a
            key={item.label}
            href="#"
            className={cn(
              "flex items-center gap-3 px-4 py-3 rounded-lg transition-colors group",
              item.active 
                ? "active-nav text-primary" 
                : "text-slate-400 hover:bg-primary/10 hover:text-primary"
            )}
          >
            <item.icon className="w-5 h-5" />
            <span className={cn("text-sm font-medium", item.active ? "font-bold" : "")}>
              {item.label}
            </span>
          </a>
        ))}
      </nav>

      <div className="p-4 border-t border-white/5">
        <a 
          href="#" 
          className="flex items-center gap-3 px-4 py-3 rounded-lg text-slate-400 hover:bg-primary/10 hover:text-primary transition-colors"
        >
          <Settings className="w-5 h-5" />
          <span className="text-sm font-medium">Settings</span>
        </a>
        
        <div className="mt-4 flex items-center gap-3 px-4 py-3 bg-primary/5 rounded-xl border border-primary/10">
          <img 
            className="w-8 h-8 rounded-full border border-primary/20" 
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuCnCJIK93fQRs2aav-_hEJL4xhEatUwX01z_ldaiuy6mG4mqhTVmNjtGIVFk-M-lRVZhsd3OMCnUa5easoDTXxMXd5TZ_OUoSzKDbAkBKMbb05CALLcPVj1AxbY7o1SgSekoq_wWJt9Ooze8ifw8kt0qIh7ATwky67c7ScXsVWhzK5eE5p9DQrNMJhwk84kXwnyetDXyciJvux635Q_rx3lRbCAWhd9UA0RDEmp-0qZXrBmWVBVatz_ttUF50O-g8NSYh580n6gxvc" 
            alt="Marcus Thorne"
          />
          <div className="overflow-hidden">
            <p className="text-xs font-bold truncate">Marcus Thorne</p>
            <p className="text-[10px] text-slate-500 uppercase tracking-wider">Master Keeper</p>
          </div>
        </div>
      </div>
    </aside>
  );
}
