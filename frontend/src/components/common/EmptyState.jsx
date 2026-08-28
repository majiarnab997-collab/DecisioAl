import React from 'react';

export const EmptyState = ({
  icon: Icon,
  title,
  description,
  action,
  className = '',
}) => {
  return (
    <div className={`text-center py-12 px-4 rounded-2xl border border-dashed border-slate-300 bg-white/60 ${className}`}>
      {Icon && (
        <div className="mx-auto w-12 h-12 rounded-xl bg-slate-100 flex items-center justify-center text-slate-500 mb-4">
          <Icon className="w-6 h-6" />
        </div>
      )}
      {title && <h3 className="text-base font-semibold text-slate-900 mb-1">{title}</h3>}
      {description && <p className="text-xs sm:text-sm text-slate-500 max-w-sm mx-auto mb-5 leading-relaxed">{description}</p>}
      {action && <div className="flex justify-center">{action}</div>}
    </div>
  );
};

export default EmptyState;
