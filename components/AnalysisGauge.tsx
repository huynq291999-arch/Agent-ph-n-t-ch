import React from 'react';

interface AnalysisGaugeProps {
  score: number;
}

export const AnalysisGauge: React.FC<AnalysisGaugeProps> = ({ score }) => {
  // Normalize score (-10 to 10) to percentage (0 to 100) for the bar
  // -10 -> 0%
  // 0 -> 50%
  // 10 -> 100%
  const percentage = ((score + 10) / 20) * 100;

  let colorClass = 'bg-gray-500';
  let textClass = 'text-gray-400';
  let label = 'TRUNG LẬP';

  if (score >= 4) {
    colorClass = 'bg-green-500 shadow-[0_0_15px_rgba(34,197,94,0.6)]';
    textClass = 'text-green-400';
    label = score >= 8 ? 'MUA MẠNH' : 'TÍCH CỰC';
  } else if (score <= -4) {
    colorClass = 'bg-red-500 shadow-[0_0_15px_rgba(239,68,68,0.6)]';
    textClass = 'text-red-400';
    label = score <= -8 ? 'BÁN MẠNH' : 'TIÊU CỰC';
  } else {
    colorClass = 'bg-gold-500 shadow-[0_0_15px_rgba(234,179,8,0.4)]';
    textClass = 'text-gold-500';
    label = 'TRUNG LẬP / CHỜ';
  }

  return (
    <div className="flex flex-col items-center justify-center p-6 bg-slate-900 rounded-xl border border-slate-800 relative overflow-hidden">
      <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-slate-700 to-transparent opacity-50"></div>
      
      <h3 className="text-slate-400 text-xs font-mono tracking-widest uppercase mb-4">Chỉ Số Cảm Xúc</h3>
      
      <div className="relative w-full max-w-xs h-4 bg-slate-800 rounded-full mb-6">
        {/* Center Marker */}
        <div className="absolute left-1/2 top-0 bottom-0 w-0.5 bg-slate-600 transform -translate-x-1/2 z-10"></div>
        
        {/* The Bar */}
        <div 
          className={`absolute top-0 bottom-0 rounded-full transition-all duration-1000 ease-out ${colorClass}`}
          style={{ 
            left: score < 0 ? `${percentage}%` : '50%',
            right: score > 0 ? `${100 - percentage}%` : '50%',
            width: 'auto'
          }}
        ></div>
        
        {/* The Knob */}
        <div 
          className="absolute top-1/2 w-6 h-6 bg-white border-4 border-slate-900 rounded-full transform -translate-y-1/2 -translate-x-1/2 transition-all duration-1000 ease-out z-20 shadow-lg"
          style={{ left: `${percentage}%` }}
        ></div>
      </div>

      <div className="text-center">
        <div className={`text-5xl font-bold mb-1 font-mono ${textClass}`}>
          {score > 0 ? '+' : ''}{score}
        </div>
        <div className={`text-sm font-bold tracking-widest uppercase ${textClass}`}>
          {label}
        </div>
      </div>
    </div>
  );
};