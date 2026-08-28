import React, { useState, useEffect, useRef, useCallback } from 'react';
import { useAuth } from '../context/AuthContext';
import {
  QrEditorConfig,
  DEFAULT_QR_CONFIG,
  renderQrToCanvas,
  downloadCanvas,
  copyCanvasToClipboard,
  printCanvas,
  getPayloadForConfig,
} from '../utils/qrCanvas';
import {
  QrCode,
  Download,
  Copy,
  Printer,
  Sparkles,
  Upload,
  Image as ImageIcon,
  Palette,
  Layout,
  Sliders,
  CheckCircle2,
  Check,
  RefreshCw,
  Eye,
  ExternalLink,
  ShieldCheck,
  Crown,
  Youtube,
  BookOpen,
  IndianRupee,
  Link as LinkIcon,
  ZoomIn,
  ZoomOut,
  Maximize2,
  Share2,
  HelpCircle,
  Save,
  Loader2,
  RotateCcw,
} from 'lucide-react';

interface QrCodeEditorPageProps {
  initialConfig?: Partial<QrEditorConfig>;
  onNavigate?: (page: string, params?: any) => void;
}

export const QrCodeEditorPage: React.FC<QrCodeEditorPageProps> = ({
  initialConfig,
  onNavigate,
}) => {
  const { user, token, settings } = useAuth();
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const logoInputRef = useRef<HTMLInputElement | null>(null);

  // Active configuration
  const [config, setConfig] = useState<QrEditorConfig>(() => ({
    ...DEFAULT_QR_CONFIG,
    upiVpa: settings?.upiId || DEFAULT_QR_CONFIG.upiVpa,
    upiName: settings?.upiAccountName || DEFAULT_QR_CONFIG.upiName,
    ...initialConfig,
  }));

  // Sidebar Tab
  const [activeTab, setActiveTab] = useState<'content' | 'photo' | 'colors' | 'frame' | 'filters'>('content');

  // Center logo custom image object
  const [customLogoImg, setCustomLogoImg] = useState<HTMLImageElement | null>(null);
  const [uploadedLogoName, setUploadedLogoName] = useState<string>('');

  // Status & Feedback
  const [isCopied, setIsCopied] = useState(false);
  const [isRendering, setIsRendering] = useState(false);
  const [saveStatusMsg, setSaveStatusMsg] = useState<string | null>(null);
  const [isSavingToAdmin, setIsSavingToAdmin] = useState(false);
  const [zoomLevel, setZoomLevel] = useState<number>(100);

  // Sync settings if initial load
  useEffect(() => {
    if (settings?.upiId && !initialConfig?.upiVpa) {
      setConfig((prev) => ({
        ...prev,
        upiVpa: settings.upiId,
        upiName: settings.upiAccountName || prev.upiName,
      }));
    }
  }, [settings, initialConfig]);

  // Re-render QR code canvas whenever config or logo changes
  const triggerRender = useCallback(async () => {
    if (!canvasRef.current) return;
    setIsRendering(true);
    try {
      await renderQrToCanvas(canvasRef.current, config, customLogoImg);
    } catch (e) {
      console.error('QR Render failed:', e);
    } finally {
      setIsRendering(false);
    }
  }, [config, customLogoImg]);

  useEffect(() => {
    triggerRender();
  }, [triggerRender]);

  // Preset Handlers
  const applyPreset = (presetName: string) => {
    if (presetName === 'pro-plan') {
      setConfig((prev) => ({
        ...prev,
        contentType: 'upi',
        upiAmount: String(settings?.planPrices?.pro || 50),
        upiNote: 'KSW Pro Membership',
        frameStyle: 'standee',
        headerText: 'KRISHNA STUDY WALLAH',
        subHeaderText: 'Scan with GPay, PhonePe, Paytm, or BHIM',
        badgeText: `₹${settings?.planPrices?.pro || 50} / Month (PRO PLAN ⭐)`,
        accentColor: '#2563eb',
        fgColor: '#0f172a',
        eyeColor: '#1d4ed8',
        useGradient: true,
        gradientColor: '#2563eb',
        showVerifiedBadge: true,
        showUpiIcons: true,
      }));
    } else if (presetName === 'basic-plan') {
      setConfig((prev) => ({
        ...prev,
        contentType: 'upi',
        upiAmount: String(settings?.planPrices?.basic || 29),
        upiNote: 'KSW Basic Study Notes',
        frameStyle: 'standee',
        headerText: 'KRISHNA STUDY WALLAH',
        subHeaderText: 'Scan & Access Handwritten Science & Maths Notes',
        badgeText: `₹${settings?.planPrices?.basic || 29} / Month (BASIC)`,
        accentColor: '#059669',
        fgColor: '#064e3b',
        eyeColor: '#059669',
        useGradient: true,
        gradientColor: '#10b981',
        showVerifiedBadge: true,
        showUpiIcons: true,
      }));
    } else if (presetName === 'elite-plan') {
      setConfig((prev) => ({
        ...prev,
        contentType: 'upi',
        upiAmount: String(settings?.planPrices?.elite || 99),
        upiNote: 'KSW Elite VIP Batch',
        frameStyle: 'standee',
        headerText: 'KRISHNA STUDY WALLAH',
        subHeaderText: 'VIP 1-on-1 Mentorship & Complete Test Series',
        badgeText: `₹${settings?.planPrices?.elite || 99} / Month (ELITE 👑)`,
        accentColor: '#7c3aed',
        fgColor: '#3b0764',
        eyeColor: '#7c3aed',
        useGradient: true,
        gradientColor: '#9333ea',
        showVerifiedBadge: true,
        showUpiIcons: true,
      }));
    } else if (presetName === 'study-notes') {
      setConfig((prev) => ({
        ...prev,
        contentType: 'url',
        dataText: `${window.location.origin}/study-hub`,
        frameStyle: 'study',
        headerText: '📚 KSW STUDY MATERIAL HUB',
        subHeaderText: 'Scan to Download Chapter Revision PDFs & Formulas',
        footerText: 'Class 9 & 10 NCERT Solutions • Free Access',
        badgeText: 'FREE DOWNLOAD ACCESS',
        accentColor: '#059669',
        fgColor: '#064e3b',
        eyeColor: '#059669',
        useGradient: false,
        showVerifiedBadge: true,
      }));
    } else if (presetName === 'youtube-channel') {
      setConfig((prev) => ({
        ...prev,
        contentType: 'youtube',
        dataText: settings?.officialChannelUrl || 'https://youtube.com/@KRISHNASTUDYWALLAH',
        frameStyle: 'youtube',
        headerText: '▶ KRISHNA STUDY WALLAH',
        subHeaderText: 'Watch Concept Lectures & Board Exam One-Shots',
        footerText: 'Subscribe on YouTube: @KRISHNASTUDYWALLAH',
        badgeText: '10K+ SUBSCRIBERS • FREE LECTURES',
        accentColor: '#dc2626',
        fgColor: '#7f1d1d',
        eyeColor: '#dc2626',
        useGradient: true,
        gradientColor: '#ef4444',
      }));
    } else if (presetName === 'minimal-card') {
      setConfig((prev) => ({
        ...prev,
        frameStyle: 'card',
        headerText: 'KRISHNA STUDY WALLAH',
        subHeaderText: 'Scan to connect with official resources',
        footerText: 'Krishna Study Wallah • High Quality Board Prep',
        accentColor: '#0f172a',
        fgColor: '#0f172a',
        eyeColor: '#0f172a',
        useGradient: false,
      }));
    } else if (presetName === 'raw-qr') {
      setConfig((prev) => ({
        ...prev,
        frameStyle: 'none',
        padding: 24,
        fgColor: '#000000',
        bgColor: '#ffffff',
        eyeColor: '#000000',
        useGradient: false,
      }));
    }
  };

  // Upload Custom Center Photo / Logo
  const handleLogoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (!file.type.startsWith('image/')) {
      alert('Please upload an image file (PNG, JPG, SVG, WebP).');
      return;
    }

    setUploadedLogoName(file.name);
    const reader = new FileReader();
    reader.onload = (event) => {
      const img = new Image();
      img.onload = () => {
        setCustomLogoImg(img);
        setConfig((prev) => ({
          ...prev,
          logoUrl: event.target?.result as string,
        }));
      };
      img.src = event.target?.result as string;
    };
    reader.readAsDataURL(file);
  };

  const clearLogo = () => {
    setCustomLogoImg(null);
    setUploadedLogoName('');
    setConfig((prev) => ({ ...prev, logoUrl: '' }));
  };

  // Center Logo Presets
  const setPresetLogo = (type: 'ksw' | 'upi' | 'books' | 'youtube' | 'crown') => {
    // Generate inline SVG Data URLs
    let svg = '';
    if (type === 'ksw') {
      svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" fill="#2563eb"><circle cx="50" cy="50" r="48" fill="#1e40af"/><text x="50" y="60" font-size="34" font-weight="bold" fill="#ffffff" text-anchor="middle">KSW</text></svg>`;
    } else if (type === 'upi') {
      svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><circle cx="50" cy="50" r="48" fill="#0f172a"/><text x="50" y="58" font-size="28" font-weight="900" fill="#22c55e" text-anchor="middle">UPI</text></svg>`;
    } else if (type === 'books') {
      svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><circle cx="50" cy="50" r="48" fill="#059669"/><text x="50" y="62" font-size="38" text-anchor="middle">📚</text></svg>`;
    } else if (type === 'youtube') {
      svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><circle cx="50" cy="50" r="48" fill="#dc2626"/><polygon points="40,32 72,50 40,68" fill="#ffffff"/></svg>`;
    } else if (type === 'crown') {
      svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><circle cx="50" cy="50" r="48" fill="#7c3aed"/><text x="50" y="62" font-size="38" text-anchor="middle">👑</text></svg>`;
    }

    const dataUrl = `data:image/svg+xml;utf8,${encodeURIComponent(svg)}`;
    const img = new Image();
    img.onload = () => {
      setCustomLogoImg(img);
      setConfig((prev) => ({
        ...prev,
        logoUrl: dataUrl,
      }));
    };
    img.src = dataUrl;
  };

  // Export handlers
  const handleDownload = (format: 'png' | 'jpeg') => {
    if (!canvasRef.current) return;
    const filename = `KSW-QR-${config.frameStyle}-${Date.now()}.${format}`;
    downloadCanvas(canvasRef.current, filename, format);
  };

  const handleCopy = async () => {
    if (!canvasRef.current) return;
    const success = await copyCanvasToClipboard(canvasRef.current);
    if (success) {
      setIsCopied(true);
      setTimeout(() => setIsCopied(false), 3000);
    } else {
      alert('Could not copy image automatically. You can download the PNG instead.');
    }
  };

  const handlePrint = () => {
    if (!canvasRef.current) return;
    printCanvas(canvasRef.current, `KSW QR Poster - ${config.headerText}`);
  };

  // Save to Admin Platform Settings
  const handleSaveToAdminSettings = async () => {
    if (!token || user?.role !== 'admin') {
      setSaveStatusMsg('Admin privileges required to set platform default UPI details.');
      setTimeout(() => setSaveStatusMsg(null), 4000);
      return;
    }

    setIsSavingToAdmin(true);
    try {
      const res = await fetch('/api/admin/settings', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          upiId: config.upiVpa,
          upiAccountName: config.upiName,
        }),
      });

      if (res.ok) {
        setSaveStatusMsg('Platform UPI payment QR details updated successfully!');
        setTimeout(() => setSaveStatusMsg(null), 4000);
      } else {
        const err = await res.json();
        setSaveStatusMsg(err.error || 'Failed to save admin settings.');
      }
    } catch (e: any) {
      setSaveStatusMsg(e.message || 'Error updating settings');
    } finally {
      setIsSavingToAdmin(false);
    }
  };

  const payloadString = getPayloadForConfig(config);

  return (
    <div id="qr-code-editor-page" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      {/* Header Banner */}
      <div className="bg-slate-900 text-white rounded-3xl p-6 sm:p-8 border border-slate-800 shadow-xl relative overflow-hidden flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div className="space-y-2 max-w-2xl">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-500/20 text-blue-300 text-xs font-bold border border-blue-400/30">
            <Sparkles className="w-3.5 h-3.5 text-blue-400" />
            <span>KSW Brand & Media Studio</span>
          </div>
          <h1 className="text-2xl sm:text-4xl font-black tracking-tight leading-tight">
            QR Code Photo Editor & Customizer
          </h1>
          <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
            Create, restyle, and enhance high-resolution QR code posters for UPI payments, chapter notes, YouTube videos, and student materials with custom logos, filters, and standee templates.
          </p>
        </div>

        {/* Quick Actions Header */}
        <div className="flex flex-wrap items-center gap-2.5 shrink-0">
          <button
            onClick={() => handleDownload('png')}
            className="px-4 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-bold text-xs shadow-md hover:shadow-lg transition-all flex items-center gap-2"
          >
            <Download className="w-4 h-4" />
            <span>Download PNG</span>
          </button>

          <button
            onClick={handleCopy}
            className="px-3.5 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 font-semibold text-xs border border-slate-700 transition-colors flex items-center gap-2"
          >
            {isCopied ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4" />}
            <span>{isCopied ? 'Copied Image!' : 'Copy Image'}</span>
          </button>

          <button
            onClick={handlePrint}
            className="px-3.5 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 font-semibold text-xs border border-slate-700 transition-colors flex items-center gap-2"
            title="Print Standee A4 / Poster"
          >
            <Printer className="w-4 h-4" />
            <span>Print Standee</span>
          </button>
        </div>
      </div>

      {/* Preset Templates Quick Bar */}
      <div className="bg-white rounded-2xl border border-slate-200 p-3.5 shadow-2xs">
        <div className="flex items-center gap-2 overflow-x-auto pb-1 text-xs">
          <span className="text-[11px] uppercase font-bold text-slate-400 shrink-0 flex items-center gap-1 pl-1">
            <Layout className="w-3.5 h-3.5 text-blue-600" />
            <span>Presets:</span>
          </span>

          <button
            onClick={() => applyPreset('pro-plan')}
            className="px-3 py-1.5 rounded-xl bg-blue-50 hover:bg-blue-100 text-blue-800 font-bold border border-blue-200 shrink-0 transition-colors flex items-center gap-1.5"
          >
            <Crown className="w-3.5 h-3.5 text-blue-600" />
            <span>Official Pro Standee (₹50)</span>
          </button>

          <button
            onClick={() => applyPreset('basic-plan')}
            className="px-3 py-1.5 rounded-xl bg-emerald-50 hover:bg-emerald-100 text-emerald-800 font-bold border border-emerald-200 shrink-0 transition-colors flex items-center gap-1.5"
          >
            <BookOpen className="w-3.5 h-3.5 text-emerald-600" />
            <span>Basic Plan (₹29)</span>
          </button>

          <button
            onClick={() => applyPreset('elite-plan')}
            className="px-3 py-1.5 rounded-xl bg-purple-50 hover:bg-purple-100 text-purple-800 font-bold border border-purple-200 shrink-0 transition-colors flex items-center gap-1.5"
          >
            <Sparkles className="w-3.5 h-3.5 text-purple-600" />
            <span>Elite VIP (₹99)</span>
          </button>

          <button
            onClick={() => applyPreset('study-notes')}
            className="px-3 py-1.5 rounded-xl bg-teal-50 hover:bg-teal-100 text-teal-800 font-semibold border border-teal-200 shrink-0 transition-colors flex items-center gap-1.5"
          >
            <span>📚 Free Study Material QR</span>
          </button>

          <button
            onClick={() => applyPreset('youtube-channel')}
            className="px-3 py-1.5 rounded-xl bg-red-50 hover:bg-red-100 text-red-800 font-semibold border border-red-200 shrink-0 transition-colors flex items-center gap-1.5"
          >
            <Youtube className="w-3.5 h-3.5 text-red-600" />
            <span>YouTube Hub QR</span>
          </button>

          <button
            onClick={() => applyPreset('minimal-card')}
            className="px-3 py-1.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-semibold shrink-0 transition-colors"
          >
            <span>Minimal Card</span>
          </button>

          <button
            onClick={() => applyPreset('raw-qr')}
            className="px-3 py-1.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-semibold shrink-0 transition-colors"
          >
            <span>Raw QR Only</span>
          </button>
        </div>
      </div>

      {/* Main Studio Grid: Left Canvas Stage & Right Controls */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* LEFT COLUMN: Canvas Preview Stage */}
        <div className="lg:col-span-7 space-y-4">
          <div className="bg-slate-900/95 rounded-3xl border border-slate-800 p-6 sm:p-8 flex flex-col items-center justify-center shadow-xl relative min-h-[580px] overflow-hidden">
            {/* Top Toolbar overlay inside stage */}
            <div className="w-full flex items-center justify-between text-xs text-slate-400 mb-4 pb-3 border-b border-slate-800/80">
              <div className="flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse"></span>
                <span className="font-semibold text-slate-200">Live High-Res Canvas</span>
                {isRendering && <Loader2 className="w-3.5 h-3.5 animate-spin text-blue-400" />}
              </div>

              {/* Zoom Controls */}
              <div className="flex items-center gap-1.5 bg-slate-800/80 px-2 py-1 rounded-xl border border-slate-700/60">
                <button
                  onClick={() => setZoomLevel((z) => Math.max(50, z - 10))}
                  className="p-1 hover:text-white rounded-md"
                  title="Zoom Out"
                >
                  <ZoomOut className="w-3.5 h-3.5" />
                </button>
                <span className="font-mono text-[11px] px-1 text-slate-300">{zoomLevel}%</span>
                <button
                  onClick={() => setZoomLevel((z) => Math.min(150, z + 10))}
                  className="p-1 hover:text-white rounded-md"
                  title="Zoom In"
                >
                  <ZoomIn className="w-3.5 h-3.5" />
                </button>
                <button
                  onClick={() => setZoomLevel(100)}
                  className="p-1 hover:text-white rounded-md"
                  title="Reset Zoom"
                >
                  <RotateCcw className="w-3 h-3" />
                </button>
              </div>
            </div>

            {/* Canvas Element wrapped in interactive zoom */}
            <div className="overflow-auto max-w-full max-h-[620px] flex items-center justify-center p-2 rounded-2xl">
              <div
                style={{
                  transform: `scale(${zoomLevel / 100})`,
                  transformOrigin: 'center center',
                  transition: 'transform 0.15s ease-out',
                }}
                className="shadow-2xl rounded-2xl overflow-hidden bg-white"
              >
                <canvas
                  ref={canvasRef}
                  id="ksw-qr-canvas"
                  className="max-w-full h-auto block select-none"
                />
              </div>
            </div>

            {/* Bottom Payload Link Footer */}
            <div className="w-full mt-6 pt-4 border-t border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-3 text-[11px] text-slate-400">
              <div className="flex items-center gap-2 max-w-md truncate">
                <LinkIcon className="w-3.5 h-3.5 text-blue-400 shrink-0" />
                <span className="truncate font-mono text-slate-300">{payloadString}</span>
              </div>

              <div className="flex items-center gap-2 shrink-0">
                {config.contentType === 'upi' && (
                  <a
                    href={payloadString}
                    className="px-3 py-1.5 rounded-lg bg-emerald-600/30 text-emerald-300 hover:bg-emerald-600/50 font-bold border border-emerald-500/30 flex items-center gap-1.5 transition-colors"
                  >
                    <span>Test UPI Intent</span>
                    <ExternalLink className="w-3 h-3" />
                  </a>
                )}
                <button
                  onClick={() => {
                    navigator.clipboard.writeText(payloadString);
                    setIsCopied(true);
                    setTimeout(() => setIsCopied(false), 2000);
                  }}
                  className="px-2.5 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 font-medium transition-colors"
                >
                  {isCopied ? 'Link Copied' : 'Copy Raw Link'}
                </button>
              </div>
            </div>
          </div>

          {/* Admin Save Banner if user is admin */}
          {user?.role === 'admin' && (
            <div className="bg-gradient-to-r from-blue-900 to-slate-900 rounded-2xl border border-blue-700/50 p-4 text-white flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 shadow-md">
              <div className="space-y-0.5">
                <div className="text-xs font-bold text-blue-300 flex items-center gap-1.5">
                  <ShieldCheck className="w-4 h-4 text-blue-400" />
                  <span>Admin Integration Action</span>
                </div>
                <p className="text-[11px] text-slate-300">
                  Save current UPI ID (<code className="text-amber-300 font-mono">{config.upiVpa}</code>) as the official site payment QR for all students.
                </p>
              </div>

              <button
                onClick={handleSaveToAdminSettings}
                disabled={isSavingToAdmin}
                className="px-4 py-2 rounded-xl bg-blue-500 hover:bg-blue-400 text-white font-bold text-xs shadow-md transition-all flex items-center gap-1.5 shrink-0 disabled:opacity-50"
              >
                {isSavingToAdmin ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <Save className="w-3.5 h-3.5" />}
                <span>Set as Platform Active QR</span>
              </button>
            </div>
          )}

          {saveStatusMsg && (
            <div className="p-3 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-bold flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-600" />
              <span>{saveStatusMsg}</span>
            </div>
          )}
        </div>

        {/* RIGHT COLUMN: Sidebar Controls */}
        <div className="lg:col-span-5 bg-white rounded-3xl border border-slate-200 shadow-sm overflow-hidden flex flex-col">
          {/* Tabs Navigation */}
          <div className="flex border-b border-slate-200 bg-slate-50/80 p-2 gap-1 overflow-x-auto text-xs font-bold">
            <button
              onClick={() => setActiveTab('content')}
              className={`px-3 py-2 rounded-xl flex items-center gap-1.5 transition-all shrink-0 ${
                activeTab === 'content'
                  ? 'bg-white text-blue-700 shadow-xs border border-slate-200'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <IndianRupee className="w-3.5 h-3.5" />
              <span>Data & UPI</span>
            </button>

            <button
              onClick={() => setActiveTab('photo')}
              className={`px-3 py-2 rounded-xl flex items-center gap-1.5 transition-all shrink-0 ${
                activeTab === 'photo'
                  ? 'bg-white text-blue-700 shadow-xs border border-slate-200'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <ImageIcon className="w-3.5 h-3.5" />
              <span>Logo & Photo</span>
            </button>

            <button
              onClick={() => setActiveTab('frame')}
              className={`px-3 py-2 rounded-xl flex items-center gap-1.5 transition-all shrink-0 ${
                activeTab === 'frame'
                  ? 'bg-white text-blue-700 shadow-xs border border-slate-200'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <Layout className="w-3.5 h-3.5" />
              <span>Frame / Poster</span>
            </button>

            <button
              onClick={() => setActiveTab('colors')}
              className={`px-3 py-2 rounded-xl flex items-center gap-1.5 transition-all shrink-0 ${
                activeTab === 'colors'
                  ? 'bg-white text-blue-700 shadow-xs border border-slate-200'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <Palette className="w-3.5 h-3.5" />
              <span>Colors</span>
            </button>

            <button
              onClick={() => setActiveTab('filters')}
              className={`px-3 py-2 rounded-xl flex items-center gap-1.5 transition-all shrink-0 ${
                activeTab === 'filters'
                  ? 'bg-white text-blue-700 shadow-xs border border-slate-200'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <Sliders className="w-3.5 h-3.5" />
              <span>Filters</span>
            </button>
          </div>

          {/* TAB 1: DATA & UPI CONTENT */}
          {activeTab === 'content' && (
            <div className="p-6 space-y-5 text-xs text-slate-700">
              <div className="space-y-1.5">
                <label className="block font-bold text-slate-900">QR Payload Type</label>
                <div className="grid grid-cols-3 gap-2">
                  <button
                    type="button"
                    onClick={() => setConfig({ ...config, contentType: 'upi' })}
                    className={`p-2.5 rounded-xl border text-center font-bold transition-all ${
                      config.contentType === 'upi'
                        ? 'bg-blue-50 border-blue-600 text-blue-700 ring-2 ring-blue-500/20'
                        : 'bg-slate-50 border-slate-200 text-slate-600'
                    }`}
                  >
                    UPI Payment
                  </button>

                  <button
                    type="button"
                    onClick={() => setConfig({ ...config, contentType: 'url' })}
                    className={`p-2.5 rounded-xl border text-center font-bold transition-all ${
                      config.contentType === 'url'
                        ? 'bg-blue-50 border-blue-600 text-blue-700 ring-2 ring-blue-500/20'
                        : 'bg-slate-50 border-slate-200 text-slate-600'
                    }`}
                  >
                    Website / Link
                  </button>

                  <button
                    type="button"
                    onClick={() => setConfig({ ...config, contentType: 'text' })}
                    className={`p-2.5 rounded-xl border text-center font-bold transition-all ${
                      config.contentType === 'text'
                        ? 'bg-blue-50 border-blue-600 text-blue-700 ring-2 ring-blue-500/20'
                        : 'bg-slate-50 border-slate-200 text-slate-600'
                    }`}
                  >
                    Plain Text
                  </button>
                </div>
              </div>

              {config.contentType === 'upi' ? (
                <div className="space-y-4 pt-2 border-t border-slate-100">
                  <div className="space-y-1.5">
                    <label className="block font-bold text-slate-800">
                      Receiving UPI ID (VPA) *
                    </label>
                    <input
                      type="text"
                      value={config.upiVpa}
                      onChange={(e) => setConfig({ ...config, upiVpa: e.target.value })}
                      placeholder="e.g. anshsureshsingh07@okhdfcbank"
                      className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 font-mono text-xs focus:ring-2 focus:ring-blue-500 focus:outline-hidden bg-slate-50"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className="block font-bold text-slate-800">
                      Payee Display Name
                    </label>
                    <input
                      type="text"
                      value={config.upiName}
                      onChange={(e) => setConfig({ ...config, upiName: e.target.value })}
                      placeholder="e.g. Krishna Study Wallah"
                      className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-xs focus:ring-2 focus:ring-blue-500 focus:outline-hidden bg-slate-50"
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <div className="space-y-1.5">
                      <label className="block font-bold text-slate-800">
                        Amount (₹ INR)
                      </label>
                      <input
                        type="number"
                        value={config.upiAmount}
                        onChange={(e) => setConfig({ ...config, upiAmount: e.target.value })}
                        placeholder="e.g. 50"
                        className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 font-bold text-xs focus:ring-2 focus:ring-blue-500 focus:outline-hidden bg-slate-50"
                      />
                    </div>

                    <div className="space-y-1.5">
                      <label className="block font-bold text-slate-800">
                        Transaction Note
                      </label>
                      <input
                        type="text"
                        value={config.upiNote}
                        onChange={(e) => setConfig({ ...config, upiNote: e.target.value })}
                        placeholder="e.g. KSW Pro Study Notes"
                        className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-xs focus:ring-2 focus:ring-blue-500 focus:outline-hidden bg-slate-50"
                      />
                    </div>
                  </div>
                </div>
              ) : (
                <div className="space-y-3 pt-2 border-t border-slate-100">
                  <div className="space-y-1.5">
                    <label className="block font-bold text-slate-800">
                      {config.contentType === 'url' ? 'Destination Web URL *' : 'Custom Text Payload *'}
                    </label>
                    <textarea
                      rows={3}
                      value={config.dataText}
                      onChange={(e) => setConfig({ ...config, dataText: e.target.value })}
                      placeholder={
                        config.contentType === 'url'
                          ? 'https://youtube.com/@KRISHNASTUDYWALLAH or link to study PDF'
                          : 'Enter any text or note to encode into QR'
                      }
                      className="w-full px-3.5 py-2 rounded-xl border border-slate-200 text-xs focus:ring-2 focus:ring-blue-500 focus:outline-hidden bg-slate-50"
                    />
                  </div>
                </div>
              )}
            </div>
          )}

          {/* TAB 2: LOGO & CENTER PHOTO */}
          {activeTab === 'photo' && (
            <div className="p-6 space-y-5 text-xs text-slate-700">
              {/* Center Logo Upload Box */}
              <div>
                <label className="block font-bold text-slate-900 mb-1.5">
                  Upload Center Photo / Logo
                </label>
                <div
                  onClick={() => logoInputRef.current?.click()}
                  className="border-2 border-dashed border-slate-300 hover:border-blue-500 rounded-2xl p-5 text-center cursor-pointer bg-slate-50/70 hover:bg-blue-50/30 transition-all flex flex-col items-center justify-center gap-2"
                >
                  <input
                    ref={logoInputRef}
                    type="file"
                    accept="image/*"
                    className="hidden"
                    onChange={handleLogoUpload}
                  />

                  {uploadedLogoName || config.logoUrl ? (
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-full bg-blue-100 flex items-center justify-center overflow-hidden border border-blue-200">
                        {config.logoUrl ? (
                          <img src={config.logoUrl} alt="Logo" className="w-full h-full object-cover" />
                        ) : (
                          <ImageIcon className="w-5 h-5 text-blue-600" />
                        )}
                      </div>
                      <div className="text-left">
                        <p className="font-bold text-slate-900">{uploadedLogoName || 'Custom Image Active'}</p>
                        <p className="text-[11px] text-blue-600 font-medium">Click to replace photo</p>
                      </div>
                    </div>
                  ) : (
                    <>
                      <div className="w-10 h-10 rounded-2xl bg-blue-100 text-blue-600 flex items-center justify-center">
                        <Upload className="w-5 h-5" />
                      </div>
                      <div>
                        <p className="font-bold text-slate-800">Click to upload photo or badge</p>
                        <p className="text-[11px] text-slate-400">PNG, JPG, SVG with transparent background</p>
                      </div>
                    </>
                  )}
                </div>

                {config.logoUrl && (
                  <button
                    onClick={clearLogo}
                    className="mt-2 text-[11px] text-rose-600 hover:underline font-bold"
                  >
                    Remove Current Photo / Logo
                  </button>
                )}
              </div>

              {/* Preset Icon Badges */}
              <div className="space-y-2 pt-2 border-t border-slate-100">
                <label className="block font-bold text-slate-900">Pick Preset Badge</label>
                <div className="grid grid-cols-5 gap-2">
                  <button
                    type="button"
                    onClick={() => setPresetLogo('ksw')}
                    className="p-2 rounded-xl border border-slate-200 hover:border-blue-500 bg-slate-50 flex flex-col items-center justify-center gap-1 transition-colors"
                    title="KSW Crest"
                  >
                    <span className="w-6 h-6 rounded-full bg-blue-600 text-white font-bold text-[9px] flex items-center justify-center">
                      KSW
                    </span>
                    <span className="text-[10px] font-semibold">KSW</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => setPresetLogo('upi')}
                    className="p-2 rounded-xl border border-slate-200 hover:border-emerald-500 bg-slate-50 flex flex-col items-center justify-center gap-1 transition-colors"
                    title="UPI Badge"
                  >
                    <span className="w-6 h-6 rounded-full bg-slate-900 text-emerald-400 font-bold text-[9px] flex items-center justify-center">
                      UPI
                    </span>
                    <span className="text-[10px] font-semibold">UPI</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => setPresetLogo('books')}
                    className="p-2 rounded-xl border border-slate-200 hover:border-teal-500 bg-slate-50 flex flex-col items-center justify-center gap-1 transition-colors"
                    title="Study Book"
                  >
                    <span className="text-base">📚</span>
                    <span className="text-[10px] font-semibold">Study</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => setPresetLogo('youtube')}
                    className="p-2 rounded-xl border border-slate-200 hover:border-red-500 bg-slate-50 flex flex-col items-center justify-center gap-1 transition-colors"
                    title="YouTube"
                  >
                    <span className="text-base text-red-600">▶</span>
                    <span className="text-[10px] font-semibold">YouTube</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => setPresetLogo('crown')}
                    className="p-2 rounded-xl border border-slate-200 hover:border-purple-500 bg-slate-50 flex flex-col items-center justify-center gap-1 transition-colors"
                    title="Crown VIP"
                  >
                    <span className="text-base">👑</span>
                    <span className="text-[10px] font-semibold">Elite</span>
                  </button>
                </div>
              </div>

              {/* Logo Adjustments */}
              {config.logoUrl && (
                <div className="space-y-3 pt-2 border-t border-slate-100">
                  <div className="space-y-1">
                    <div className="flex justify-between">
                      <label className="font-bold text-slate-800">Logo Size</label>
                      <span className="font-mono text-slate-500">{config.logoSize}%</span>
                    </div>
                    <input
                      type="range"
                      min="14"
                      max="28"
                      value={config.logoSize}
                      onChange={(e) => setConfig({ ...config, logoSize: Number(e.target.value) })}
                      className="w-full accent-blue-600"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className="block font-bold text-slate-800">Logo Container Shape</label>
                    <div className="grid grid-cols-3 gap-2">
                      {(['circle', 'rounded', 'square'] as const).map((shape) => (
                        <button
                          key={shape}
                          type="button"
                          onClick={() => setConfig({ ...config, logoShape: shape })}
                          className={`py-2 px-2 rounded-xl border text-center font-bold capitalize transition-all ${
                            config.logoShape === shape
                              ? 'bg-blue-50 border-blue-600 text-blue-700'
                              : 'bg-slate-50 border-slate-200 text-slate-600'
                          }`}
                        >
                          {shape}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              )}
            </div>
          )}

          {/* TAB 3: FRAME & POSTER STYLES */}
          {activeTab === 'frame' && (
            <div className="p-6 space-y-5 text-xs text-slate-700">
              <div className="space-y-1.5">
                <label className="block font-bold text-slate-900">Poster / Frame Template</label>
                <div className="grid grid-cols-2 gap-2">
                  {[
                    { id: 'standee', label: '🏷️ UPI Standee Banner' },
                    { id: 'study', label: '📚 Study Hub Poster' },
                    { id: 'youtube', label: '▶️ YouTube Hub Standee' },
                    { id: 'card', label: '🪪 Minimal Card Frame' },
                    { id: 'none', label: '⬜ Raw QR (No Frame)' },
                  ].map((style) => (
                    <button
                      key={style.id}
                      type="button"
                      onClick={() => setConfig({ ...config, frameStyle: style.id as any })}
                      className={`p-2.5 rounded-xl border text-left font-bold transition-all ${
                        config.frameStyle === style.id
                          ? 'bg-blue-50 border-blue-600 text-blue-800 ring-2 ring-blue-500/20'
                          : 'bg-slate-50 border-slate-200 text-slate-600'
                      }`}
                    >
                      {style.label}
                    </button>
                  ))}
                </div>
              </div>

              {config.frameStyle !== 'none' && (
                <div className="space-y-3.5 pt-2 border-t border-slate-100">
                  <div className="space-y-1">
                    <label className="font-bold text-slate-800">Top Header Title</label>
                    <input
                      type="text"
                      value={config.headerText}
                      onChange={(e) => setConfig({ ...config, headerText: e.target.value })}
                      className="w-full px-3.5 py-2 rounded-xl border border-slate-200 text-xs bg-slate-50"
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="font-bold text-slate-800">Subtitle Instructions</label>
                    <input
                      type="text"
                      value={config.subHeaderText}
                      onChange={(e) => setConfig({ ...config, subHeaderText: e.target.value })}
                      className="w-full px-3.5 py-2 rounded-xl border border-slate-200 text-xs bg-slate-50"
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="font-bold text-slate-800">Badge / Price Tag</label>
                    <input
                      type="text"
                      value={config.badgeText}
                      onChange={(e) => setConfig({ ...config, badgeText: e.target.value })}
                      placeholder="e.g. ₹50 / Month (PRO PLAN ⭐)"
                      className="w-full px-3.5 py-2 rounded-xl border border-slate-200 text-xs bg-slate-50"
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="font-bold text-slate-800">Footer Tagline</label>
                    <input
                      type="text"
                      value={config.footerText}
                      onChange={(e) => setConfig({ ...config, footerText: e.target.value })}
                      className="w-full px-3.5 py-2 rounded-xl border border-slate-200 text-xs bg-slate-50"
                    />
                  </div>

                  <div className="flex items-center justify-between pt-2">
                    <span className="font-bold text-slate-800">Show Verified Channel Badge</span>
                    <input
                      type="checkbox"
                      checked={config.showVerifiedBadge}
                      onChange={(e) => setConfig({ ...config, showVerifiedBadge: e.target.checked })}
                      className="w-4 h-4 accent-blue-600 rounded-sm"
                    />
                  </div>

                  <div className="flex items-center justify-between">
                    <span className="font-bold text-slate-800">Show UPI Apps Ribbon</span>
                    <input
                      type="checkbox"
                      checked={config.showUpiIcons}
                      onChange={(e) => setConfig({ ...config, showUpiIcons: e.target.checked })}
                      className="w-4 h-4 accent-blue-600 rounded-sm"
                    />
                  </div>
                </div>
              )}
            </div>
          )}

          {/* TAB 4: COLORS & PALETTES */}
          {activeTab === 'colors' && (
            <div className="p-6 space-y-5 text-xs text-slate-700">
              {/* Palette Presets */}
              <div className="space-y-2">
                <label className="block font-bold text-slate-900">Color Themes</label>
                <div className="grid grid-cols-3 gap-2">
                  {[
                    { label: 'Deep Blue', fg: '#0f172a', grad: '#1d4ed8', eye: '#1e40af', bg: '#ffffff' },
                    { label: 'Emerald', fg: '#064e3b', grad: '#059669', eye: '#047857', bg: '#ffffff' },
                    { label: 'Crimson', fg: '#7f1d1d', grad: '#dc2626', eye: '#b91c1c', bg: '#ffffff' },
                    { label: 'Purple VIP', fg: '#3b0764', grad: '#7c3aed', eye: '#6d28d9', bg: '#ffffff' },
                    { label: 'Dark Mode', fg: '#38bdf8', grad: '#818cf8', eye: '#38bdf8', bg: '#0f172a' },
                    { label: 'Classic Black', fg: '#000000', grad: '#000000', eye: '#000000', bg: '#ffffff' },
                  ].map((thm, idx) => (
                    <button
                      key={idx}
                      type="button"
                      onClick={() =>
                        setConfig({
                          ...config,
                          fgColor: thm.fg,
                          gradientColor: thm.grad,
                          eyeColor: thm.eye,
                          bgColor: thm.bg,
                          useGradient: thm.fg !== thm.grad,
                        })
                      }
                      className="p-2 rounded-xl border border-slate-200 hover:border-slate-400 bg-slate-50 flex items-center gap-2 text-left"
                    >
                      <div className="w-5 h-5 rounded-md shrink-0" style={{ backgroundColor: thm.grad }}></div>
                      <span className="font-bold text-[11px] truncate">{thm.label}</span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Color Pickers */}
              <div className="space-y-3 pt-2 border-t border-slate-100">
                <div className="flex items-center justify-between">
                  <label className="font-bold text-slate-800">Foreground Color</label>
                  <input
                    type="color"
                    value={config.fgColor}
                    onChange={(e) => setConfig({ ...config, fgColor: e.target.value })}
                    className="w-8 h-8 rounded-lg cursor-pointer border border-slate-200"
                  />
                </div>

                <div className="flex items-center justify-between">
                  <label className="font-bold text-slate-800">Background Color</label>
                  <input
                    type="color"
                    value={config.bgColor}
                    onChange={(e) => setConfig({ ...config, bgColor: e.target.value })}
                    className="w-8 h-8 rounded-lg cursor-pointer border border-slate-200"
                  />
                </div>

                <div className="flex items-center justify-between">
                  <label className="font-bold text-slate-800">Corner Marker (Eye) Color</label>
                  <input
                    type="color"
                    value={config.eyeColor}
                    onChange={(e) => setConfig({ ...config, eyeColor: e.target.value })}
                    className="w-8 h-8 rounded-lg cursor-pointer border border-slate-200"
                  />
                </div>

                <div className="flex items-center justify-between pt-2">
                  <span className="font-bold text-slate-800">Enable Gradient Fill</span>
                  <input
                    type="checkbox"
                    checked={config.useGradient}
                    onChange={(e) => setConfig({ ...config, useGradient: e.target.checked })}
                    className="w-4 h-4 accent-blue-600 rounded-sm"
                  />
                </div>

                {config.useGradient && (
                  <div className="flex items-center justify-between">
                    <label className="font-bold text-slate-800">Secondary Gradient Color</label>
                    <input
                      type="color"
                      value={config.gradientColor}
                      onChange={(e) => setConfig({ ...config, gradientColor: e.target.value })}
                      className="w-8 h-8 rounded-lg cursor-pointer border border-slate-200"
                    />
                  </div>
                )}
              </div>

              {/* Dot Shape */}
              <div className="space-y-1.5 pt-2 border-t border-slate-100">
                <label className="block font-bold text-slate-800">Module Pattern</label>
                <div className="grid grid-cols-3 gap-2">
                  {(['square', 'rounded', 'dots'] as const).map((style) => (
                    <button
                      key={style}
                      type="button"
                      onClick={() => setConfig({ ...config, dotStyle: style })}
                      className={`py-2 px-2 rounded-xl border text-center font-bold capitalize transition-all ${
                        config.dotStyle === style
                          ? 'bg-blue-50 border-blue-600 text-blue-700'
                          : 'bg-slate-50 border-slate-200 text-slate-600'
                      }`}
                    >
                      {style}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* TAB 5: PHOTO ADJUSTMENTS & FILTERS */}
          {activeTab === 'filters' && (
            <div className="p-6 space-y-5 text-xs text-slate-700">
              <div className="flex items-center justify-between pb-2 border-b border-slate-100">
                <span className="font-bold text-slate-900">Image Processing Controls</span>
                <button
                  type="button"
                  onClick={() =>
                    setConfig((prev) => ({
                      ...prev,
                      brightness: 100,
                      contrast: 100,
                      saturation: 100,
                      invert: false,
                      blur: 0,
                    }))
                  }
                  className="text-blue-600 hover:underline font-bold flex items-center gap-1"
                >
                  <RotateCcw className="w-3 h-3" />
                  <span>Reset Filters</span>
                </button>
              </div>

              <div className="space-y-1">
                <div className="flex justify-between">
                  <label className="font-bold text-slate-800">Brightness</label>
                  <span className="font-mono text-slate-500">{config.brightness}%</span>
                </div>
                <input
                  type="range"
                  min="60"
                  max="140"
                  value={config.brightness}
                  onChange={(e) => setConfig({ ...config, brightness: Number(e.target.value) })}
                  className="w-full accent-blue-600"
                />
              </div>

              <div className="space-y-1">
                <div className="flex justify-between">
                  <label className="font-bold text-slate-800">Contrast</label>
                  <span className="font-mono text-slate-500">{config.contrast}%</span>
                </div>
                <input
                  type="range"
                  min="60"
                  max="160"
                  value={config.contrast}
                  onChange={(e) => setConfig({ ...config, contrast: Number(e.target.value) })}
                  className="w-full accent-blue-600"
                />
              </div>

              <div className="space-y-1">
                <div className="flex justify-between">
                  <label className="font-bold text-slate-800">Saturation</label>
                  <span className="font-mono text-slate-500">{config.saturation}%</span>
                </div>
                <input
                  type="range"
                  min="0"
                  max="200"
                  value={config.saturation}
                  onChange={(e) => setConfig({ ...config, saturation: Number(e.target.value) })}
                  className="w-full accent-blue-600"
                />
              </div>

              <div className="flex items-center justify-between pt-2">
                <span className="font-bold text-slate-800">Invert Colors (Dark Standee)</span>
                <input
                  type="checkbox"
                  checked={config.invert}
                  onChange={(e) => setConfig({ ...config, invert: e.target.checked })}
                  className="w-4 h-4 accent-blue-600 rounded-sm"
                />
              </div>
            </div>
          )}

          {/* Bottom Export Bar */}
          <div className="p-4 border-t border-slate-200 bg-slate-50 flex items-center justify-between gap-3">
            <button
              onClick={() => handleDownload('jpeg')}
              className="px-3.5 py-2 rounded-xl bg-white hover:bg-slate-100 text-slate-700 font-semibold text-xs border border-slate-200 shadow-2xs transition-colors"
            >
              Export JPG
            </button>

            <button
              onClick={() => handleDownload('png')}
              className="px-5 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs shadow-md transition-all flex items-center gap-2"
            >
              <Download className="w-4 h-4" />
              <span>Download Poster PNG</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
