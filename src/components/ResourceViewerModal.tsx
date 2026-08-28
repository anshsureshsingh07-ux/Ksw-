import React, { useState } from 'react';
import { StudyResource } from '../types';
import { useAuth } from '../context/AuthContext';
import { useBrainrot } from '../context/BrainrotContext';
import {
  X,
  Lock,
  Download,
  BookOpen,
  FileText,
  CheckCircle2,
  Crown,
  Sparkles,
  Printer,
  Share2,
} from 'lucide-react';

interface ResourceViewerModalProps {
  resource: StudyResource | null;
  onClose: () => void;
  onUpgradePlan: (plan: string) => void;
}

export const ResourceViewerModal: React.FC<ResourceViewerModalProps> = ({
  resource,
  onClose,
  onUpgradePlan,
}) => {
  const { user } = useAuth();
  const { isBrainrot, recordResourceDownload } = useBrainrot();
  const [downloadSuccess, setDownloadSuccess] = useState(false);

  if (!resource) return null;

  const userRole = user?.role || 'free';
  const hasAccess =
    resource.accessLevel === 'free' ||
    userRole === 'admin' ||
    (resource.accessLevel === 'basic' && ['basic', 'pro', 'elite'].includes(userRole)) ||
    (resource.accessLevel === 'pro' && ['pro', 'elite'].includes(userRole)) ||
    (resource.accessLevel === 'elite' && userRole === 'elite');

  const handleDownload = () => {
    // Record download event in Brainrot context to trigger hilarious toast
    recordResourceDownload(resource.title);

    // Generate text blob for download
    const content = resource.fullContent || resource.previewContent || '';
    const blob = new Blob([`${resource.title}\nKRISHNA STUDY WALLAH\n\n${content}`], {
      type: 'text/plain;charset=utf-8',
    });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `${resource.title.replace(/[^a-zA-Z0-9]/g, '_')}.txt`;
    link.click();
    URL.revokeObjectURL(url);
    setDownloadSuccess(true);
    setTimeout(() => setDownloadSuccess(false), 3000);
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/70 backdrop-blur-xs animate-in fade-in duration-200">
      <div
        id="resource-viewer-modal"
        className="bg-white rounded-2xl shadow-2xl border border-slate-200 w-full max-w-4xl max-h-[90vh] flex flex-col overflow-hidden"
      >
        {/* Header */}
        <div className="px-6 py-4 border-b border-slate-200 flex items-center justify-between bg-slate-50">
          <div className="flex items-center gap-3 pr-4">
            <div className="w-10 h-10 rounded-xl bg-blue-100 text-blue-700 flex items-center justify-center font-bold">
              <FileText className="w-5 h-5" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="px-2 py-0.5 rounded text-[11px] font-semibold uppercase tracking-wider bg-slate-200 text-slate-700">
                  {resource.subject}
                </span>
                <span
                  className={`px-2 py-0.5 rounded text-[11px] font-bold uppercase tracking-wider ${
                    resource.accessLevel === 'free'
                      ? 'bg-emerald-100 text-emerald-800'
                      : resource.accessLevel === 'basic'
                      ? 'bg-blue-100 text-blue-800'
                      : resource.accessLevel === 'pro'
                      ? 'bg-indigo-100 text-indigo-800'
                      : 'bg-purple-100 text-purple-800'
                  }`}
                >
                  {resource.accessLevel} Tier
                </span>
              </div>
              <h3 className="text-base sm:text-lg font-bold text-slate-900 line-clamp-1 mt-0.5">
                {resource.title}
              </h3>
            </div>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            {hasAccess && (
              <>
                <button
                  onClick={handlePrint}
                  className="hidden sm:inline-flex items-center gap-1 px-3 py-1.5 rounded-lg border border-slate-300 text-slate-700 hover:bg-slate-100 text-xs font-medium transition-colors"
                  title="Print Resource"
                >
                  <Printer className="w-3.5 h-3.5" />
                  <span>Print</span>
                </button>
                <button
                  onClick={handleDownload}
                  className="inline-flex items-center gap-1 px-3.5 py-1.5 rounded-lg bg-blue-600 hover:bg-blue-700 text-white text-xs font-semibold shadow-xs transition-colors"
                >
                  <Download className="w-3.5 h-3.5" />
                  <span>{downloadSuccess ? 'Downloaded!' : 'Download Resource'}</span>
                </button>
              </>
            )}
            <button
              onClick={onClose}
              className="p-1.5 rounded-lg text-slate-500 hover:text-slate-900 hover:bg-slate-200 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Content Body */}
        <div className="p-6 overflow-y-auto flex-1 space-y-6">
          <p className="text-sm text-slate-600 leading-relaxed">{resource.description}</p>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 bg-slate-50 p-3.5 rounded-xl border border-slate-100 text-xs">
            <div>
              <span className="text-slate-600 font-medium">Format:</span>
              <p className="font-semibold text-slate-800 capitalize mt-0.5">
                {resource.category.replace('_', ' ')}
              </p>
            </div>
            <div>
              <span className="text-slate-600 font-medium">Pages:</span>
              <p className="font-semibold text-slate-800 mt-0.5">{resource.pagesCount || '12'} Pages</p>
            </div>
            <div>
              <span className="text-slate-600 font-medium">File Size:</span>
              <p className="font-semibold text-slate-800 mt-0.5">{resource.fileSize || '4.2 MB'}</p>
            </div>
            <div>
              <span className="text-slate-600 font-medium">Downloads:</span>
              <p className="font-semibold text-slate-800 mt-0.5">{resource.downloadsCount || '1000+'}</p>
            </div>
          </div>

          {/* Document Content Box */}
          <div className="relative border border-slate-200 rounded-xl bg-white p-5 sm:p-6 shadow-xs font-mono text-xs sm:text-sm whitespace-pre-wrap leading-relaxed text-slate-800 overflow-hidden">
            {hasAccess ? (
              <div>
                <div className="pb-4 mb-4 border-b border-slate-200 flex items-center justify-between font-sans text-xs text-slate-700">
                  <span>KRISHNA STUDY WALLAH • OFFICIAL STUDY MATERIAL</span>
                  <span className="text-emerald-800 font-semibold flex items-center gap-1">
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" /> Full Access Unlocked
                  </span>
                </div>
                {resource.fullContent || resource.previewContent}
              </div>
            ) : (
              <div className="relative">
                {/* Preview Content */}
                <div className="font-sans text-xs text-amber-700 font-bold mb-3">
                  PREVIEW SNIPPET (FREE ACCESS):
                </div>
                <div>{resource.previewContent}</div>

                {/* Locked overlay */}
                <div className="mt-6 pt-8 border-t border-dashed border-slate-300 relative">
                  <div className="filter blur-[3px] select-none opacity-40">
                    <p>
                      3. ADVANCED HIGHER-ORDER QUESTIONS AND TOPPER PROOFS...
                      Lorem ipsum dolor sit amet, consectetur adipiscing elit. Integer nec odio.
                      Praesent libero. Sed cursus ante dapibus diam. Sed nisi. Nulla quis sem at nibh
                      elementum imperdiet. Duis sagittis ipsum.
                    </p>
                    <p className="mt-4">
                      4. STEP-BY-STEP BOARD MARKING SCHEME & EXAMINER GUIDELINES...
                      Class aptent taciti sociosqu ad litora torquent per conubia nostra, per inceptos himenaeos.
                    </p>
                  </div>

                  {/* Lock Banner Card */}
                  <div className="absolute inset-0 flex items-center justify-center p-4">
                    <div className="bg-slate-900/90 backdrop-blur-md rounded-2xl p-6 text-center text-white max-w-md shadow-2xl border border-slate-700 space-y-4">
                      <div className="w-12 h-12 rounded-full bg-amber-500/20 text-amber-400 mx-auto flex items-center justify-center">
                        <Lock className="w-6 h-6" />
                      </div>
                      <div>
                        <h4 className="text-lg font-bold">Premium Resource Locked</h4>
                        <p className="text-xs text-slate-300 mt-1">
                          This complete study guide is exclusively accessible to{' '}
                          <strong className="text-amber-400 capitalize">
                            KSW {resource.accessLevel}
                          </strong>{' '}
                          and higher members.
                        </p>
                      </div>

                      <div className="pt-2">
                        <button
                          onClick={() => {
                            onClose();
                            onUpgradePlan(resource.accessLevel);
                          }}
                          className="w-full inline-flex items-center justify-center gap-2 py-3 px-5 rounded-xl bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-600 hover:to-orange-600 text-white font-bold text-sm shadow-lg transition-all"
                        >
                          <Crown className="w-4 h-4" />
                          <span>Unlock with KSW {resource.accessLevel.toUpperCase()}</span>
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Footer */}
        <div className="px-6 py-3 bg-slate-50 border-t border-slate-200 flex items-center justify-between text-xs text-slate-700">
          <span>Krishna Study Wallah • Dedicated to Student Success</span>
          <button
            onClick={onClose}
            className="text-slate-600 hover:text-slate-900 font-medium"
          >
            Close Viewer
          </button>
        </div>
      </div>
    </div>
  );
};
