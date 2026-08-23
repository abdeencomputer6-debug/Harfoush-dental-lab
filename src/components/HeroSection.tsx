import React from 'react';
import { motion } from 'motion/react';
import { ChevronDown, ArrowRight, ArrowLeft, ShieldCheck, Sparkles, Cpu, Award } from 'lucide-react';
import { DentalToothLogo } from './DentalToothLogo';
import { useLanguage } from '../context/LanguageContext';
import { UI_TRANSLATIONS, LAB_CONTENT_AR, LAB_CONTENT_EN } from '../data/translations';
import zirconiaRestorationImg from '../assets/images/zirconia_restoration_full_1787419083062.jpg';

interface HeroSectionProps {
  onExploreServices: () => void;
  onOpenWhyChooseUs: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({
  onExploreServices,
  onOpenWhyChooseUs
}) => {
  const { language, isArabic } = useLanguage();
  const t = UI_TRANSLATIONS[language];
  const lab = isArabic ? LAB_CONTENT_AR : LAB_CONTENT_EN;

  return (
    <section id="hero" className="relative pt-6 sm:pt-10 pb-12 sm:pb-16 overflow-hidden">
      {/* Subtle Background Glow Elements */}
      <div className="absolute top-10 left-1/2 -translate-x-1/2 w-[340px] sm:w-[500px] h-[340px] sm:h-[500px] bg-cyan-500/10 rounded-full blur-3xl pointer-events-none -z-10" />
      <div className="absolute top-1/3 -right-20 w-72 h-72 bg-blue-600/10 rounded-full blur-3xl pointer-events-none -z-10" />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 flex flex-col items-center text-center">
        
        {/* Top Logo Unit */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mb-4 sm:mb-6"
        >
          <DentalToothLogo size="xl" />
        </motion.div>

        {/* High-End Dental Ceramic Arch Image Showcase */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="relative w-full max-w-sm sm:max-w-md my-2 group"
        >
          {/* Outer glow ring */}
          <div className="absolute -inset-1 bg-gradient-to-r from-cyan-500/30 via-sky-400/20 to-cyan-500/30 rounded-3xl blur-md opacity-70 group-hover:opacity-100 transition-opacity" />
          
          <div className="relative rounded-2xl overflow-hidden border border-cyan-500/30 bg-slate-950/80 shadow-2xl">
            {/* Dental crown image */}
            <img
              src={zirconiaRestorationImg}
              alt="Harfoush Dental Lab - Premium Zirconia Ceramic Restorations"
              referrerPolicy="no-referrer"
              className="w-full h-56 sm:h-64 object-cover object-center transform group-hover:scale-105 transition-transform duration-700 filter brightness-105"
            />
            {/* Dark gradient overlay on image */}
            <div className="absolute inset-0 bg-gradient-to-t from-[#060b11] via-transparent to-transparent opacity-80" />
            
            {/* Floating Precision Tag */}
            <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between px-3 py-1.5 rounded-xl bg-[#060b11]/85 backdrop-blur-md border border-cyan-500/30 text-[11px] text-cyan-300">
              <span className="flex items-center gap-1.5 font-semibold">
                <Sparkles className="w-3.5 h-3.5 text-cyan-400" />
                {isArabic ? 'زركونيا ثلاثية الأبعاد متعددة الطبقات' : 'Anterior Multilayer Zirconia'}
              </span>
              <span className="text-slate-400 font-mono text-[10px]">CAD/CAM 5-Axis</span>
            </div>
          </div>
        </motion.div>

        {/* Main Headings */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mt-6 sm:mt-8 space-y-2"
        >
          <p className="text-xs sm:text-sm font-bold tracking-[0.2em] text-cyan-400 uppercase glow-cyan-text">
            {isArabic ? 'معمل تركيبات وتجميل الأسنان الرقمي' : 'Digital Precision Dental Lab'}
          </p>
          <h1 className="text-2xl sm:text-4xl font-black text-white tracking-wide uppercase drop-shadow-[0_2px_12px_rgba(0,0,0,0.9)]">
            {lab.tagline}
          </h1>

          {/* Sub-Bullets */}
          <div className="flex items-center justify-center gap-2 sm:gap-4 text-xs sm:text-sm text-slate-300 font-semibold tracking-wider pt-1">
            <span className="hover:text-cyan-300 transition-colors">{lab.mottoBullets[0]}</span>
            <span className="text-cyan-400 font-bold">•</span>
            <span className="hover:text-cyan-300 transition-colors">{lab.mottoBullets[1]}</span>
            <span className="text-cyan-400 font-bold">•</span>
            <span className="hover:text-cyan-300 transition-colors">{lab.mottoBullets[2]}</span>
          </div>

          <div className="pt-2 flex justify-center">
            <ChevronDown className="w-5 h-5 text-cyan-400 animate-bounce opacity-80" />
          </div>
        </motion.div>

        {/* About Snippet Box */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="mt-6 w-full max-w-lg glass-card rounded-2xl p-5 sm:p-6 text-center border border-cyan-500/25 shadow-[0_10px_30px_rgba(0,0,0,0.5)] relative"
        >
          <div className="inline-block px-3 py-1 rounded-full bg-cyan-950/60 border border-cyan-500/30 text-[11px] font-bold text-cyan-300 tracking-widest uppercase mb-3">
            {t.aboutHeading}
          </div>
          <p className="text-xs sm:text-sm text-slate-200 leading-relaxed font-normal">
            {lab.aboutBrief}
          </p>

          {/* Glowing CTA Button */}
          <div className="mt-5 pt-1 flex flex-col sm:flex-row items-center justify-center gap-3">
            <button
              id="hero-explore-services-btn"
              onClick={onExploreServices}
              className="w-full sm:w-auto px-7 py-3 rounded-full bg-gradient-to-r from-cyan-500 to-sky-400 hover:from-cyan-400 hover:to-sky-300 text-slate-950 font-black text-xs sm:text-sm tracking-wider uppercase flex items-center justify-center gap-2 shadow-[0_0_25px_rgba(6,182,212,0.6)] hover:shadow-[0_0_35px_rgba(6,182,212,0.85)] transition-all hover:scale-105 active:scale-95 cursor-pointer"
            >
              <span>{t.exploreServicesBtn}</span>
              {isArabic ? <ArrowLeft className="w-4 h-4" /> : <ArrowRight className="w-4 h-4" />}
            </button>

            <button
              id="hero-why-choose-btn"
              onClick={onOpenWhyChooseUs}
              className="w-full sm:w-auto px-5 py-3 rounded-full bg-slate-900/80 hover:bg-cyan-950/60 border border-cyan-500/30 hover:border-cyan-400 text-cyan-300 font-semibold text-xs tracking-wider uppercase transition-all flex items-center justify-center gap-1.5 cursor-pointer"
            >
              <ShieldCheck className="w-3.5 h-3.5" />
              <span>{t.whyChooseUsBtn}</span>
            </button>
          </div>
        </motion.div>

        {/* Quick Micro Stat Badges */}
        <div className="mt-8 grid grid-cols-3 gap-2 sm:gap-4 w-full max-w-lg">
          <div className="p-2.5 rounded-xl bg-slate-900/50 border border-cyan-500/15 flex flex-col items-center">
            <Cpu className="w-4 h-4 text-cyan-400 mb-1" />
            <span className="text-[11px] sm:text-xs font-bold text-white">
              {isArabic ? 'خراطة 5 محاور' : '5-Axis'}
            </span>
            <span className="text-[9px] text-slate-400">
              {isArabic ? 'دقة ميكرونية' : 'German Milling'}
            </span>
          </div>
          <div className="p-2.5 rounded-xl bg-slate-900/50 border border-cyan-500/15 flex flex-col items-center">
            <Award className="w-4 h-4 text-cyan-400 mb-1" />
            <span className="text-[11px] sm:text-xs font-bold text-white">100%</span>
            <span className="text-[9px] text-slate-400">
              {isArabic ? 'خامات معتمدة' : 'Certified Ingot'}
            </span>
          </div>
          <div className="p-2.5 rounded-xl bg-slate-900/50 border border-cyan-500/15 flex flex-col items-center">
            <ShieldCheck className="w-4 h-4 text-cyan-400 mb-1" />
            <span className="text-[11px] sm:text-xs font-bold text-white">
              {isArabic ? 'معايير طبية' : 'Medical ISO'}
            </span>
            <span className="text-[9px] text-slate-400">
              {isArabic ? 'مطابقة حيوية 100%' : 'Biocompatible'}
            </span>
          </div>
        </div>

      </div>
    </section>
  );
};
