import React from 'react';
import { 
  Search, 
  Bell, 
  TrendingUp, 
  TrendingDown, 
  AlertTriangle, 
  Droplets, 
  Hexagon as HiveIcon,
  Star,
  CheckCircle2,
  AlertCircle,
  Calendar,
  PlusCircle,
  Thermometer,
  Waves,
  Volume2
} from 'lucide-react';
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  Cell
} from 'recharts';
import { motion } from 'motion/react';
import { cn } from './lib/utils';
import { Hive, Queen, Alert, Task } from './types';

const honeyData = [
  { date: 'Sep 25', amount: 12 },
  { date: 'Sep 30', amount: 18 },
  { date: 'Oct 05', amount: 15 },
  { date: 'Oct 10', amount: 25 },
  { date: 'Oct 15', amount: 21 },
  { date: 'Oct 20', amount: 30 },
  { date: 'Today', amount: 34 },
];

const hives: Hive[] = [
  { id: 'AP-NW-001', name: 'Hive #01: Goldcrest', status: 'optimal', temp: 35.2, weight: 42.4, humidity: 64, lastInspection: 'Oct 20' },
  { id: 'AP-NW-014', name: 'Hive #14: Ironwood', status: 'pest-alert', temp: 38.5, weight: 39.1, humidity: 72, lastInspection: 'Oct 22' },
  { id: 'AP-NW-022', name: 'Hive #22: Willow Brook', status: 'monitor', temp: 34.8, weight: 18.2, humidity: 58, lastInspection: 'Oct 24' },
];

const alerts: Alert[] = [
  { id: '1', type: 'high', title: 'Varroa Mite Detection', description: 'Hive 204-B: 5% infestation rate detected via camera. Immediate treatment required.', timestamp: 'Detected 2 hours ago', icon: 'bug' },
  { id: '2', type: 'mid', title: 'Small Hive Beetle', description: 'Hive 112-A: Minor activity noted during internal temperature spike.', timestamp: 'Detected Yesterday', icon: 'alert' },
];

const tasks: Task[] = [
  { id: '1', date: '24', month: 'Jul', day: 'Wed', title: 'Varroa Treatment', target: 'Hives #12 - #20', priority: 'urgent' },
  { id: '2', date: '26', month: 'Jul', day: 'Fri', title: 'Add Supers', target: 'Hive #01, #03' },
  { id: '3', date: '28', month: 'Jul', day: 'Sun', title: 'Monthly Health Audit', target: 'Full apiary scan' },
];

