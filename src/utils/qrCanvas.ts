import QRCode from 'qrcode';

export interface QrEditorConfig {
  // Content Mode
  contentType: 'upi' | 'url' | 'text' | 'youtube' | 'notes';
  dataText: string;

  // UPI Specific fields
  upiVpa: string;
  upiName: string;
  upiAmount: string;
  upiNote: string;

  // Visual & Colors
  fgColor: string;
  bgColor: string;
  eyeColor: string;
  useGradient: boolean;
  gradientColor: string;
  dotStyle: 'square' | 'rounded' | 'dots';

  // Center Photo / Logo
  logoUrl?: string;
  logoSize: number; // percentage (10 - 30)
  logoShape: 'circle' | 'rounded' | 'square';
  logoBgColor: string;
  logoPadding: number;
  logoBorderColor: string;
  logoBorderWidth: number;

  // Image Filters / Adjustments
  brightness: number; // 50 to 150 (100 is normal)
  contrast: number; // 50 to 150 (100 is normal)
  saturation: number; // 0 to 200 (100 is normal)
  invert: boolean;
  blur: number; // 0 to 10

  // Frame & Poster Styles
  frameStyle: 'none' | 'card' | 'standee' | 'study' | 'youtube' | 'badge';
  headerText: string;
  subHeaderText: string;
  footerText: string;
  accentColor: string;
  badgeText: string;
  showVerifiedBadge: boolean;
  showUpiIcons: boolean;

  // Output sizing
  resolution: number; // 800, 1200, 1600
  padding: number;
  cornerRadius: number;
}

export const DEFAULT_QR_CONFIG: QrEditorConfig = {
  contentType: 'upi',
  dataText: '',
  upiVpa: 'anshsureshsingh07@okhdfcbank',
  upiName: 'Krishna Study Wallah',
  upiAmount: '50',
  upiNote: 'KSW Pro Study Notes',

  fgColor: '#0f172a',
  bgColor: '#ffffff',
  eyeColor: '#1e3a8a',
  useGradient: false,
  gradientColor: '#2563eb',
  dotStyle: 'square',

  logoUrl: '',
  logoSize: 22,
  logoShape: 'circle',
  logoBgColor: '#ffffff',
  logoPadding: 6,
  logoBorderColor: '#e2e8f0',
  logoBorderWidth: 2,

  brightness: 100,
  contrast: 100,
  saturation: 100,
  invert: false,
  blur: 0,

  frameStyle: 'standee',
  headerText: 'KRISHNA STUDY WALLAH',
  subHeaderText: 'Scan with any UPI App (GPay, PhonePe, Paytm, BHIM)',
  footerText: 'Official Payment QR • Instant Admin Verification',
  accentColor: '#2563eb',
  badgeText: '₹50 / Month',
  showVerifiedBadge: true,
  showUpiIcons: true,

  resolution: 1000,
  padding: 32,
  cornerRadius: 24,
};

export function buildUpiPayload(vpa: string, name: string, amount?: string, note?: string): string {
  const cleanVpa = (vpa || 'anshsureshsingh07@okhdfcbank').trim();
  const cleanName = (name || 'Krishna Study Wallah').trim();
  let url = `upi://pay?pa=${encodeURIComponent(cleanVpa)}&pn=${encodeURIComponent(cleanName)}&cu=INR`;
  if (amount && Number(amount) > 0) {
    url += `&am=${encodeURIComponent(amount)}`;
  }
  if (note) {
    url += `&tn=${encodeURIComponent(note)}`;
  }
  return url;
}

export function getPayloadForConfig(config: QrEditorConfig): string {
  if (config.contentType === 'upi') {
    return buildUpiPayload(config.upiVpa, config.upiName, config.upiAmount, config.upiNote);
  }
  return config.dataText || 'https://youtube.com/@KRISHNASTUDYWALLAH';
}

// Helper to load an image
export function loadImage(src: string): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => resolve(img);
    img.onerror = (e) => reject(e);
    img.src = src;
  });
}

