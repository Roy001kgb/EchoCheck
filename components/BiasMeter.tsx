import React from 'react';

interface BiasMeterProps {
  score: number;
  label: string;
}

const BiasMeter: React.FC<BiasMeterProps> = ({ score, label }) => {
  // Normalize score from -10 (far-left) to 10 (far-right) into a 0-100 percentage
  const positionPercent = ((score + 10) / 20) * 100;
  const clampedPosition = Math.max(0, Math.min(100, positionPercent));

  const getScoreColorInfo = (s: number): { hex: string; textClass: string } => {
    if (s <= -2) return { hex: '#2563eb', textClass: 'text-blue-600' }; // blue-600
    if (s >= 2) return { hex: '#dc2626', textClass: 'text-red-600' };   // red-600
    return { hex: '#475569', textClass: 'text-slate-700' }; // slate-700
  };

  const scoreColorInfo = getScoreColorInfo(score);

  return (
    <div className="w-full my-4">
      <div className="flex justify-between text-sm font-semibold text-slate-500 px-1">
        <span>Leans Left</span>
        <span>Center</span>
        <span>Leans Right</span>
      </div>
      <div className="relative h-2.5 mt-2 bg-gradient-to-r from-blue-500 via-slate-300 to-red-500 rounded-full">
        <div
          className="absolute top-1/2 -translate-y-1/2 w-5 h-5 rounded-full border-4 border-white shadow-lg transition-all duration-500 ease-out"
          style={{ 
            left: `calc(${clampedPosition}% - 10px)`,
            backgroundColor: scoreColorInfo.hex
          }}
          aria-label={`Bias score indicator at position ${score}`}
        ></div>
      </div>
       <div className="mt-3 text-center">
        <span className={`text-lg font-bold ${scoreColorInfo.textClass}`}>{label}</span>
        <span className="ml-2 text-slate-500 font-mono">({score > 0 ? '+' : ''}{score})</span>
      </div>
    </div>
  );
};

export default BiasMeter;