import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Cpu, ShieldCheck, Users, Clock, ChevronDown, CheckCircle2, Sparkles, Layers } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { LAB_FEATURES_AR, LAB_FEATURES_EN } from '../data/labData';
import { UI_TRANSLATIONS, LAB_CONTENT_AR, LAB_CONTENT_EN } from '../data/translations';
import cadArtistryShowcaseImg from '../assets/images/digital_cad_artistry_showcase_1787421946941.jpg';

const iconMap = {
  Cpu: Cpu,
  ShieldCheck: ShieldCheck,
  Users: Users,
  Clock: Clock
};

export const AboutSection: React.FC = () => {
  const { language, isArabic } = useLanguage();
  const t = UI_TRANSLATIONS[language];
  const lab = isArabic ? LAB_CONTENT_AR : LAB_CONTENT_EN;
  const features = isArabic ? LAB_FEATURES_AR : LAB_FEATURES_EN;

  const [expandedFeature, setExpandedFeature] = useState<string | null>('tech');

  const toggleFeature = (id: string) => {
    setExpandedFeature(expandedFeature === id ? null : id);
  };

  return (
    <section id="about" className="py-12 sm:py-16 border-t border-cyan-500/20 relative">
      {/* Background Accent Glow */}
      <div className="absolute top-1/2 left-0 w-64 h-64 bg-cyan-600/10 rounded-full blur-3xl pointer-events-none -z-10" />

      <div className="max-w-4xl mx-auto px-4 sm:px-6">
        
        {/* Section Header */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-cyan-950/60 border border-cyan-500/30 text-cyan-300 text-xs font-bold tracking-widest uppercase mb-2">
            <Sparkles className="w-3.5 h-3.5 text-cyan-400" />
            <span>{t.aboutHeading}</span>
          </div>
          <h2 className="text-xl sm:text-3xl font-black text-white tracking-wide uppercase">
            {t.aboutSubheading}
          </h2>
        </div>

        {/* CAD/CAM Model Feature Image */}
        <div className="glass-card rounded-2xl overflow-hidden border border-cyan-500/30 p-4 sm:p-6 mb-8 relative">
          <div className="flex flex-col sm:flex-row items-center gap-5">
            {/* Image Preview */}
            <div className="relative w-full sm:w-1/2 rounded-xl overflow-hidden border border-cyan-500/30 bg-slate-950 group">
              <img
                src={cadArtistryShowcaseImg}
                alt="Harfoush Dental Lab - Digital CAD/CAM & Dental Artistry Showcase"
                referrerPolicy="no-referrer"
                className="w-full h-52 sm:h-60 object-cover object-center group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#060b11] via-transparent to-transparent opacity-60" />
              <div className="absolute bottom-2 inset-x-2 px-2.5 py-1 rounded-lg bg-black/80 backdrop-blur-md border border-cyan-500/30 text-[10px] text-cyan-300 font-mono flex items-center justify-between">
                <span className="flex items-center gap-1">
                  <Layers className="w-3 h-3 text-cyan-400" />
                  <span>{isArabic ? 'ربط مباشر للمسح الرقمي 3D' : '3D Intraoral Scan Sync'}</span>
                </span>
                <span className="text-slate-400">Exocad & 3Shape</span>
              </div>
            </div>

            {/* Core Value Statement */}
            <div className="w-full sm:w-1/2 text-start space-y-3">
              <p className="text-sm sm:text-base text-slate-100 font-medium leading-relaxed">
                "{lab.aboutExtended}"
              </p>
              <div className="flex items-center gap-2 pt-1 text-xs text-cyan-300 font-semibold">
                <span className="w-2 h-2 rounded-full bg-cyan-400" />
                <span>{isArabic ? 'برامج تصميم سنية متطورة Exocad DentalCAD' : 'Exocad DentalCAD & 3Shape Integrated'}</span>
              </div>
              <p className="text-xs text-slate-300 leading-relaxed">
                {isArabic
                  ? 'يقع معمل حرفوش في الإسكندرية (سموحة بجوار جامعة فاروس، برادايس ١)، ونتعاون مع نخبة من أطباء ومراكز طب الأسنان لتقديم تركيبات ذات دقة هندسية عالية ولمسات جمالية طبيعية.'
                  : 'Located in Alexandria (Smouha, next to Pharos University, Paradise 1), Egypt, we partner with premier dental clinics to engineer flawless anatomical restorations.'}
              </p>
            </div>
          </div>
        </div>

        {/* 4 High-Tech Feature Cards */}
        <div className="space-y-3">
          {features.map((feat) => {
            const Icon = iconMap[feat.iconName];
            const isExpanded = expandedFeature === feat.id;

            return (
              <div
                key={feat.id}
                id={`feature-${feat.id}`}
                className={`glass-card rounded-xl border transition-all duration-300 overflow-hidden cursor-pointer ${
                  isExpanded ? 'border-cyan-400 bg-cyan-950/20 shadow-[0_0_20px_rgba(6,182,212,0.2)]' : 'border-cyan-500/25 hover:border-cyan-500/50'
                }`}
                onClick={() => toggleFeature(feat.id)}
              >
                {/* Main Row */}
                <div className="p-4 flex items-center justify-between">
                  <div className="flex items-center gap-3.5">
                    {/* Glowing Icon Bubble */}
                    <div className="w-10 h-10 rounded-xl bg-cyan-950/80 border border-cyan-500/40 flex items-center justify-center text-cyan-400 shadow-[0_0_12px_rgba(6,182,212,0.3)] shrink-0">
                      <Icon className="w-5 h-5" />
                    </div>
                    <div className="text-start">
                      <h3 className="text-sm sm:text-base font-bold text-white tracking-wide">
                        {feat.title}
                      </h3>
                      <p className="text-xs text-cyan-300/80 font-normal">
                        {feat.subtitle}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-3 shrink-0">
                    <span className="hidden sm:inline-block text-[11px] font-mono px-2.5 py-0.5 rounded bg-cyan-950/80 border border-cyan-500/30 text-cyan-300 font-semibold">
                      {feat.stats}
                    </span>
                    <ChevronDown
                      className={`w-5 h-5 text-cyan-400 transition-transform duration-300 ${
                        isExpanded ? 'rotate-180 text-white' : ''
                      }`}
                    />
                  </div>
                </div>

                {/* Expanded Details Drawer */}
                <AnimatePresence>
                  {isExpanded && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      exit={{ opacity: 0, height: 0 }}
                      transition={{ duration: 0.3 }}
                      className="px-4 pb-4 pt-1 border-t border-cyan-500/20 bg-slate-950/60 text-start"
                    >
                      <p className="text-xs sm:text-sm text-slate-200 leading-relaxed mb-3">
                        {feat.description}
                      </p>
                      
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-[11px] text-slate-300">
                        <div className="flex items-center gap-1.5">
                          <CheckCircle2 className="w-3.5 h-3.5 text-cyan-400 shrink-0" />
                          <span>{isArabic ? 'بروتوكول تصنيع معتمد وفق أعلى المعايير' : 'ISO 13485 Certified Protocol'}</span>
                        </div>
                        <div className="flex items-center gap-1.5">
                          <CheckCircle2 className="w-3.5 h-3.5 text-cyan-400 shrink-0" />
                          <span>{isArabic ? 'إغلاق حفافي عالي الدقة يمنع التسريب' : 'High-Definition Optical Margin Seal'}</span>
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
};
