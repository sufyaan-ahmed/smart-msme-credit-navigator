'use client';

import { useEffect, useState } from 'react';

interface ScoreGaugeProps {
  score: number;
  riskLevel: 'low' | 'medium' | 'high';
}

const riskColors = {
  low: { color: '#059669', label: 'Low Risk' },
  medium: { color: '#D97706', label: 'Medium Risk' },
  high: { color: '#E11D48', label: 'High Risk' },
};

export function ScoreGauge({ score, riskLevel }: ScoreGaugeProps) {
  const [animatedScore, setAnimatedScore] = useState(0);
  const { color, label } = riskColors[riskLevel];

  useEffect(() => {
    const duration = 1000;
    const steps = 60;
    const increment = score / steps;
    let current = 0;
    const timer = setInterval(() => {
      current += increment;
      if (current >= score) {
        setAnimatedScore(score);
        clearInterval(timer);
      } else {
        setAnimatedScore(Math.floor(current));
      }
    }, duration / steps);

    return () => clearInterval(timer);
  }, [score]);

  const progress = (animatedScore / 1000) * 180;
  const circumference = Math.PI * 90;
  const strokeDashoffset = circumference - (progress / 180) * circumference;

  return (
    <div className="bg-card rounded-xl p-4 md:p-6 border border-border shadow-sm">
      <h3 className="text-sm font-medium text-slate mb-4">Credit Score</h3>
      
      <div className="flex flex-col items-center">
        <div className="relative w-36 h-24 md:w-48 md:h-28">
          <svg viewBox="0 0 200 110" className="w-full h-full">
            <path
              d="M 10 100 A 90 90 0 0 1 190 100"
              fill="none"
              stroke="#E2E8F0"
              strokeWidth="12"
              strokeLinecap="round"
            />
            <path
              d="M 10 100 A 90 90 0 0 1 190 100"
              fill="none"
              stroke={color}
              strokeWidth="12"
              strokeLinecap="round"
              strokeDasharray={circumference}
              strokeDashoffset={strokeDashoffset}
              className="transition-all duration-1000 ease-out"
            />
            <defs>
              <pattern id="dotGrid" x="0" y="0" width="8" height="8" patternUnits="userSpaceOnUse">
                <circle cx="4" cy="4" r="1" fill="#E2E8F0" />
              </pattern>
            </defs>
            <path
              d="M 20 100 A 80 80 0 0 1 180 100"
              fill="url(#dotGrid)"
            />
          </svg>
          <div className="absolute inset-0 flex flex-col items-center justify-end pb-1">
            <span className="font-mono text-3xl md:text-4xl font-bold text-ink">
              {animatedScore}
            </span>
          </div>
        </div>
        <div 
          className="mt-2 px-3 md:px-4 py-1 md:py-1.5 rounded-full text-xs md:text-sm font-medium"
          style={{ backgroundColor: `${color}15`, color }}
        >
          {label}
        </div>
        <div className="flex justify-between w-full max-w-36 md:max-w-48 mt-3 md:mt-4 text-xs text-slate">
          <span>0</span>
          <span>500</span>
          <span>1000</span>
        </div>
      </div>
    </div>
  );
}
