import React from 'react';
import { Link } from 'react-router-dom';
import { Network, BrainCircuit } from 'lucide-react';

export const Logo = ({ className = '', to = '/', isLink = true }) => {
  const content = (
    <div className={`flex items-center gap-2.5 font-bold tracking-tight text-slate-900 ${className}`}>
      <div className="flex items-center justify-center w-8 h-8 rounded-lg bg-indigo-600 text-white shadow-sm shadow-indigo-200">
        <Network className="w-5 h-5" />
      </div>
      <div className="flex items-baseline">
        <span className="text-xl font-extrabold text-slate-900">Decisio</span>
        <span className="text-xl font-extrabold text-indigo-600">AI</span>
      </div>
    </div>
  );

  if (!isLink) return content;

  return (
    <Link to={to} className="inline-flex items-center focus:outline-none">
      {content}
    </Link>
  );
};

export default Logo;
