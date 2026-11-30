import React from 'react';

export interface StatItem {
  label: string;
  value: number;
  helper: string;
  accent?: 'blue' | 'red' | 'amber' | 'teal';
}

interface StatsOverviewProps {
  items: StatItem[];
}

export const StatsOverview: React.FC<StatsOverviewProps> = ({ items }) => (
  <section className="stats-grid" aria-label="Dashboard summary">
    {items.map((item) => (
      <div key={item.label} className={`stat-card stat-${item.accent ?? 'blue'}`}>
        <span className="stat-label">{item.label}</span>
        <strong className="stat-value">{item.value}</strong>
        <span className="stat-helper">{item.helper}</span>
      </div>
    ))}
  </section>
);
