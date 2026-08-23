import React from 'react';
import { Smartphone, Monitor, QrCode, FileText, Globe } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { UI_TRANSLATIONS } from '../data/translations';

interface ViewControlsBarProps {
  isPhoneFrame: boolean;
  onTogglePhoneFrame: () => void;
  onOpenQR: () => void;
  onOpenRx: () => void;
  onOpenWhyChooseUs: () => void;
  activeSection: string;
  onNavigate: (section: string) => void;
}

export const ViewControlsBar: React.FC<ViewControlsBarProps> = ({
  isPhoneFrame,
  onTogglePhoneFrame,
  onOpenQR,
  onOpenRx,
  onOpenWhyChooseUs,
  activeSection,
  onNavigate
}) => {
  const { language, toggleLanguage, isArabic } = useLanguage();
  const t = UI_TRANSLATIONS[language];

  const sections = [
    { id: 'about', label: t.navAbout },
    { id: 'services', label: t.navServices },
    { id: 'gallery', label: t.navGallery },
    { id: 'video', label: t.navVideo },
    { id: 'contact', label: t.navContact }
  ];

  return (
    <div className="sticky top-16 sm:top-18 z-30 w-full bg-[#060b11]/95 backdrop-blur-md border-b border-cyan-500/20 py-2 px-3 sm:px-6">
      <div className="max-w-7xl mx-auto flex items-center justify-between gap-2 overflow-x-auto no-scrollbar">
        
        {/* Section Jump Tabs */}
        <div className="flex items-center gap-1 sm:gap-1.5 shrink-0">
          <span className="text-[11px] font-bold text-cyan-400/80 tracking-wider hidden sm:inline-block">
            {t.quickJump}
          </span>
          {sections.map((sec) => (
            <button
              key={sec.id}
              onClick={() => onNavigate(sec.id)}
              className={`px-2.5 sm:px-3 py-1 rounded-full text-xs font-semibold tracking-wider transition-all whitespace-nowrap cursor-pointer ${
                activeSection === sec.id
                  ? 'bg-cyan-500 text-slate-950 shadow-[0_0_12px_rgba(6,182,212,0.6)] font-bold'
                  : 'bg-slate-900/80 text-slate-300 hover:text-white hover:bg-cyan-950/60 border border-cyan-500/20'
              }`}
            >
              {sec.label}
            </button>
          ))}
        </div>

        {/* Right: Mode & Tool Controls */}
        <div className="flex items-center gap-2 shrink-0">
          {/* Quick Lang Switch on Mobile */}
          <button
            onClick={toggleLanguage}
            className="flex items-center gap-1 px-2.5 py-1 rounded-full bg-cyan-950/60 border border-cyan-500/30 text-cyan-300 text-xs font-bold sm:hidden"
            title="تبديل اللغة / Switch Language"
          >
            <Globe className="w-3 h-3 text-cyan-400" />
            <span>{t.switchLangText}</span>
          </button>

          {/* Phone Mockup Frame Toggle */}
          <button
            onClick={onTogglePhoneFrame}
            className={`flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold border transition-all cursor-pointer ${
              isPhoneFrame
                ? 'bg-cyan-950 border-cyan-400 text-cyan-300 shadow-[0_0_12px_rgba(6,182,212,0.4)]'
                : 'bg-slate-900 border-slate-800 text-slate-400 hover:text-white'
            }`}
            title="Toggle View Mode"
          >
            {isPhoneFrame ? <Smartphone className="w-3.5 h-3.5 text-cyan-400" /> : <Monitor className="w-3.5 h-3.5 text-slate-400" />}
            <span className="hidden sm:inline">{isPhoneFrame ? t.phoneFrameMode : t.fluidViewMode}</span>
          </button>

          {/* Scan QR Modal */}
          <button
            onClick={onOpenQR}
            className="flex items-center gap-1 px-2.5 py-1 rounded-full bg-slate-900/90 border border-cyan-500/30 text-cyan-400 hover:text-white hover:border-cyan-400 text-xs font-medium transition-all cursor-pointer"
            title={t.posterQR}
          >
            <QrCode className="w-3.5 h-3.5" />
            <span className="hidden md:inline">{t.posterQR}</span>
          </button>

          {/* Submit Rx */}
          <button
            onClick={onOpenRx}
            className="flex items-center gap-1 px-3 py-1 rounded-full bg-gradient-to-r from-cyan-500 to-sky-400 text-slate-950 text-xs font-bold shadow-[0_0_10px_rgba(6,182,212,0.4)] hover:scale-105 transition-all cursor-pointer active:scale-95"
          >
            <FileText className="w-3.5 h-3.5" />
            <span>{t.navRxOrder}</span>
          </button>
        </div>

      </div>
    </div>
  );
};
