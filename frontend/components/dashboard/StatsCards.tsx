import { TrendingUp, TrendingDown, DollarSign, Receipt } from 'lucide-react';
import { StatsData } from '@/lib/types';

interface StatsCardsProps {
  stats: StatsData;
}

function formatPKR(amount: number): string {
  if (amount >= 1000000) {
    return `PKR ${(amount / 1000000).toFixed(1)}M`;
  }
  if (amount >= 1000) {
    return `PKR ${(amount / 1000).toFixed(0)}K`;
  }
  return `PKR ${amount}`;
}

export function StatsCards({ stats }: StatsCardsProps) {
  const cards = [
    {
      label: 'Monthly Revenue',
      value: formatPKR(stats.monthlyRevenue),
      icon: DollarSign,
      color: 'text-emerald',
      bgColor: 'bg-emerald/10',
    },
    {
      label: 'Monthly Expenses',
      value: formatPKR(stats.monthlyExpenses),
      icon: Receipt,
      color: 'text-rose',
      bgColor: 'bg-rose/10',
    },
    {
      label: 'Trend',
      value: `${stats.trend > 0 ? '+' : ''}${stats.trend}%`,
      icon: stats.trend > 0 ? TrendingUp : TrendingDown,
      color: stats.trend > 0 ? 'text-emerald' : 'text-rose',
      bgColor: stats.trend > 0 ? 'bg-emerald/10' : 'bg-rose/10',
    },
  ];

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3 md:gap-4">
      {cards.map((card) => {
        const Icon = card.icon;
        return (
          <div
            key={card.label}
            className="bg-card rounded-xl p-4 md:p-5 border border-border shadow-sm"
          >
            <div className="flex items-center justify-between">
              <div>
                <p className="text-xs md:text-sm text-slate">{card.label}</p>
                <p className="text-xl md:text-2xl font-display font-bold text-ink mt-1">
                  {card.value}
                </p>
              </div>
              <div className={`w-9 h-9 md:w-10 md:h-10 ${card.bgColor} rounded-lg flex items-center justify-center`}>
                <Icon className={`w-4 h-4 md:w-5 md:h-5 ${card.color}`} />
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
