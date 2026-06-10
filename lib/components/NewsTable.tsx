import { NewsItem } from '@/lib/data';

interface NewsTableProps {
  items: NewsItem[];
}

export default function NewsTable({ items }: NewsTableProps) {
  return (
    <div className="overflow-x-auto">
      <table className="min-w-full divide-y divide-slate-700">
        <thead>
          <tr>
            <th className="px-4 py-3 text-left text-xs font-medium uppercase tracking-wider text-slate-400">Headline</th>
            <th className="px-4 py-3 text-left text-xs font-medium uppercase tracking-wider text-slate-400">Category</th>
            <th className="px-4 py-3 text-left text-xs font-medium uppercase tracking-wider text-slate-400">Source</th>
            <th className="px-4 py-3 text-left text-xs font-medium uppercase tracking-wider text-slate-400">Time</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-slate-700">
          {items.map((item) => (
            <tr key={item.id} className="hover:bg-slate-700/50 transition-colors">
              <td className="px-4 py-3 text-sm font-medium text-white">{item.headline}</td>
              <td className="px-4 py-3 text-sm text-slate-300">{item.category}</td>
              <td className="px-4 py-3 text-sm text-slate-300">{item.source}</td>
              <td className="px-4 py-3 text-sm text-slate-400">{new Date(item.timestamp).toLocaleString()}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