// Draw rounded rectangle
function drawRoundedRect(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  width: number,
  height: number,
  radius: number
) {
  ctx.beginPath();
  ctx.moveTo(x + radius, y);
  ctx.lineTo(x + width - radius, y);
  ctx.quadraticCurveTo(x + width, y, x + width, y + radius);
  ctx.lineTo(x + width, y + height - radius);
  ctx.quadraticCurveTo(x + width, y + height, x + width - radius, y + height);
  ctx.lineTo(x + radius, y + height);
  ctx.quadraticCurveTo(x, y + height, x, y + height - radius);
  ctx.lineTo(x, y + radius);
  ctx.quadraticCurveTo(x, y, x + radius, y);
  ctx.closePath();
}

/**
 * Render the full custom QR poster/card onto a Canvas element
 */
export async function renderQrToCanvas(
  canvas: HTMLCanvasElement,
  config: QrEditorConfig,
  customLogoImage?: HTMLImageElement | null
): Promise<void> {
  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  const payload = getPayloadForConfig(config);

  // Generate QR code data matrix using higher error correction
  const qrData = await QRCode.create(payload, {
    errorCorrectionLevel: 'H',
  });

  const modules = qrData.modules;
  const moduleCount = modules.size;

  // Determine overall canvas dimensions based on frame style
  const baseQrSize = 640;
  let canvasWidth = baseQrSize;
  let canvasHeight = baseQrSize;

  let topHeaderHeight = 0;
  let bottomFooterHeight = 0;
  const padding = config.padding || 32;

  if (config.frameStyle === 'standee') {
    canvasWidth = 760;
    topHeaderHeight = 220;
    bottomFooterHeight = 160;
    canvasHeight = topHeaderHeight + baseQrSize + bottomFooterHeight;
  } else if (config.frameStyle === 'card') {
    canvasWidth = 720;
    topHeaderHeight = 130;
    bottomFooterHeight = 110;
    canvasHeight = topHeaderHeight + baseQrSize + bottomFooterHeight;
  } else if (config.frameStyle === 'study' || config.frameStyle === 'youtube') {
    canvasWidth = 760;
    topHeaderHeight = 200;
    bottomFooterHeight = 140;
    canvasHeight = topHeaderHeight + baseQrSize + bottomFooterHeight;
  } else if (config.frameStyle === 'badge') {
    canvasWidth = 740;
    topHeaderHeight = 160;
    bottomFooterHeight = 130;
    canvasHeight = topHeaderHeight + baseQrSize + bottomFooterHeight;
  } else {
    // None
    canvasWidth = baseQrSize + padding * 2;
    canvasHeight = baseQrSize + padding * 2;
  }

  canvas.width = canvasWidth;
  canvas.height = canvasHeight;

  // Apply filters to entire canvas if needed
  const filterList: string[] = [];
  if (config.brightness !== 100) filterList.push(`brightness(${config.brightness}%)`);
  if (config.contrast !== 100) filterList.push(`contrast(${config.contrast}%)`);
  if (config.saturation !== 100) filterList.push(`saturate(${config.saturation}%)`);
  if (config.invert) filterList.push('invert(100%)');
  if (config.blur > 0) filterList.push(`blur(${config.blur}px)`);

  ctx.filter = filterList.length > 0 ? filterList.join(' ') : 'none';

  // 1. Draw Master Background
  ctx.fillStyle = config.bgColor || '#ffffff';
  ctx.fillRect(0, 0, canvasWidth, canvasHeight);

  // Outer border & subtle container background
  if (config.frameStyle !== 'none') {
    // Outer shadow / border
    ctx.strokeStyle = '#e2e8f0';
    ctx.lineWidth = 4;
    drawRoundedRect(ctx, 2, 2, canvasWidth - 4, canvasHeight - 4, config.cornerRadius || 24);
    ctx.stroke();
  }

  // 2. Draw Frame Headers & Decorations
  if (config.frameStyle === 'standee') {
    // Standee Top Header Background
    const headerGrad = ctx.createLinearGradient(0, 0, canvasWidth, 0);
    headerGrad.addColorStop(0, config.accentColor || '#1e40af');
    headerGrad.addColorStop(1, '#0f172a');

    ctx.fillStyle = headerGrad;
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.lineTo(canvasWidth, 0);
    ctx.lineTo(canvasWidth, topHeaderHeight - 20);
    ctx.quadraticCurveTo(canvasWidth / 2, topHeaderHeight + 20, 0, topHeaderHeight - 20);
    ctx.closePath();
    ctx.fill();

    // Top Brand Text
    ctx.fillStyle = '#ffffff';
    ctx.font = '900 28px sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText(config.headerText || 'KRISHNA STUDY WALLAH', canvasWidth / 2, 60);

    // Verified icon / badge
    if (config.showVerifiedBadge) {
      ctx.fillStyle = '#facc15';
      ctx.font = 'bold 15px sans-serif';
      ctx.fillText('★ OFFICIAL VERIFIED UPI CHANNEL ★', canvasWidth / 2, 92);
    }

    // Subtitle
    ctx.fillStyle = '#e2e8f0';
    ctx.font = '500 16px sans-serif';
    ctx.fillText(config.subHeaderText || 'Scan & Pay with GPay, PhonePe, Paytm, BHIM', canvasWidth / 2, 126);

    // Price / Amount Tag
    if (config.badgeText) {
      const badgeW = 200;
      const badgeH = 38;
      const badgeX = (canvasWidth - badgeW) / 2;
      const badgeY = 146;
      ctx.fillStyle = '#ffffff';
      drawRoundedRect(ctx, badgeX, badgeY, badgeW, badgeH, 19);
      ctx.fill();
      ctx.fillStyle = config.accentColor || '#1e40af';
      ctx.font = '900 17px sans-serif';
      ctx.fillText(config.badgeText, canvasWidth / 2, badgeY + 25);
    }
  } else if (config.frameStyle === 'youtube') {
    // Red YouTube header
    const ytGrad = ctx.createLinearGradient(0, 0, canvasWidth, 0);
    ytGrad.addColorStop(0, '#dc2626');
    ytGrad.addColorStop(1, '#991b1b');
    ctx.fillStyle = ytGrad;
    ctx.fillRect(0, 0, canvasWidth, topHeaderHeight - 20);

    ctx.fillStyle = '#ffffff';
    ctx.font = '900 28px sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText(config.headerText || '▶ KRISHNA STUDY WALLAH', canvasWidth / 2, 65);

    ctx.font = '600 16px sans-serif';
    ctx.fillText(config.subHeaderText || 'Watch Chapter Videos & Free Concept One-Shots', canvasWidth / 2, 105);

    if (config.badgeText) {
      ctx.fillStyle = '#fef08a';
      ctx.font = 'bold 15px sans-serif';
      ctx.fillText(`★ ${config.badgeText} ★`, canvasWidth / 2, 140);
    }
  } else if (config.frameStyle === 'study') {
    // Emerald Green Study Material header
    const studyGrad = ctx.createLinearGradient(0, 0, canvasWidth, 0);
    studyGrad.addColorStop(0, '#059669');
    studyGrad.addColorStop(1, '#065f46');
    ctx.fillStyle = studyGrad;
    ctx.fillRect(0, 0, canvasWidth, topHeaderHeight - 20);

    ctx.fillStyle = '#ffffff';
    ctx.font = '900 28px sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText(config.headerText || '📚 KSW STUDY HUB', canvasWidth / 2, 65);

    ctx.font = '600 16px sans-serif';
    ctx.fillText(config.subHeaderText || 'Scan to Download Class 9 & 10 Handwritten Notes', canvasWidth / 2, 105);

    if (config.badgeText) {
      ctx.fillStyle = '#a7f3d0';
      ctx.font = 'bold 15px sans-serif';
      ctx.fillText(config.badgeText, canvasWidth / 2, 140);
    }
  } else if (config.frameStyle === 'card') {
    ctx.fillStyle = config.accentColor || '#0f172a';
    ctx.font = '900 24px sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText(config.headerText || 'KRISHNA STUDY WALLAH', canvasWidth / 2, 55);

    ctx.fillStyle = '#64748b';
    ctx.font = '500 15px sans-serif';
    ctx.fillText(config.subHeaderText || 'Scan QR Code with your smartphone camera or UPI app', canvasWidth / 2, 85);
  }

  // 3. Draw QR Matrix Area
  const qrX = (canvasWidth - baseQrSize) / 2 + padding;
  const qrY = topHeaderHeight + padding;
  const qrDrawableSize = baseQrSize - padding * 2;
  const moduleSize = qrDrawableSize / moduleCount;

  // Background Box for QR code
  ctx.fillStyle = config.bgColor || '#ffffff';
  drawRoundedRect(ctx, qrX - 12, qrY - 12, qrDrawableSize + 24, qrDrawableSize + 24, 16);
  ctx.fill();
  ctx.strokeStyle = '#e2e8f0';
  ctx.lineWidth = 2;
  ctx.stroke();

  // Create Foreground Gradient or Solid Color
  let fgFill: string | CanvasGradient = config.fgColor || '#0f172a';
  if (config.useGradient) {
    const grad = ctx.createLinearGradient(qrX, qrY, qrX + qrDrawableSize, qrY + qrDrawableSize);
    grad.addColorStop(0, config.fgColor || '#1e3a8a');
    grad.addColorStop(1, config.gradientColor || '#2563eb');
    fgFill = grad;
  }

  // Center logo bounding box to skip modules under the logo
  const logoPercentage = config.logoUrl || customLogoImage ? (config.logoSize || 22) / 100 : 0;
  const logoBoxSize = qrDrawableSize * logoPercentage;
  const logoCenterX = qrX + qrDrawableSize / 2;
  const logoCenterY = qrY + qrDrawableSize / 2;
  const logoBoxMinX = logoCenterX - logoBoxSize / 2;
  const logoBoxMaxX = logoCenterX + logoBoxSize / 2;
  const logoBoxMinY = logoCenterY - logoBoxSize / 2;
  const logoBoxMaxY = logoCenterY + logoBoxSize / 2;

  // Draw Matrix Modules
  for (let r = 0; r < moduleCount; r++) {
    for (let c = 0; c < moduleCount; c++) {
      if (modules.get(r, c)) {
        const x = qrX + c * moduleSize;
        const y = qrY + r * moduleSize;

        // Skip modules covered by center logo
        if (
          logoPercentage > 0 &&
          x + moduleSize > logoBoxMinX &&
          x < logoBoxMaxX &&
          y + moduleSize > logoBoxMinY &&
          y < logoBoxMaxY
        ) {
          continue;
        }

        // Check if this module is part of the three position eye squares
        const isTopLeftEye = r < 7 && c < 7;
        const isTopRightEye = r < 7 && c >= moduleCount - 7;
        const isBottomLeftEye = r >= moduleCount - 7 && c < 7;

        if ((isTopLeftEye || isTopRightEye || isBottomLeftEye) && config.eyeColor) {
          ctx.fillStyle = config.eyeColor;
        } else {
          ctx.fillStyle = fgFill;
        }

        if (config.dotStyle === 'dots') {
          ctx.beginPath();
          ctx.arc(x + moduleSize / 2, y + moduleSize / 2, moduleSize / 2.2, 0, Math.PI * 2);
          ctx.fill();
        } else if (config.dotStyle === 'rounded') {
          drawRoundedRect(ctx, x, y, moduleSize, moduleSize, moduleSize / 3);
          ctx.fill();
        } else {
          ctx.fillRect(x, y, moduleSize, moduleSize);
        }
      }
    }
  }

  // 4. Draw Center Logo / Photo Overlay
  if ((config.logoUrl || customLogoImage) && logoBoxSize > 0) {
    try {
      const logoImg = customLogoImage || (config.logoUrl ? await loadImage(config.logoUrl) : null);
      if (logoImg) {
        // Logo Background container
        ctx.fillStyle = config.logoBgColor || '#ffffff';
        ctx.strokeStyle = config.logoBorderColor || '#cbd5e1';
        ctx.lineWidth = config.logoBorderWidth || 3;

        const pad = config.logoPadding || 6;
        const lx = logoBoxMinX - pad;
        const ly = logoBoxMinY - pad;
        const lw = logoBoxSize + pad * 2;
        const lh = logoBoxSize + pad * 2;

        if (config.logoShape === 'circle') {
          ctx.beginPath();
          ctx.arc(logoCenterX, logoCenterY, lw / 2, 0, Math.PI * 2);
          ctx.fill();
          ctx.stroke();

          // Clip and draw image
          ctx.save();
          ctx.beginPath();
          ctx.arc(logoCenterX, logoCenterY, logoBoxSize / 2, 0, Math.PI * 2);
          ctx.clip();
          ctx.drawImage(logoImg, logoBoxMinX, logoBoxMinY, logoBoxSize, logoBoxSize);
          ctx.restore();
        } else {
          const rad = config.logoShape === 'rounded' ? 14 : 4;
          drawRoundedRect(ctx, lx, ly, lw, lh, rad);
          ctx.fill();
          ctx.stroke();

          ctx.save();
          drawRoundedRect(ctx, logoBoxMinX, logoBoxMinY, logoBoxSize, logoBoxSize, rad > 4 ? 10 : 2);
          ctx.clip();
          ctx.drawImage(logoImg, logoBoxMinX, logoBoxMinY, logoBoxSize, logoBoxSize);
          ctx.restore();
        }
      }
    } catch (e) {
      console.warn('Failed to load custom center logo image in QR render:', e);
    }
  }

  // 5. Draw Footer Details & UPI Branding
  if (config.frameStyle === 'standee') {
    const footerY = topHeaderHeight + baseQrSize + 20;

    // Supported UPI Apps badges
    if (config.showUpiIcons) {
      ctx.fillStyle = '#f8fafc';
      drawRoundedRect(ctx, 40, footerY, canvasWidth - 80, 50, 14);
      ctx.fill();
      ctx.strokeStyle = '#e2e8f0';
      ctx.lineWidth = 1.5;
      ctx.stroke();

      ctx.fillStyle = '#0f172a';
      ctx.font = 'bold 14px sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText(
        'Accepted via Google Pay • PhonePe • Paytm • BHIM • Cred • Any UPI App',
        canvasWidth / 2,
        footerY + 30
      );
    }

    // Payee ID / Footer Text
    ctx.fillStyle = '#64748b';
    ctx.font = '500 13px sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText(config.footerText || `Official UPI ID: ${config.upiVpa}`, canvasWidth / 2, footerY + 80);

    ctx.fillStyle = '#94a3b8';
    ctx.font = '400 11px sans-serif';
    ctx.fillText('Generated by Krishna Study Wallah Official Portal', canvasWidth / 2, footerY + 102);
  } else if (config.frameStyle === 'study' || config.frameStyle === 'youtube' || config.frameStyle === 'card') {
    const footerY = topHeaderHeight + baseQrSize + 15;
    ctx.fillStyle = '#475569';
    ctx.font = '600 14px sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText(config.footerText || 'Krishna Study Wallah • Education for Everyone', canvasWidth / 2, footerY + 25);
  }
}