export function Dashboard() {
  return (
    <div className="flex-1 flex flex-col min-h-screen">
      {/* Header */}
      <header className="sticky top-0 z-10 bg-background-dark/80 backdrop-blur-md px-8 py-6 flex items-center justify-between border-b border-white/5">
        <div>
          <h2 className="text-2xl font-extrabold tracking-tight">Main Apiary Overview</h2>
          <p className="text-sm text-slate-400">Wednesday, Oct 25 • Season: Autumn Flow</p>
        </div>
        <div className="flex items-center gap-4">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
            <input 
              type="text" 
              placeholder="Search hives..." 
              className="bg-primary/5 border border-white/10 rounded-lg pl-10 pr-4 py-2 text-sm focus:ring-primary focus:border-primary outline-none w-64 text-slate-200"
            />
          </div>
          <button className="p-2 rounded-lg bg-primary/5 border border-white/10 hover:bg-primary/10 transition-colors relative group">
            <Bell className="w-5 h-5 text-slate-300 group-hover:text-primary transition-colors" />
            <span className="absolute top-2 right-2 w-2 h-2 bg-red-500 rounded-full border-2 border-background-dark"></span>
          </button>
        </div>
      </header>

      <div className="p-8 space-y-6">
        {/* Summary Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <StatCard 
            title="Total Active Hives" 
            value="24" 
            trend="+2" 
            trendUp={true} 
            icon={<HiveIcon className="w-5 h-5 text-primary" />} 
          />
          <StatCard 
            title="Active Alerts" 
            value="3" 
            trend="-12% vs last week" 
            trendUp={false} 
            icon={<AlertTriangle className="w-5 h-5 text-red-400" />} 
          />
          <StatCard 
            title="Honey Produced (kg)" 
            value="450.8" 
            trend="15%" 
            trendUp={true} 
            icon={<Droplets className="w-5 h-5 text-primary" />} 
          />
        </div>

        {/* Main Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Hive Health Gauges */}
          <div className="lg:col-span-8 bg-primary/5 border border-white/10 p-6 rounded-2xl shadow-sm">
            <div className="flex items-center justify-between mb-8">
              <h3 className="font-bold text-lg">Hive Health Real-time Sensors</h3>
              <div className="flex gap-2">
                <span className="px-2 py-1 rounded bg-primary/20 text-primary text-[10px] font-bold uppercase tracking-wider">Live Data</span>
                <span className="px-2 py-1 rounded bg-white/5 text-slate-400 text-[10px] font-bold uppercase tracking-wider">ID: 402-A</span>
              </div>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <SensorGauge value="35°C" label="Internal" subLabel="Optimal Range" color="#eebd2b" percentage={88} icon={<Thermometer className="w-4 h-4" />} />
              <SensorGauge value="62%" label="Humidity" subLabel="Stable" color="#60a5fa" percentage={62} icon={<Waves className="w-4 h-4" />} />
              <SensorGauge value="180" label="Sound Freq (Hz)" subLabel="Activity Rising" color="#c084fc" percentage={45} icon={<Volume2 className="w-4 h-4" />} />
            </div>
          </div>

          {/* Queen Status */}
          <div className="lg:col-span-4 bg-primary/5 border border-white/10 p-6 rounded-2xl shadow-sm">
            <h3 className="font-bold text-lg mb-6 flex items-center gap-2">
              <Star className="w-5 h-5 text-primary fill-current" />
              Queen Bee Status
            </h3>
            <div className="flex items-center gap-4 mb-8">
              <div className="w-16 h-16 rounded-full bg-primary/20 flex items-center justify-center border-2 border-primary">
                <Star className="w-8 h-8 text-primary fill-current" />
              </div>
              <div>
                <h4 className="font-bold text-lg">Queen Isabella</h4>
                <p className="text-xs text-slate-400">Yellow Marker • 14 Months</p>
              </div>
            </div>
            <div className="space-y-4">
              <div>
                <div className="flex justify-between text-xs font-bold mb-2">
                  <span className="text-slate-300">Brood Pattern Health</span>
                  <span className="text-emerald-400">94%</span>
                </div>
                <div className="w-full h-2 bg-white/5 rounded-full overflow-hidden">
                  <motion.div 
                    initial={{ width: 0 }}
                    animate={{ width: '94%' }}
                    transition={{ duration: 1, ease: "easeOut" }}
                    className="bg-emerald-500 h-full" 
                  />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4 pt-2">
                <div className="bg-white/5 p-3 rounded-xl text-center border border-white/5">
                  <p className="text-[10px] text-slate-500 uppercase font-bold tracking-wider">Laying Rate</p>
                  <p className="text-sm font-extrabold">1.8k/day</p>
                </div>
                <div className="bg-white/5 p-3 rounded-xl text-center border border-white/5">
                  <p className="text-[10px] text-slate-500 uppercase font-bold tracking-wider">Last Sighting</p>
                  <p className="text-sm font-extrabold">Oct 20</p>
                </div>
              </div>
            </div>
          </div>

          {/* Honey Production Chart */}
          <div className="lg:col-span-7 bg-primary/5 border border-white/10 p-6 rounded-2xl shadow-sm">
            <div className="flex items-center justify-between mb-6">
              <h3 className="font-bold text-lg">Honey Production Trend</h3>
              <select className="text-xs bg-white/5 border border-white/10 rounded-lg focus:ring-primary text-slate-300 px-3 py-1.5 outline-none">
                <option>Last 30 Days</option>
                <option>This Season</option>
                <option>Yearly</option>
              </select>
            </div>
            <div className="h-64 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={honeyData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="rgba(255,255,255,0.05)" />
                  <XAxis 
                    dataKey="date" 
                    axisLine={false} 
                    tickLine={false} 
                    tick={{ fill: '#64748b', fontSize: 10, fontWeight: 600 }}
                    dy={10}
                  />
                  <YAxis 
                    axisLine={false} 
                    tickLine={false} 
                    tick={{ fill: '#64748b', fontSize: 10 }} 
                  />
                  <Tooltip 
                    cursor={{ fill: 'rgba(238, 189, 43, 0.05)' }}
                    contentStyle={{ backgroundColor: '#221d10', border: '1px solid rgba(238, 189, 43, 0.2)', borderRadius: '8px' }}
                    itemStyle={{ color: '#eebd2b', fontWeight: 'bold' }}
                  />
                  <Bar dataKey="amount" radius={[4, 4, 0, 0]}>
                    {honeyData.map((entry, index) => (
                      <Cell 
                        key={`cell-${index}`} 
                        fill={index === honeyData.length - 1 ? '#eebd2b' : `rgba(238, 189, 43, ${0.2 + (index * 0.1)})`} 
                      />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Pest Monitoring */}
          <div className="lg:col-span-5 bg-primary/5 border border-white/10 p-6 rounded-2xl shadow-sm">
            <div className="flex items-center justify-between mb-6">
              <h3 className="font-bold text-lg">Pest Monitoring</h3>
              <button className="text-xs text-primary font-bold hover:underline">View History</button>
            </div>
            <div className="space-y-4">
              {alerts.map((alert) => (
                <div key={alert.id} className={cn(
                  "flex items-start gap-4 p-4 rounded-xl border transition-all",
                  alert.type === 'high' 
                    ? "bg-red-500/10 border-red-500/20" 
                    : "bg-orange-500/10 border-orange-500/20"
                )}>
                  {alert.type === 'high' ? (
                    <AlertCircle className="w-5 h-5 text-red-500 shrink-0 mt-0.5" />
                  ) : (
                    <AlertTriangle className="w-5 h-5 text-orange-500 shrink-0 mt-0.5" />
                  )}
                  <div className="flex-1">
                    <div className="flex justify-between items-center mb-1">
                      <p className={cn(
                        "text-sm font-bold",
                        alert.type === 'high' ? "text-red-400" : "text-orange-400"
                      )}>{alert.title}</p>
                      <span className={cn(
                        "text-[10px] font-black uppercase px-1.5 py-0.5 rounded",
                        alert.type === 'high' ? "bg-red-500 text-white" : "bg-orange-500 text-white"
                      )}>{alert.type === 'high' ? 'High' : 'Mid'}</span>
                    </div>
                    <p className="text-xs text-slate-400 leading-relaxed">{alert.description}</p>
                    <p className="text-[10px] text-slate-500 mt-2 font-medium">{alert.timestamp}</p>
                  </div>
                </div>
              ))}
              
              <div className="flex items-center gap-4 p-4 rounded-xl bg-emerald-500/10 border border-emerald-500/20">
                <CheckCircle2 className="w-5 h-5 text-emerald-500 shrink-0" />
                <div>
                  <p className="text-sm font-bold text-emerald-400">Other Hives Clear</p>
                  <p className="text-xs text-slate-400">No significant pest activity detected in 22 hives.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function StatCard({ title, value, trend, trendUp, icon }: { title: string, value: string, trend: string, trendUp: boolean, icon: React.ReactNode }) {
  return (
    <div className="bg-primary/5 border border-white/10 p-6 rounded-2xl shadow-sm group hover:border-primary/30 transition-all">
      <div className="flex items-center justify-between mb-4">
        <span className="text-sm font-semibold text-slate-400">{title}</span>
        <div className="p-2 rounded-lg bg-primary/10 group-hover:bg-primary/20 transition-colors">
          {icon}
        </div>
      </div>
      <div className="flex items-end gap-2">
        <span className="text-3xl font-black text-white">{value}</span>
        <span className={cn(
          "text-sm font-bold pb-1 flex items-center gap-0.5",
          trendUp ? "text-emerald-400" : "text-slate-500"
        )}>
          {trendUp && <TrendingUp className="w-3 h-3" />}
          {trend}
        </span>
      </div>
    </div>
  );
}

function SensorGauge({ value, label, subLabel, color, percentage, icon }: { value: string, label: string, subLabel: string, color: string, percentage: number, icon: React.ReactNode }) {
  const radius = 15.9155;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (percentage / 100) * circumference;

  return (
    <div className="flex flex-col items-center text-center group">
      <div className="relative w-32 h-32 mb-4">
        <svg className="w-full h-full -rotate-90" viewBox="0 0 36 36">
          <circle
            className="text-white/5 stroke-current"
            cx="18"
            cy="18"
            r={radius}
            fill="none"
            strokeWidth="3"
          />
          <motion.circle
            initial={{ strokeDashoffset: circumference }}
            animate={{ strokeDashoffset: offset }}
            transition={{ duration: 1.5, ease: "easeOut" }}
            style={{ stroke: color }}
            className="stroke-current"
            cx="18"
            cy="18"
            r={radius}
            fill="none"
            strokeWidth="3"
            strokeDasharray={circumference}
            strokeLinecap="round"
          />
        </svg>
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <div className="p-1.5 rounded-full bg-white/5 mb-1 group-hover:scale-110 transition-transform" style={{ color }}>
            {icon}
          </div>
          <span className="text-2xl font-black text-white">{value}</span>
          <span className="text-[10px] text-slate-500 font-bold uppercase tracking-wider">{label}</span>
        </div>
      </div>
      <p className="text-sm font-bold text-slate-200">{label}</p>
      <p className="text-xs font-semibold" style={{ color: subLabel === 'Optimal Range' || subLabel === 'Stable' ? '#34d399' : '#fb923c' }}>
        {subLabel}
      </p>
    </div>
  );
}
