import React from 'react';
import { Link } from 'react-router-dom';
import { Sparkles, Calendar, ArrowRight, Trash2, Award, ShieldCheck } from 'lucide-react';
import { Badge } from '../common/Card';

export const DecisionCard = ({ decision, onDelete }) => {
  const {
    _id,
    title,
    description,
    category = 'Education',
    ranking = [],
    aiRecommendation,
    status = 'calculated',
    createdAt,
  } = decision;

  const topOption = ranking[0];
  const recName = aiRecommendation?.recommendedOption || topOption?.alternativeName || 'Pending Calculation';
  const score = topOption?.score || 0;
  const confidence = aiRecommendation?.confidence || 0;

  const formattedDate = new Date(createdAt).toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  });

  return (
    <div className="bg-white border border-slate-200/90 rounded-2xl p-5 shadow-sm hover:shadow-md transition-all flex flex-col justify-between group">
      <div>
        {/* Top Meta Line */}
        <div className="flex items-center justify-between gap-2 mb-3">
          <Badge variant="indigo" size="sm">
            {category}
          </Badge>
          <div className="flex items-center gap-1.5 text-slate-400 text-xs">
            <Calendar className="w-3.5 h-3.5" />
            <span>{formattedDate}</span>
          </div>
        </div>

        {/* Title & Description */}
        <h3 className="font-bold text-slate-900 text-base group-hover:text-indigo-600 transition-colors line-clamp-1 mb-1">
          {title}
        </h3>
        {description && (
          <p className="text-xs text-slate-500 line-clamp-2 mb-4 leading-relaxed">
            {description}
          </p>
        )}

        {/* Recommendation Snapshot */}
        <div className="p-3 bg-slate-50 rounded-xl border border-slate-100 mb-4 space-y-1.5">
          <div className="flex items-center justify-between text-xs">
            <span className="text-slate-500 font-medium flex items-center gap-1">
              <Award className="w-3.5 h-3.5 text-indigo-600" /> Top Alternative:
            </span>
            <span className="font-bold text-indigo-700 bg-indigo-50 px-2 py-0.5 rounded">
              {score}/100 pts
            </span>
          </div>
          <p className="font-bold text-slate-900 text-sm truncate">{recName}</p>
        </div>
      </div>

      {/* Footer Actions */}
      <div className="pt-3 border-t border-slate-100 flex items-center justify-between">
        <div className="flex items-center gap-2 text-xs">
          {status === 'analyzed' ? (
            <span className="inline-flex items-center gap-1 font-semibold text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded-full border border-emerald-200">
              <Sparkles className="w-3 h-3 text-emerald-500" /> Analyzed ({confidence}%)
            </span>
          ) : (
            <span className="text-slate-500 bg-slate-100 px-2 py-0.5 rounded-full text-[11px] font-medium">
              Calculated
            </span>
          )}
        </div>

        <div className="flex items-center gap-1.5">
          {onDelete && (
            <button
              onClick={() => onDelete(_id, title)}
              className="p-2 text-slate-400 hover:text-rose-600 hover:bg-rose-50 rounded-lg transition-colors"
              title="Delete decision"
            >
              <Trash2 className="w-4 h-4" />
            </button>
          )}

          <Link
            to={`/decisions/${_id}/analysis`}
            className="inline-flex items-center gap-1 px-3 py-1.5 text-xs font-bold text-indigo-600 hover:text-indigo-800 bg-indigo-50 hover:bg-indigo-100 rounded-lg transition-colors"
          >
            <span>View Analysis</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>
      </div>
    </div>
  );
};

export default DecisionCard;