/**
 * Export canvas to image file
 */
export function downloadCanvas(
  canvas: HTMLCanvasElement,
  filename = 'ksw-qr-code.png',
  format: 'png' | 'jpeg' = 'png'
): void {
  const mimeType = format === 'jpeg' ? 'image/jpeg' : 'image/png';
  const dataUrl = canvas.toDataURL(mimeType, 0.95);
  const link = document.createElement('a');
  link.download = filename;
  link.href = dataUrl;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
}

/**
 * Copy canvas image to clipboard
 */
export async function copyCanvasToClipboard(canvas: HTMLCanvasElement): Promise<boolean> {
  return new Promise((resolve) => {
    canvas.toBlob(async (blob) => {
      if (!blob) {
        resolve(false);
        return;
      }
      try {
        await navigator.clipboard.write([
          new ClipboardItem({
            'image/png': blob,
          }),
        ]);
        resolve(true);
      } catch (err) {
        console.error('Failed to copy image to clipboard:', err);
        resolve(false);
      }
    }, 'image/png');
  });
}

/**
 * Print Canvas Standee directly
 */
export function printCanvas(canvas: HTMLCanvasElement, title = 'KSW QR Standee'): void {
  const dataUrl = canvas.toDataURL('image/png');
  const printWindow = window.open('', '_blank');
  if (!printWindow) return;

  printWindow.document.write(`
    <!DOCTYPE html>
    <html>
      <head>
        <title>${title}</title>
        <style>
          body {
            margin: 0;
            display: flex;
            align-items: center;
            justify-content: center;
            min-height: 100vh;
            background: #ffffff;
            font-family: system-ui, -apple-system, sans-serif;
          }
          img {
            max-width: 90vw;
            max-height: 90vh;
            object-fit: contain;
          }
          @media print {
            body { margin: 0; }
            img { width: 100%; max-height: 98vh; }
          }
        </style>
      </head>
      <body>
        <img src="${dataUrl}" alt="QR Standee" />
        <script>
          window.onload = function() {
            window.print();
            window.onafterprint = function() { window.close(); };
          };
        </script>
      </body>
    </html>
  `);
  printWindow.document.close();
}
