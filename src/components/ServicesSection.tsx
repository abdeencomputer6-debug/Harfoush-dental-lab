import React from 'react';
import { motion } from 'motion/react';
import { Layers, ChevronRight, ChevronLeft, ShieldCheck, Zap } from 'lucide-react';
import { DENTAL_SERVICES_AR, DENTAL_SERVICES_EN } from '../data/labData';
import { DentalService } from '../types';
import { useLanguage } from '../context/LanguageContext';
import { UI_TRANSLATIONS } from '../data/translations';

interface ServicesSectionProps {
  onSelectService: (service: DentalService) => void;
  onOpenWhyChooseUs: () => void;
  onOpenRx: () => void;
}

export const ServicesSection: React.FC<ServicesSectionProps> = ({
  onSelectService,
  onOpenWhyChooseUs,
  onOpenRx
}) => {
  const { language, isArabic } = useLanguage();
  const t = UI_TRANSLATIONS[language];
  const services = isArabic ? DENTAL_SERVICES_AR : DENTAL_SERVICES_EN;

  return (
    <section id="services" className="py-12 sm:py-16 border-t border-cyan-500/20 relative">
      {/* Background radial glow */}
      <div className="absolute top-1/3 right-0 w-80 h-80 bg-cyan-500/10 rounded-full blur-3xl pointer-events-none -z-10" />

      <div className="max-w-4xl mx-auto px-4 sm:px-6">
        
        {/* Section Header */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-cyan-950/60 border border-cyan-500/30 text-cyan-300 text-xs font-bold tracking-widest uppercase mb-2">
            <Layers className="w-3.5 h-3.5 text-cyan-400" />
            <span>{t.servicesBadge}</span>
          </div>
          <h2 className="text-xl sm:text-3xl font-black text-white tracking-wide uppercase">
            {t.servicesHeading}
          </h2>
          <p className="text-xs sm:text-sm text-slate-300 max-w-lg mx-auto mt-2 leading-relaxed">
            {t.servicesSubheading}
          </p>
        </div>

        {/* 8 Services List */}
        <div className="space-y-3">
          {services.map((service, index) => {
            return (
              <motion.div
                key={service.id}
                id={`service-card-${service.id}`}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.35, delay: index * 0.05 }}
                onClick={() => onSelectService(service)}
                className="group glass-card glass-card-hover rounded-2xl p-3.5 sm:p-4 border border-cyan-500/20 hover:border-cyan-400 flex items-center justify-between cursor-pointer transition-all duration-300 relative overflow-hidden"
              >
                {/* Tooth Visual Icon / Thumbnail */}
                <div className="flex items-center gap-3.5 flex-1 min-w-0 px-1">
                  <div className="relative w-12 h-12 sm:w-14 sm:h-14 rounded-xl overflow-hidden bg-slate-900 border border-cyan-500/30 shrink-0 flex items-center justify-center group-hover:border-cyan-400 transition-colors">
                    <img
                      src={service.image}
                      alt={service.name}
                      className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-cyan-950/30 group-hover:bg-transparent transition-colors" />
                    
                    {/* Small tooth badge overlay */}
                    <div className="absolute top-1 right-1 w-2 h-2 rounded-full bg-cyan-400 ring-2 ring-slate-950" />
                  </div>

                  <div className="min-w-0 text-start">
                    <div className="flex items-center gap-2 flex-wrap">
                      <h3 className="text-sm sm:text-base font-bold text-white group-hover:text-cyan-300 transition-colors truncate">
                        {service.name}
                      </h3>
                      {service.badge && (
                        <span className="text-[10px] font-semibold px-2 py-0.5 rounded-full bg-cyan-950/80 border border-cyan-500/30 text-cyan-300 hidden sm:inline-block">
                          {service.badge}
                        </span>
                      )}
                    </div>
                    <p className="text-xs text-slate-300 line-clamp-1 mt-0.5 font-normal">
                      {service.shortDesc}
                    </p>
                  </div>
                </div>

                {/* Arrow Action */}
                <div className="flex items-center gap-2 shrink-0">
                  <div className="w-8 h-8 rounded-full bg-slate-900/80 border border-cyan-500/30 flex items-center justify-center text-cyan-400 group-hover:bg-cyan-500 group-hover:text-slate-950 group-hover:border-cyan-400 transition-all duration-300">
                    {isArabic ? <ChevronLeft className="w-4 h-4" /> : <ChevronRight className="w-4 h-4" />}
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Bottom "WHY CHOOSE US?" Button */}
        <div className="mt-8 pt-2 flex flex-col sm:flex-row items-center justify-center gap-3">
          <button
            id="services-why-choose-btn"
            onClick={onOpenWhyChooseUs}
            className="w-full sm:w-auto px-8 py-3.5 rounded-full bg-gradient-to-r from-slate-900 to-cyan-950 border border-cyan-400 hover:border-cyan-300 text-cyan-300 hover:text-white font-bold text-xs sm:text-sm tracking-widest uppercase flex items-center justify-center gap-2 shadow-[0_0_20px_rgba(6,182,212,0.3)] hover:shadow-[0_0_30px_rgba(6,182,212,0.6)] transition-all cursor-pointer"
          >
            <ShieldCheck className="w-4 h-4 text-cyan-400" />
            <span>{t.whyChooseUsBtn}</span>
          </button>

          <button
            id="services-send-rx-btn"
            onClick={onOpenRx}
            className="w-full sm:w-auto px-6 py-3.5 rounded-full bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-bold text-xs sm:text-sm tracking-wider uppercase transition-all flex items-center justify-center gap-2 shadow-[0_0_20px_rgba(6,182,212,0.4)] cursor-pointer active:scale-95"
          >
            <Zap className="w-4 h-4" />
            <span>{t.navRxOrder}</span>
          </button>
        </div>

      </div>
    </section>
  );
};
