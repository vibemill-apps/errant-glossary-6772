export interface Stat {
  label: string;
  value: string;
  sublabel?: string;
  color?: 'red' | 'amber' | 'emerald' | 'blue' | 'slate';
  trend?: string;
}

export interface NewsItem {
  id: string;
  headline: string;
  summary: string;
  source: string;
  timestamp: string;
  category: string;
}

export const stats: Stat[] = [
  {
    label: 'US Strikes',
    value: '5',
    sublabel: 'overnight June 9',
    color: 'red',
    trend: '↑ escalation',
  },
  {
    label: 'Helicopter Downed',
    value: '1',
    sublabel: 'Apache, 2 crew rescued',
    color: 'amber',
    trend: '● critical item',
  },
  {
    label: 'ICE Funding Bill',
    value: '$70B',
    sublabel: 'passed House Jun 9',
    color: 'emerald',
    trend: '→ sent to Trump',
  },
  {
    label: 'Congressional Split',
    value: '216-214',
    sublabel: 'party-line vote',
    color: 'blue',
    trend: '↓ narrow passage',
  },
  {
    label: 'Funding Duration',
    value: '3 yrs',
    sublabel: 'through Trump term',
    color: 'slate',
    trend: '● multi-year',
  },
];

export const newsItems: NewsItem[] = [
  {
    id: '1',
    headline: 'U.S. conducts strikes on Iran after helicopter downed',
    summary: 'Starting at 5 p.m., the U.S. strikes targeted Iranian air defense, ground control stations, and surveillance radar sites near the Strait of Hormuz.',
    source: 'NPR',
    timestamp: '2026-06-10T07:26:00Z',
    category: 'military',
  },
  {
    id: '2',
    headline: 'House passes $70B bill for ICE and Border Patrol funding',
    summary: 'The House narrowly passed the Secure America Act, directing roughly $70 billion to DHS for immigration enforcement through the remainder of Trump\'s term.',
    source: 'CNN',
    timestamp: '2026-06-09T18:00:00Z',
    category: 'politics',
  },
  {
    id: '3',
    headline: 'Trump warns of further strikes if Iran retaliates',
    summary: 'President Trump said the U.S. response was necessary to uphold credibility and warned of even harder strikes if Iran continues attacks.',
    source: 'Fox News',
    timestamp: '2026-06-10T03:00:00Z',
    category: 'military',
  },
  {
    id: '4',
    headline: 'Bill does not include anti-weaponization fund prohibition',
    summary: 'Some Republicans sought to block Trump\'s $1.8 billion \"anti-weaponization\" fund, but the provision was not included in the final package.',
    source: 'CNN',
    timestamp: '2026-06-09T20:00:00Z',
    category: 'politics',
  },
];
// idk
// hmm
