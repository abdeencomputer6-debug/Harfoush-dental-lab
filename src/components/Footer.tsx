import React from 'react';
import { DentalToothLogo } from './DentalToothLogo';
import { ArrowUp } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { UI_TRANSLATIONS, LAB_CONTENT_AR, LAB_CONTENT_EN } from '../data/translations';

interface FooterProps {
  onScrollToTop: () => void;
  onOpenQR: () => void;
  onOpenWhyChooseUs: () => void;
}

export const Footer: React.FC<FooterProps> = ({
  onScrollToTop,
  onOpenQR,
  onOpenWhyChooseUs
}) => {
  const { language, isArabic } = useLanguage();
  const t = UI_TRANSLATIONS[language];
  const lab = isArabic ? LAB_CONTENT_AR : LAB_CONTENT_EN;

  return (
    <footer className="pt-12 pb-16 border-t border-cyan-500/20 bg-[#04080d] relative overflow-hidden">
      {/* Glow highlight line */}
      <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-cyan-500/60 to-transparent" />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 flex flex-col items-center text-center space-y-6">
        
        {/* Brand Logo & Name */}
        <div>
          <DentalToothLogo size="lg" />
        </div>

        {/* Famous Motto / Slogan */}
        <div className="space-y-1">
          <p className="text-xs sm:text-sm font-bold tracking-[0.2em] text-cyan-300 uppercase drop-shadow-[0_0_10px_rgba(6,182,212,0.4)]">
            {lab.slogan}
          </p>
          <p className="text-xs text-slate-300 font-semibold tracking-wider">
            {lab.values}
          </p>
        </div>

        {/* Quality quote banner in stylized script font */}
        <div className="p-3.5 px-6 rounded-2xl bg-cyan-950/30 border border-cyan-500/20 max-w-md">
          <p className="text-sm sm:text-base font-arabic-calligraphy italic text-cyan-200">
            "{lab.quote}"
          </p>
        </div>

        {/* Appreciation Unit with Tooth Outline */}
        <div className="flex items-center justify-center gap-3 pt-2">
          {/* Stylized small tooth SVG */}
          <div className="w-7 h-7 text-cyan-400 shrink-0">
            <svg viewBox="0 0 48 48" fill="none" className="w-full h-full">
              <path
                d="M24 6C18 6 12 9 10 15C8 20 9 26 12 34C14.5 39 17 42 19.5 42C21.5 42 22.5 38 24 34C25.5 38 26.5 42 28.5 42C31 42 33.5 39 36 34C39 26 40 20 38 15C36 9 30 6 24 6Z"
                stroke="currentColor"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </div>

          <div className="text-start">
            <span className="text-xs sm:text-sm font-bold text-white tracking-wider block">
              {lab.footerAppreciation}
            </span>
            <span className="text-[10px] text-cyan-400/90 tracking-wide font-medium">
              {isArabic ? 'خدمة متخصصة لأطباء الأسنان في جميع أنحاء مصر' : 'Serving Dental Surgeons Across Egypt'}
            </span>
          </div>
        </div>

        {/* Footer Quick Links & Back to Top */}
        <div className="pt-6 border-t border-slate-900 w-full flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-400">
          <div className="flex items-center gap-4">
            <button
              onClick={onOpenWhyChooseUs}
              className="hover:text-cyan-300 transition-colors cursor-pointer"
            >
              {isArabic ? 'معايير الجودة المعملية' : 'Lab Quality Standards'}
            </button>
            <span>•</span>
            <button
              onClick={onOpenQR}
              className="hover:text-cyan-300 transition-colors cursor-pointer"
            >
              {t.posterQR}
            </button>
          </div>

          {/* Scroll to Top */}
          <button
            id="footer-back-to-top-btn"
            onClick={onScrollToTop}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-slate-900 border border-cyan-500/20 text-cyan-400 hover:text-white hover:border-cyan-400 transition-all text-[11px] cursor-pointer"
          >
            <span>{t.backToTop}</span>
            <ArrowUp className="w-3.5 h-3.5" />
          </button>
        </div>

        {/* Copyright */}
        <div className="text-[11px] text-slate-400 pt-1">
          {t.copyright}
        </div>

      </div>
    </footer>
  );
};
