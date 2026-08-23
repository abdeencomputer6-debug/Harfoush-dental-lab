import React from 'react';
import { Menu, Phone, QrCode, FileText, Globe } from 'lucide-react';
import { DentalToothLogo } from './DentalToothLogo';
import { useLanguage } from '../context/LanguageContext';
import { UI_TRANSLATIONS, LAB_CONTENT_AR, LAB_CONTENT_EN } from '../data/translations';

interface HeaderProps {
  onOpenMenu: () => void;
  onOpenQR: () => void;
  onOpenRx: () => void;
  onNavigate: (id: string) => void;
}

export const Header: React.FC<HeaderProps> = ({
  onOpenMenu,
  onOpenQR,
  onOpenRx,
  onNavigate
}) => {
  const { language, toggleLanguage, isArabic } = useLanguage();
  const t = UI_TRANSLATIONS[language];
  const lab = isArabic ? LAB_CONTENT_AR : LAB_CONTENT_EN;

  return (
    <header className="sticky top-0 z-40 w-full bg-[#060b11]/90 backdrop-blur-xl border-b border-cyan-500/20 transition-all">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 sm:h-18 flex items-center justify-between">
        
        {/* Brand Logo */}
        <button
          id="header-home-brand-btn"
          onClick={() => onNavigate('hero')}
          className="text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 rounded-lg cursor-pointer"
        >
          <DentalToothLogo size="md" />
        </button>

        {/* Center: Desktop Navigation shortcuts */}
        <nav className="hidden lg:flex items-center gap-6 text-xs font-semibold text-slate-300">
          <button
            onClick={() => onNavigate('about')}
            className="hover:text-cyan-400 transition-colors py-1 cursor-pointer"
          >
            {t.navAbout}
          </button>
          <button
            onClick={() => onNavigate('services')}
            className="hover:text-cyan-400 transition-colors py-1 cursor-pointer"
          >
            {t.navServices}
          </button>
          <button
            onClick={() => onNavigate('gallery')}
            className="hover:text-cyan-400 transition-colors py-1 cursor-pointer"
          >
            {t.navGallery}
          </button>
          <button
            onClick={() => onNavigate('video')}
            className="hover:text-cyan-400 transition-colors py-1 cursor-pointer"
          >
            {t.navVideo}
          </button>
          <button
            onClick={() => onNavigate('contact')}
            className="hover:text-cyan-400 transition-colors py-1 cursor-pointer"
          >
            {t.navContact}
          </button>
        </nav>

        {/* Right: Quick Action Controls */}
        <div className="flex items-center gap-2 sm:gap-3">
          {/* Language Switcher Button */}
          <button
            id="header-lang-btn"
            onClick={toggleLanguage}
            title={isArabic ? 'Switch to English' : 'التحويل إلى اللغة العربية'}
            className="flex items-center gap-1.5 px-2.5 sm:px-3 py-1.5 rounded-xl bg-cyan-950/70 hover:bg-cyan-900 border border-cyan-500/40 text-cyan-300 hover:text-white text-xs font-bold transition-all shadow-[0_0_10px_rgba(6,182,212,0.2)] cursor-pointer"
          >
            <Globe className="w-3.5 h-3.5 text-cyan-400" />
            <span className="tracking-wide">{t.switchLangText}</span>
          </button>

          {/* Scan QR Icon Button */}
          <button
            id="header-qr-btn"
            onClick={onOpenQR}
            title={t.posterQR}
            className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-slate-900/90 border border-cyan-500/30 text-cyan-400 hover:text-white hover:bg-cyan-500/20 flex items-center justify-center transition-all hover:scale-105 cursor-pointer"
            aria-label="Scan poster QR"
          >
            <QrCode className="w-4 h-4" />
          </button>

          {/* Quick Call */}
          <a
            id="header-phone-btn"
            href={`tel:${lab.phone1Raw}`}
            title={`Call ${lab.phone1}`}
            className="hidden sm:flex items-center gap-2 px-3 py-2 rounded-xl bg-cyan-950/50 border border-cyan-500/30 text-cyan-300 hover:text-white hover:border-cyan-400 text-xs font-semibold transition-all"
          >
            <Phone className="w-3.5 h-3.5 text-cyan-400" />
            <span className="font-mono text-[11px]">{lab.phone1}</span>
          </a>

          {/* Submit Rx Button */}
          <button
            id="header-submit-rx-btn"
            onClick={onOpenRx}
            className="hidden md:flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-bold text-xs tracking-wider transition-all shadow-[0_0_15px_rgba(6,182,212,0.4)] cursor-pointer active:scale-95"
          >
            <FileText className="w-3.5 h-3.5 text-slate-950 font-bold" />
            <span>{t.navRxOrder}</span>
          </button>

          {/* Mobile Hamburger Menu Toggle Button */}
          <button
            id="header-hamburger-menu-btn"
            onClick={onOpenMenu}
            className="w-10 h-10 rounded-xl bg-gradient-to-br from-slate-900 to-cyan-950/80 border border-cyan-500/40 text-cyan-300 hover:text-white hover:border-cyan-400 flex items-center justify-center transition-all hover:shadow-[0_0_15px_rgba(6,182,212,0.3)] active:scale-95 cursor-pointer"
            aria-label="Toggle navigation drawer"
          >
            <Menu className="w-5 h-5" />
          </button>
        </div>
      </div>
    </header>
  );
};
