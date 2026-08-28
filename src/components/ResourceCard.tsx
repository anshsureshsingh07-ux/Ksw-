import React from 'react';
import { StudyResource } from '../types';
import { useAuth } from '../context/AuthContext';
import { useBrainrot } from '../context/BrainrotContext';
import {
  FileText,
  Lock,
  BookOpen,
  Eye,
  CheckCircle2,
  Sparkles,
  Crown,
} from 'lucide-react';

interface ResourceCardProps {
  resource: StudyResource;
  onOpen: (resource: StudyResource) => void;
  onUpgradePlan: (plan: string) => void;
}

export const ResourceCard: React.FC<ResourceCardProps> = ({
  resource,
  onOpen,
  onUpgradePlan,
}) => {
  const { user } = useAuth();
  const { isBrainrot } = useBrainrot();
  const userRole = user?.role || 'free';

  const hasAccess =
    resource.accessLevel === 'free' ||
    userRole === 'admin' ||
    (resource.accessLevel === 'basic' && ['basic', 'pro', 'elite'].includes(userRole)) ||
    (resource.accessLevel === 'pro' && ['pro', 'elite'].includes(userRole)) ||
    (resource.accessLevel === 'elite' && userRole === 'elite');

  const getCategoryIcon = (category: string) => {
    switch (category) {
      case 'handwritten_notes':
        return <BookOpen className="w-4 h-4 text-emerald-600" />;
      case 'pdf':
        return <FileText className="w-4 h-4 text-blue-600" />;
      case 'questions':
        return <Sparkles className="w-4 h-4 text-amber-600" />;
      case 'revision':
        return <CheckCircle2 className="w-4 h-4 text-indigo-600" />;
      default:
        return <FileText className="w-4 h-4 text-slate-600" />;
    }
  };

  const getTierBadge = () => {
    switch (resource.accessLevel) {
      case 'free':
        return <span className="px-2 py-0.5 rounded text-[11px] font-bold bg-emerald-100 text-emerald-800">FREE</span>;
      case 'basic':
        return <span className="px-2 py-0.5 rounded text-[11px] font-bold bg-blue-100 text-blue-800">BASIC (₹29)</span>;
      case 'pro':
        return <span className="px-2 py-0.5 rounded text-[11px] font-bold bg-amber-100 text-amber-800 flex items-center gap-1"><Crown className="w-3 h-3 text-amber-600" /> PRO (₹50)</span>;
      case 'elite':
        return <span className="px-2 py-0.5 rounded text-[11px] font-bold bg-purple-100 text-purple-800 flex items-center gap-1"><Crown className="w-3 h-3 text-purple-600" /> ELITE (₹150)</span>;
    }
  };

  return (
    <div
      id={`resource-card-${resource.id}`}
      className="bg-white rounded-2xl border border-slate-200/90 shadow-xs hover:shadow-md transition-all duration-200 flex flex-col justify-between overflow-hidden group hover:border-blue-300"
    >
      <div className="p-5">
        {/* Top meta */}
        <div className="flex items-center justify-between gap-2 mb-3">
          <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-slate-100 text-slate-700 text-xs font-semibold">
            {getCategoryIcon(resource.category)}
            <span className="capitalize">{resource.category.replace('_', ' ')}</span>
          </div>
          {getTierBadge()}
        </div>

        {/* Subject tag */}
        <div className="text-[11px] font-bold uppercase tracking-wider text-blue-600 mb-1">
          {resource.subject}
        </div>

        {/* Title */}
        <h4 className="text-base font-bold text-slate-900 line-clamp-2 group-hover:text-blue-600 transition-colors leading-snug">
          {resource.title}
        </h4>

        {/* Description */}
        <p className="text-xs text-slate-500 mt-2 line-clamp-2 leading-relaxed">
          {resource.description}
        </p>

        {/* Resource specs */}
        <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between text-[11px] text-slate-400 font-medium">
          <span>{resource.pagesCount ? `${resource.pagesCount} Pages` : 'Comprehensive'}</span>
          <span>•</span>
          <span>{resource.fileSize || '3.5 MB'}</span>
          <span>•</span>
          <span>{resource.downloadsCount || 0} Downloads</span>
        </div>
      </div>

      {/* Action Footer */}
      <div className="px-5 py-3.5 bg-slate-50/80 border-t border-slate-100 flex items-center justify-between gap-2">
        {hasAccess ? (
          <button
            onClick={() => onOpen(resource)}
            className="w-full inline-flex items-center justify-center gap-2 py-2 px-3.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-semibold shadow-xs transition-colors"
          >
            <Eye className="w-4 h-4" />
            <span>{isBrainrot ? 'PADH LE ISE 📖' : 'Open & Read'}</span>
          </button>
        ) : (
          <div className="w-full flex items-center gap-2">
            <button
              onClick={() => onOpen(resource)}
              className="flex-1 inline-flex items-center justify-center gap-1.5 py-2 px-2.5 rounded-xl border border-slate-300 text-slate-700 hover:bg-slate-100 text-xs font-medium transition-colors"
            >
              <Eye className="w-3.5 h-3.5" />
              <span>Preview</span>
            </button>
            <button
              onClick={() => onUpgradePlan(resource.accessLevel)}
              className="flex-1 inline-flex items-center justify-center gap-1.5 py-2 px-2.5 rounded-xl bg-amber-500 hover:bg-amber-600 text-white text-xs font-bold shadow-xs transition-colors"
            >
              <Lock className="w-3.5 h-3.5" />
              <span>{isBrainrot ? 'UNLOCK (PADHNA HAI) 💀' : 'Unlock'}</span>
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
