"use client";

import { useState, useMemo } from 'react';
import { stats, newsItems, Stat, NewsItem } from '@/lib/data';
import StatCard from '@/lib/components/StatCard';
import NewsTable from '@/lib/components/NewsTable';

type Filter = 'all' | 'military' | 'politics';

export default function DashboardPage() {
  const [filter, setFilter] = useState<Filter>('all');

  const filteredNews = useMemo(() => {
    if (filter === 'all') return newsItems;
    return newsItems.filter((item) => item.category === filter);
  }, [filter]);

  return (
    <div className="min-h-screen bg-slate-1000 text-slate-200 p-6">
      {/* Header */}
      <header className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold text-white">Tracker: US-Iran Strikes & ICE Funding</h1>
          <p className="text-sm text-slate-400">Last updated: June 10, 2026, 7:26 AM ET</p>
        </div>
        <div className="flex items-center gap-2">
          <span className="inline-block w-3 h-3 bg-red-500 rounded-full animate-pulse"></span>
          <span className="text-xs text-slate-400">Live</span>
        </div>
      </header>

      {/* Stat Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-4 mb-8">
        {stats.map((stat, idx) => (
          <StatCard key={idx} stat={stat} />
        ))}
      </div>

      {/* Secondary Section: News with Filter */}
      <section className="bg-slate-800 rounded-xl p-4">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-semibold text-white">Latest News</h2>
          <div className="flex gap-2">
            {(['all', 'military', 'politics'] as Filter[]).map((f) => (
              <button
                key={f}
                onClick={() => setFilter(f)}
                className={`px-3 py-1 text-sm rounded-full transition-colors ${
                  filter === f
                    ? 'bg-blue-600 text-white'
                    : 'bg-slate-700 text-slate-300 hover:bg-slate-600'
                }`}
              >
                {f.charAt(0).toUpperCase() + f.slice(1)}
              </button>
            ))}
          </div>
        </div>
        <NewsTable items={filteredNews} />
      </section>
    </div>
  );
}
// nudge
