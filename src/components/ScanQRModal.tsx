import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Share2, Copy, Check, Printer, Download, Sparkles, MessageCircle, Globe, FileText, Palette } from 'lucide-react';
import QRCode from 'qrcode';
import { useLanguage } from '../context/LanguageContext';
import { UI_TRANSLATIONS, LAB_CONTENT_AR, LAB_CONTENT_EN } from '../data/translations';
import harfoushOfficialLogoImg from '../assets/images/harfoush_official_logo_1787418038976.jpg';

interface ScanQRModalProps {
  isOpen: boolean;
  onClose: () => void;
}

type QRTarget = 'website' | 'whatsapp' | 'prescription';
type ThemeMode = 'dark' | 'light';

export const ScanQRModal: React.FC<ScanQRModalProps> = ({ isOpen, onClose }) => {
  const { language, isArabic } = useLanguage();
  const t = UI_TRANSLATIONS[language];
  const lab = isArabic ? LAB_CONTENT_AR : LAB_CONTENT_EN;

  const [copied, setCopied] = useState(false);
  const [qrTarget, setQrTarget] = useState<QRTarget>('website');
  const [themeMode, setThemeMode] = useState<ThemeMode>('dark');
  const [isGenerating, setIsGenerating] = useState(false);

  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const printContainerRef = useRef<HTMLDivElement | null>(null);

  const currentOrigin = typeof window !== 'undefined' ? window.location.origin + window.location.pathname : 'https://harfoushdentallab.com';
  
  const getTargetUrl = () => {
    switch (qrTarget) {
      case 'whatsapp':
        return `https://wa.me/201022471965?text=${encodeURIComponent(isArabic ? 'مرحباً معمل حرفوش لتركيبات الأسنان، أود الاستفسار عن خدماتكم المعملية وإرسال حالة.' : 'Hello Harfoush Dental Lab, I would like to inquire about your services and send a case.')}`;
      case 'prescription':
        return `${currentOrigin}#rx`;
      case 'website':
      default:
        return currentOrigin;
    }
  };

  const currentUrl = getTargetUrl();

  const handleCopyLink = () => {
    navigator.clipboard.writeText(currentUrl);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  // Draw High-Res Poster on Canvas
  useEffect(() => {
    if (!isOpen) return;

    const renderPoster = async () => {
      const canvas = canvasRef.current;
      if (!canvas) return;

      const ctx = canvas.getContext('2d');
      if (!ctx) return;

      const size = 1200; // High-resolution canvas
      canvas.width = size;
      canvas.height = size;

      const isDark = themeMode === 'dark';
      const bgColor = isDark ? '#060b11' : '#ffffff';
      const fgColor = isDark ? '#ffffff' : '#0f172a';
      const accentCyan = '#00f2fe';
      const deepCyan = '#0891b2';

      // 1. Draw Background
      ctx.fillStyle = bgColor;
      ctx.fillRect(0, 0, size, size);

      if (isDark) {
        // Futuristic radial ambient glow
        const radial = ctx.createRadialGradient(size / 2, size / 2, 50, size / 2, size / 2, size / 1.4);
        radial.addColorStop(0, 'rgba(8, 145, 178, 0.25)');
        radial.addColorStop(0.5, 'rgba(6, 182, 212, 0.08)');
        radial.addColorStop(1, 'rgba(6, 11, 17, 0)');
        ctx.fillStyle = radial;
        ctx.fillRect(0, 0, size, size);

        // Ambient particles / grid dots
        ctx.fillStyle = 'rgba(6, 182, 212, 0.15)';
        for (let i = 40; i < size; i += 60) {
          for (let j = 40; j < size; j += 60) {
            if ((i + j) % 120 === 0) {
              ctx.beginPath();
              ctx.arc(i, j, 1.5, 0, Math.PI * 2);
              ctx.fill();
            }
          }
        }
      }

      // 2. Outer Cybernetic HUD Brackets & Glow
      const frameX = 80;
      const frameY = 160;
      const frameW = size - 160;
      const frameH = size - 280;
      const radius = 48;

      if (isDark) {
        // Glowing outline
        ctx.shadowColor = 'rgba(0, 242, 254, 0.7)';
        ctx.shadowBlur = 24;
      } else {
        ctx.shadowColor = 'rgba(14, 165, 233, 0.2)';
        ctx.shadowBlur = 10;
      }

      // Rounded white card for the QR
      ctx.fillStyle = isDark ? '#ffffff' : '#f8fafc';
      ctx.beginPath();
      ctx.roundRect(frameX, frameY, frameW, frameH, radius);
      ctx.fill();

      // Reset shadow for subsequent drawings
      ctx.shadowBlur = 0;

      // Card border
      ctx.strokeStyle = isDark ? 'rgba(0, 242, 254, 0.9)' : '#0284c7';
      ctx.lineWidth = 6;
      ctx.beginPath();
      ctx.roundRect(frameX, frameY, frameW, frameH, radius);
      ctx.stroke();

      // Cybernetic Corner Brackets (Outside the card)
      const bracketMargin = 40;
      const bX = frameX - bracketMargin;
      const bY = frameY - bracketMargin;
      const bW = frameW + bracketMargin * 2;
      const bH = frameH + bracketMargin * 2;
      const armLen = 90;

      ctx.strokeStyle = accentCyan;
      ctx.lineWidth = 8;
      ctx.lineCap = 'round';

      // Top-Left bracket
      ctx.beginPath();
      ctx.moveTo(bX + armLen, bY);
      ctx.lineTo(bX + 32, bY);
      ctx.arcTo(bX, bY, bX, bY + 32, 32);
      ctx.lineTo(bX, bY + armLen);
      ctx.stroke();

      // Top-Right bracket
      ctx.beginPath();
      ctx.moveTo(bX + bW - armLen, bY);
      ctx.lineTo(bX + bW - 32, bY);
      ctx.arcTo(bX + bW, bY, bX + bW, bY + 32, 32);
      ctx.lineTo(bX + bW, bY + armLen);
      ctx.stroke();

      // Bottom-Left bracket
      ctx.beginPath();
      ctx.moveTo(bX, bY + bH - armLen);
      ctx.lineTo(bX, bY + bH - 32);
      ctx.arcTo(bX, bY + bH, bX + 32, bY + bH, 32);
      ctx.lineTo(bX + armLen, bY + bH);
      ctx.stroke();

      // Bottom-Right bracket
      ctx.beginPath();
      ctx.moveTo(bX + bW - armLen, bY + bH);
      ctx.lineTo(bX + bW - 32, bY + bH);
      ctx.arcTo(bX + bW, bY + bH, bX + bW, bY + bH - 32, 32);
      ctx.lineTo(bX + bW, bY + bH - armLen);
      ctx.stroke();

      // Side Chevron Arrows (>>>)
      ctx.strokeStyle = accentCyan;
      ctx.lineWidth = 6;
      const arrowX = bX + bW + 18;
      const arrowY = size / 2 - 10;
      for (let k = 0; k < 3; k++) {
        const offset = k * 18;
        ctx.beginPath();
        ctx.moveTo(arrowX + offset, arrowY - 24);
        ctx.lineTo(arrowX + offset + 18, arrowY);
        ctx.lineTo(arrowX + offset, arrowY + 24);
        ctx.stroke();
      }

      // 3. Header Typography
      ctx.textAlign = 'center';
      
      // Top Subtitle: "SCAN TO DISCOVER"
      ctx.font = 'bold 30px "Outfit", "Plus Jakarta Sans", sans-serif';
      ctx.fillStyle = isDark ? '#38bdf8' : '#0284c7';
      ctx.letterSpacing = '6px';
      ctx.fillText('S C A N   T O   D I S C O V E R', size / 2, 75);

      // Top Title: "PREMIUM DENTAL SOLUTIONS"
      ctx.font = '900 42px "Outfit", "Cairo", sans-serif';
      ctx.fillStyle = isDark ? '#00f2fe' : '#0f172a';
      if (isDark) {
        ctx.shadowColor = 'rgba(0, 242, 254, 0.9)';
        ctx.shadowBlur = 18;
      }
      ctx.fillText(isArabic ? 'PREMIUM DENTAL SOLUTIONS' : 'PREMIUM DENTAL SOLUTIONS', size / 2, 125);
      ctx.shadowBlur = 0;

      // 4. Generate QR Code Matrix with Error Correction Level H (30%)
      const qr = QRCode.create(currentUrl, { errorCorrectionLevel: 'H' });
      const modules = qr.modules;
      const count = modules.size;

      // Inner QR Code Area
      const qrPadding = 50;
      const qrInnerX = frameX + qrPadding;
      const qrInnerY = frameY + qrPadding;
      const qrInnerSize = frameW - qrPadding * 2;
      const cellSize = qrInnerSize / count;

      // Helper to determine if a cell belongs to position eyes
      const isPositionEye = (r: number, c: number) => {
        // Top-Left
        if (r < 7 && c < 7) return true;
        // Top-Right
        if (r < 7 && c >= count - 7) return true;
        // Bottom-Left
        if (r >= count - 7 && c < 7) return true;
        return false;
      };

      // Center logo exclusion box (center 9x9 modules)
      const centerStart = Math.floor(count / 2) - 4;
      const centerEnd = Math.ceil(count / 2) + 4;
      const isCenterLogoArea = (r: number, c: number) => {
        return r >= centerStart && r <= centerEnd && c >= centerStart && c <= centerEnd;
      };

      // Draw standard data dots (rounded pills / circles)
      ctx.fillStyle = '#060b11';
      for (let r = 0; r < count; r++) {
        for (let c = 0; c < count; c++) {
          if (modules.get(r, c)) {
            if (!isPositionEye(r, c) && !isCenterLogoArea(r, c)) {
              const dotX = qrInnerX + c * cellSize;
              const dotY = qrInnerY + r * cellSize;
              const dotRadius = cellSize * 0.44;

              ctx.beginPath();
              ctx.arc(dotX + cellSize / 2, dotY + cellSize / 2, dotRadius, 0, Math.PI * 2);
              ctx.fill();
            }
          }
        }
      }

      // Draw the 3 Position Eyes with Stylized Cyan Core
      const drawEye = (originR: number, originC: number) => {
        const eyeX = qrInnerX + originC * cellSize;
        const eyeY = qrInnerY + originR * cellSize;
        const eyeSize = 7 * cellSize;
        const eyeCorner = 24;

        // Outer Dark Box
        ctx.fillStyle = '#060b11';
        ctx.beginPath();
        ctx.roundRect(eyeX, eyeY, eyeSize, eyeSize, eyeCorner);
        ctx.fill();

        // Inner White Gap Box
        const gap = cellSize * 1.05;
        ctx.fillStyle = '#ffffff';
        ctx.beginPath();
        ctx.roundRect(eyeX + gap, eyeY + gap, eyeSize - gap * 2, eyeSize - gap * 2, 16);
        ctx.fill();

        // Inner Center Core (Cyan/Teal Gradient with glow)
        const coreGradient = ctx.createLinearGradient(eyeX, eyeY, eyeX + eyeSize, eyeY + eyeSize);
        coreGradient.addColorStop(0, '#00f2fe');
        coreGradient.addColorStop(1, '#0891b2');
        ctx.fillStyle = coreGradient;

        const coreGap = cellSize * 2.1;
        ctx.beginPath();
        ctx.roundRect(eyeX + coreGap, eyeY + coreGap, eyeSize - coreGap * 2, eyeSize - coreGap * 2, 12);
        ctx.fill();
      };

      // Top-Left Eye
      drawEye(0, 0);
      // Top-Right Eye
      drawEye(0, count - 7);
      // Bottom-Left Eye
      drawEye(count - 7, 0);

      // 5. Draw Center Logo Shield
      const centerSize = (centerEnd - centerStart + 1.2) * cellSize;
      const centerCenterX = qrInnerX + (count * cellSize) / 2;
      const centerCenterY = qrInnerY + (count * cellSize) / 2;
      const centerBoxX = centerCenterX - centerSize / 2;
      const centerBoxY = centerCenterY - centerSize / 2;

      // Dark Badge Card with Cyan Border
      ctx.fillStyle = '#060b11';
      ctx.shadowColor = 'rgba(0, 242, 254, 0.8)';
      ctx.shadowBlur = 16;
      ctx.beginPath();
      ctx.roundRect(centerBoxX, centerBoxY, centerSize, centerSize, 28);
      ctx.fill();
      ctx.shadowBlur = 0;

      ctx.strokeStyle = '#00f2fe';
      ctx.lineWidth = 4.5;
      ctx.beginPath();
      ctx.roundRect(centerBoxX, centerBoxY, centerSize, centerSize, 28);
      ctx.stroke();

      // Load and draw official logo inside center shield
      const logoImg = new Image();
      logoImg.crossOrigin = 'anonymous';
      logoImg.src = harfoushOfficialLogoImg;

      logoImg.onload = () => {
        const pad = 12;
        ctx.drawImage(
          logoImg,
          centerBoxX + pad,
          centerBoxY + pad,
          centerSize - pad * 2,
          centerSize - pad * 2
        );

        // 6. Bottom Signature / Calligraphy
        ctx.textAlign = 'center';
        ctx.font = 'italic 34px "Playfair Display", "Amiri", serif';
        ctx.fillStyle = isDark ? '#a5f3fc' : '#0369a1';
        ctx.fillText(
          isArabic ? 'معمل حرفوش لتركيبات وتجميل الأسنان الرقمية' : 'Harfoush Dental Lab — Precision Meets Artistry',
          size / 2,
          size - 60
        );

        ctx.font = 'bold 18px "Outfit", "Cairo", sans-serif';
        ctx.fillStyle = isDark ? '#38bdf8' : '#64748b';
        ctx.letterSpacing = '3px';
        ctx.fillText(
          isArabic ? 'هاتف وواتساب: 01022471965 | الإسكندرية، سموحة' : 'TEL / WHATSAPP: +20 102 247 1965 | ALEXANDRIA',
          size / 2,
          size - 25
        );
      };
    };

    renderPoster();
  }, [isOpen, qrTarget, themeMode, currentUrl, isArabic]);

  // Handle Print Action
  const handlePrint = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const dataUrl = canvas.toDataURL('image/png');
    const printWindow = window.open('', '_blank');
    if (!printWindow) {
      window.print();
      return;
    }

    printWindow.document.write(`
      <!DOCTYPE html>
      <html>
        <head>
          <title>Harfoush Dental Lab - QR Poster</title>
          <style>
            @page {
              size: A4 portrait;
              margin: 0;
            }
            body {
              margin: 0;
              padding: 0;
              background-color: ${themeMode === 'dark' ? '#060b11' : '#ffffff'};
              display: flex;
              align-items: center;
              justify-content: center;
              min-height: 100vh;
              font-family: sans-serif;
            }
            .poster-container {
              width: 88vw;
              max-width: 700px;
              text-align: center;
            }
            img {
              width: 100%;
              height: auto;
              border-radius: 16px;
              box-shadow: 0 10px 30px rgba(0,0,0,0.3);
            }
          </style>
        </head>
        <body>
          <div class="poster-container">
            <img src="${dataUrl}" alt="Harfoush Dental Lab QR Poster" />
          </div>
          <script>
            setTimeout(() => {
              window.print();
              window.close();
            }, 400);
          </script>
        </body>
      </html>
    `);
    printWindow.document.close();
  };

  // Handle Download High-Res PNG
  const handleDownload = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    setIsGenerating(true);
    try {
      const link = document.createElement('a');
      link.download = `Harfoush-Dental-Lab-QR-Poster-${qrTarget}-${themeMode}.png`;
      link.href = canvas.toDataURL('image/png', 1.0);
      link.click();
    } finally {
      setIsGenerating(false);
    }
  };

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 overflow-y-auto">
        {/* Backdrop */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 bg-black/90 backdrop-blur-lg"
        />

        {/* Modal Main Container */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 15 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 15 }}
          className="relative w-full max-w-xl bg-gradient-to-b from-[#08121e] to-[#04080e] border-2 border-cyan-500/40 rounded-3xl p-4 sm:p-6 text-center z-10 shadow-[0_0_90px_rgba(6,182,212,0.35)] overflow-hidden my-auto"
        >
          {/* Close button */}
          <button
            onClick={onClose}
            id="close-qr-poster-modal-btn"
            className={`absolute top-4 ${isArabic ? 'left-4' : 'right-4'} w-9 h-9 rounded-full bg-slate-900 border border-cyan-500/30 text-cyan-400 hover:text-white hover:border-cyan-400 flex items-center justify-center transition-all cursor-pointer z-20`}
          >
            <X className="w-4 h-4" />
          </button>

          {/* Header Title */}
          <div className="text-center mb-4">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-cyan-950/80 border border-cyan-500/30 text-cyan-300 text-xs font-semibold mb-2">
              <Sparkles className="w-3.5 h-3.5 text-cyan-400" />
              <span>{isArabic ? 'بوستر الرمز التعريفي الفاخر للطباعة' : 'Official Luxury QR Print Poster'}</span>
            </div>
            <h2 className="text-lg sm:text-xl font-bold text-white">
              {isArabic ? 'رمز QR معمل حرفوش جاهز للطباعة والمسح' : 'Printable & Scannable QR Code Poster'}
            </h2>
          </div>

          {/* Quick Target Selectors */}
          <div className="flex flex-wrap items-center justify-center gap-2 mb-4 bg-slate-900/80 p-1.5 rounded-2xl border border-cyan-500/20">
            <button
              onClick={() => setQrTarget('website')}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-medium transition-all cursor-pointer ${
                qrTarget === 'website'
                  ? 'bg-cyan-500 text-slate-950 font-bold shadow-md shadow-cyan-500/30'
                  : 'text-slate-300 hover:text-white hover:bg-slate-800'
              }`}
            >
              <Globe className="w-3.5 h-3.5" />
              <span>{isArabic ? 'بوابة المعمل' : 'Lab Portal'}</span>
            </button>

            <button
              onClick={() => setQrTarget('whatsapp')}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-medium transition-all cursor-pointer ${
                qrTarget === 'whatsapp'
                  ? 'bg-emerald-500 text-slate-950 font-bold shadow-md shadow-emerald-500/30'
                  : 'text-slate-300 hover:text-white hover:bg-slate-800'
              }`}
            >
              <MessageCircle className="w-3.5 h-3.5" />
              <span>{isArabic ? 'واتساب مباشر (01022471965)' : 'WhatsApp (01022471965)'}</span>
            </button>

            <button
              onClick={() => setQrTarget('prescription')}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-medium transition-all cursor-pointer ${
                qrTarget === 'prescription'
                  ? 'bg-indigo-500 text-white font-bold shadow-md shadow-indigo-500/30'
                  : 'text-slate-300 hover:text-white hover:bg-slate-800'
              }`}
            >
              <FileText className="w-3.5 h-3.5" />
              <span>{isArabic ? 'الروشتة الرقمية' : 'Digital Rx'}</span>
            </button>

            {/* Theme Toggle (Dark Cyber vs Light Print) */}
            <button
              onClick={() => setThemeMode(themeMode === 'dark' ? 'light' : 'dark')}
              className="flex items-center gap-1 px-2.5 py-1.5 rounded-xl text-xs bg-slate-800/80 text-cyan-300 hover:text-white border border-cyan-500/30 cursor-pointer ml-1"
              title={isArabic ? 'تبديل نمط الخلفية (ليلي فاخر / أبيض موفر للحبر)' : 'Switch Theme (Dark / Light Print)'}
            >
              <Palette className="w-3.5 h-3.5 text-cyan-400" />
              <span>{themeMode === 'dark' ? (isArabic ? 'النمط الفاخر' : 'Dark Cyber') : (isArabic ? 'نمط الورق الأبيض' : 'Light Paper')}</span>
            </button>
          </div>

          {/* Visual Poster Frame Container Matching Uploaded Image */}
          <div 
            ref={printContainerRef}
            className="relative mx-auto w-full max-w-sm aspect-square rounded-2xl overflow-hidden shadow-[0_0_50px_rgba(6,182,212,0.35)] border border-cyan-500/40 flex items-center justify-center bg-black"
          >
            {/* The Actual Canvas Rendering the Exact Reference Artwork */}
            <canvas
              ref={canvasRef}
              className="w-full h-full object-contain filter contrast-105"
            />
          </div>

          {/* Active Link Indicator */}
          <div className="mt-3 text-[11px] text-slate-400 font-mono flex items-center justify-center gap-1 truncate px-4">
            <span className="text-cyan-400 font-bold">{isArabic ? 'الهدف المربوط:' : 'Target URL:'}</span>
            <span className="truncate max-w-xs text-slate-300">{currentUrl}</span>
          </div>

          {/* Action Buttons: Print, Download, Share, Copy */}
          <div className="mt-4 pt-3 border-t border-cyan-500/20 grid grid-cols-2 sm:grid-cols-4 gap-2">
            {/* Direct Print Button */}
            <button
              onClick={handlePrint}
              id="print-qr-poster-btn"
              className="py-2.5 px-3 rounded-xl bg-gradient-to-r from-cyan-600 to-blue-600 hover:from-cyan-500 hover:to-blue-500 text-white text-xs font-bold flex items-center justify-center gap-1.5 shadow-lg shadow-cyan-600/30 transition-all cursor-pointer active:scale-95"
            >
              <Printer className="w-4 h-4" />
              <span>{isArabic ? 'طباعة البوستر' : 'Print Poster'}</span>
            </button>

            {/* Download High-Res Image Button */}
            <button
              onClick={handleDownload}
              id="download-qr-poster-btn"
              disabled={isGenerating}
              className="py-2.5 px-3 rounded-xl bg-slate-900 border border-cyan-500/50 hover:bg-cyan-950 text-cyan-300 hover:text-white text-xs font-bold flex items-center justify-center gap-1.5 transition-all cursor-pointer active:scale-95"
            >
              <Download className="w-4 h-4 text-cyan-400" />
              <span>{isArabic ? 'تحميل صورة HD' : 'Download PNG'}</span>
            </button>

            {/* Copy Link Button */}
            <button
              onClick={handleCopyLink}
              id="copy-qr-url-btn"
              className="py-2.5 px-3 rounded-xl bg-slate-900 border border-slate-700 hover:border-cyan-500/40 text-slate-200 hover:text-white text-xs font-medium flex items-center justify-center gap-1.5 transition-all cursor-pointer active:scale-95"
            >
              {copied ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4 text-cyan-400" />}
              <span>{copied ? (isArabic ? 'تم النسخ!' : 'Copied!') : (isArabic ? 'نسخ الرابط' : 'Copy Link')}</span>
            </button>

            {/* Share via WhatsApp */}
            <a
              href={`https://wa.me/?text=${encodeURIComponent(
                isArabic
                  ? `امسح رمز QR معمل حرفوش لتركيبات الأسنان الرقمية أو تصفح البوابة: ${currentUrl}`
                  : `Scan Harfoush Dental Lab QR code or visit: ${currentUrl}`
              )}`}
              target="_blank"
              rel="noreferrer"
              id="share-qr-whatsapp-btn"
              className="py-2.5 px-3 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold flex items-center justify-center gap-1.5 shadow-md shadow-emerald-700/30 transition-all cursor-pointer"
            >
              <Share2 className="w-4 h-4" />
              <span>{isArabic ? 'مشاركة' : 'Share'}</span>
            </a>
          </div>

          <p className="mt-3 text-[10px] text-slate-400">
            {isArabic
              ? '💡 يمكنك طباعة البوستر بجودة عالية لتعليقه داخل العيادة، أو حفظ الصورة وإرسالها للأطباء ومراكز الأسنان.'
              : '💡 Print this high-definition poster for your dental clinic display or download to share with doctors.'}
          </p>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};

