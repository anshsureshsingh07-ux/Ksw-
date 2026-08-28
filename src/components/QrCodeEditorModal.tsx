import React from 'react';
import { X } from 'lucide-react';
import { QrCodeEditorPage } from '../pages/QrCodeEditorPage';
import { QrEditorConfig } from '../utils/qrCanvas';

interface QrCodeEditorModalProps {
  isOpen: boolean;
  onClose: () => void;
  initialConfig?: Partial<QrEditorConfig>;
  onNavigate?: (page: string, params?: any) => void;
}

export const QrCodeEditorModal: React.FC<QrCodeEditorModalProps> = ({
  isOpen,
  onClose,
  initialConfig,
  onNavigate,
}) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-2 sm:p-4 bg-slate-950/80 backdrop-blur-xs animate-in fade-in duration-200">
      <div
        id="qr-code-editor-modal"
        className="bg-slate-900 rounded-3xl border border-slate-700 shadow-2xl max-w-6xl w-full overflow-hidden flex flex-col max-h-[96vh]"
      >
        {/* Modal Top Header */}
        <div className="px-6 py-4 border-b border-slate-800 flex items-center justify-between bg-slate-950 text-white">
          <div className="flex items-center gap-3">
            <span className="w-3 h-3 rounded-full bg-blue-500"></span>
            <h3 className="text-base font-bold text-slate-100">
              QR Code Photo Editor & Poster Studio
            </h3>
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-xl text-slate-400 hover:text-white hover:bg-slate-800 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Body */}
        <div className="overflow-y-auto flex-1 bg-slate-50">
          <QrCodeEditorPage initialConfig={initialConfig} onNavigate={onNavigate} />
        </div>
      </div>
    </div>
  );
};
