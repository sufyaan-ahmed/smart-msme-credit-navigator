'use client';

import { useState } from 'react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { CashflowData } from '@/lib/types';

interface CashflowChartProps {
  data: CashflowData;
}

type TimeRange = '30d' | '90d';

export function CashflowChart({ data }: CashflowChartProps) {
  const [timeRange, setTimeRange] = useState<TimeRange>('30d');

  const visibleMonths = timeRange === '30d' ? 1 : 3;
  const slicedData = {
    dates: data.dates.slice(-visibleMonths * 4),
    income: data.income.slice(-visibleMonths * 4),
    expenses: data.expenses.slice(-visibleMonths * 4),
  };

  const chartData = slicedData.dates.map((date, i) => ({
    name: date,
    income: slicedData.income[i],
    expenses: slicedData.expenses[i],
  }));

  const formatPKR = (value: number) => {
    if (value >= 1000000) return `${(value / 1000000).toFixed(1)}M`;
    if (value >= 1000) return `${(value / 1000).toFixed(0)}K`;
    return value.toString();
  };

  return (
    <div className="bg-card rounded-xl p-4 md:p-6 border border-border shadow-sm">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-4 md:mb-6">
        <h3 className="text-sm font-medium text-slate">Cashflow Forecast</h3>
        
        <div className="flex bg-muted rounded-lg p-1 self-start sm:self-auto">
          <button
            onClick={() => setTimeRange('30d')}
            className={`px-3 py-1 text-xs font-medium rounded-md transition-colors ${
              timeRange === '30d'
                ? 'bg-card text-ink shadow-sm'
                : 'text-slate hover:text-ink'
            }`}
          >
            30 days
          </button>
          <button
            onClick={() => setTimeRange('90d')}
            className={`px-3 py-1 text-xs font-medium rounded-md transition-colors ${
              timeRange === '90d'
                ? 'bg-card text-ink shadow-sm'
                : 'text-slate hover:text-ink'
            }`}
          >
            90 days
          </button>
        </div>
      </div>

      <div className="h-48 sm:h-56 md:h-64">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={chartData} margin={{ top: 5, right: 5, left: -20, bottom: 0 }}>
            <defs>
              <linearGradient id="incomeGradient" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#059669" stopOpacity={0.2} />
                <stop offset="95%" stopColor="#059669" stopOpacity={0} />
              </linearGradient>
              <linearGradient id="expenseGradient" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#E11D48" stopOpacity={0.2} />
                <stop offset="95%" stopColor="#E11D48" stopOpacity={0} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" />
            <XAxis 
              dataKey="name" 
              tick={{ fontSize: 10, fill: '#64748B' }}
              tickLine={false}
              axisLine={{ stroke: '#E2E8F0' }}
              interval="preserveStartEnd"
            />
            <YAxis 
              tickFormatter={formatPKR}
              tick={{ fontSize: 10, fill: '#64748B' }}
              tickLine={false}
              axisLine={false}
            />
            <Tooltip 
              formatter={(value) => [`PKR ${formatPKR(Number(value))}`, '']}
              contentStyle={{ 
                backgroundColor: '#FFFFFF',
                border: '1px solid #E2E8F0',
                borderRadius: '8px',
                fontSize: '12px',
              }}
            />
            <Area
              type="monotone"
              dataKey="income"
              stroke="#059669"
              strokeWidth={2}
              fill="url(#incomeGradient)"
              name="Income"
            />
            <Area
              type="monotone"
              dataKey="expenses"
              stroke="#E11D48"
              strokeWidth={2}
              fill="url(#expenseGradient)"
              name="Expenses"
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>

      <div className="flex items-center justify-center gap-4 md:gap-6 mt-3 md:mt-4">
        <div className="flex items-center gap-2">
          <div className="w-2.5 h-2.5 md:w-3 md:h-3 rounded-full bg-emerald" />
          <span className="text-xs text-slate">Income</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-2.5 h-2.5 md:w-3 md:h-3 rounded-full bg-rose" />
          <span className="text-xs text-slate">Expenses</span>
        </div>
      </div>
    </div>
  );
}
