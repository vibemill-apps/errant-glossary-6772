import { Stat } from '@/lib/data';

interface StatCardProps {
  stat: Stat;
}

const colorMap: Record<string, string> = {
  red: 'border-red-500 bg-red-900/20',
  amber: 'border-amber-500 bg-amber-900/20',
  emerald: 'border-emerald-500 bg-emerald-900/20',
  blue: 'border-blue-500 bg-blue-900/20',
  slate: 'border-slate-500 bg-slate-800/50',
};

export default function StatCard({ stat }: StatCardProps) {
  const colorClass = stat.color ? colorMap[stat.color] : 'border-slate-600 bg-slate-800/50';
  return (
    <div className={`relative rounded-xl border p-4 ${colorClass} transition hover:scale-[1.02] hover:shadow-lg group`}>
      <div className="flex items-center justify-between">
        <span className="text-xs font-medium uppercase tracking-wider text-slate-400">{stat.label}</span>
        {stat.trend && (
          <span className="text-xs font-bold text-slate-300 opacity-0 group-hover:opacity-100 transition-opacity">{stat.trend}</span>
        )}
      </div>
      <div className="mt-2 flex items-baseline gap-2">
        <span className="text-3xl font-bold text-white">{stat.value}</span>
        {stat.sublabel && <span className="text-xs text-slate-400">{stat.sublabel}</span>}
      </div>
    </div>
  );
}
