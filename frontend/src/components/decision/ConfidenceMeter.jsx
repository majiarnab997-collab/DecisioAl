import React from 'react';

export const ConfidenceMeter = ({ confidence = 85, size = 'md' }) => {
  let color = 'text-emerald-600 bg-emerald-50 border-emerald-200';
  let barColor = 'bg-emerald-500';

  if (confidence < 60) {
    color = 'text-rose-600 bg-rose-50 border-rose-200';
    barColor = 'bg-rose-500';
  } else if (confidence < 80) {
    color = 'text-amber-600 bg-amber-50 border-amber-200';
    barColor = 'bg-amber-500';
  }

  return (
    <div className="flex items-center gap-3">
      <div className="w-28 bg-slate-200 rounded-full h-2.5 overflow-hidden">
        <div
          className={`h-2.5 rounded-full transition-all duration-500 ${barColor}`}
          style={{ width: `${Math.min(100, Math.max(0, confidence))}%` }}
        ></div>
      </div>
      <span className={`inline-flex items-center px-2 py-0.5 rounded-md text-xs font-bold border ${color}`}>
        {confidence}% Confidence
      </span>
    </div>
  );
};

export default ConfidenceMeter;
