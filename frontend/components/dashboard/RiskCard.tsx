import { CheckCircle, AlertTriangle } from 'lucide-react';
import { RiskFactor } from '@/lib/types';

interface RiskCardProps {
  factors: RiskFactor[];
}

export function RiskCard({ factors }: RiskCardProps) {
  const positiveFactors = factors.filter(f => f.type === 'positive');
  const negativeFactors = factors.filter(f => f.type === 'negative');

  return (
    <div className="bg-card rounded-xl p-4 md:p-6 border border-border shadow-sm">
      <h3 className="text-sm font-medium text-slate mb-4">Risk Assessment</h3>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 md:gap-6">
        {/* Positive Factors */}
        <div>
          <div className="flex items-center gap-2 mb-3">
            <CheckCircle className="w-4 h-4 text-emerald" />
            <h4 className="text-sm font-medium text-emerald">Strengths</h4>
          </div>
          <ul className="space-y-2 md:space-y-3">
            {positiveFactors.map((factor, i) => (
              <li key={i} className="flex gap-2 md:gap-3">
                <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-emerald flex-shrink-0" />
                <div>
                  <p className="text-sm font-medium text-ink">{factor.label}</p>
                  <p className="text-xs text-slate mt-0.5">{factor.description}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>

        {/* Negative Factors */}
        <div>
          <div className="flex items-center gap-2 mb-3">
            <AlertTriangle className="w-4 h-4 text-rose" />
            <h4 className="text-sm font-medium text-rose">Risks</h4>
          </div>
          <ul className="space-y-2 md:space-y-3">
            {negativeFactors.map((factor, i) => (
              <li key={i} className="flex gap-2 md:gap-3">
                <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-rose flex-shrink-0" />
                <div>
                  <p className="text-sm font-medium text-ink">{factor.label}</p>
                  <p className="text-xs text-slate mt-0.5">{factor.description}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {factors.length === 0 && (
        <div className="text-center py-6 md:py-8 text-slate">
          <p className="text-sm">Upload data to see risk analysis</p>
        </div>
      )}
    </div>
  );
}
