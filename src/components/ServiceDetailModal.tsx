import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, CheckCircle2, Sparkles, Layers, FileText, MessageSquare } from 'lucide-react';
import { DentalService } from '../types';
import { useLanguage } from '../context/LanguageContext';
import { UI_TRANSLATIONS, LAB_CONTENT_AR, LAB_CONTENT_EN } from '../data/translations';

interface ServiceDetailModalProps {
  service: DentalService | null;
  onClose: () => void;
  onOpenRx: (serviceName?: string) => void;
}

export const ServiceDetailModal: React.FC<ServiceDetailModalProps> = ({
  service,
  onClose,
  onOpenRx
}) => {
  const { language, isArabic } = useLanguage();
  const t = UI_TRANSLATIONS[language];
  const lab = isArabic ? LAB_CONTENT_AR : LAB_CONTENT_EN;

  if (!service) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
        {/* Backdrop */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 bg-black/85 backdrop-blur-md"
        />

        {/* Modal Window */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          transition={{ duration: 0.25 }}
          className="relative w-full max-w-xl max-h-[90vh] bg-[#060b11] border border-cyan-500/40 rounded-3xl overflow-hidden z-10 shadow-[0_0_60px_rgba(6,182,212,0.35)] flex flex-col"
        >
          {/* Header Image with Gradient & Close */}
          <div className="relative h-44 sm:h-52 w-full shrink-0 bg-slate-950">
            <img
              src={service.image}
              alt={service.name}
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#060b11] via-[#060b11]/50 to-transparent" />
            
            <button
              onClick={onClose}
              className={`absolute top-3 ${isArabic ? 'left-3' : 'right-3'} w-9 h-9 rounded-full bg-black/70 border border-cyan-500/40 text-cyan-400 hover:text-white flex items-center justify-center transition-colors z-10 cursor-pointer`}
              aria-label="Close"
            >
              <X className="w-4 h-4" />
            </button>

            <div className={`absolute bottom-3 ${isArabic ? 'right-5 left-5 text-right' : 'left-5 right-5 text-left'}`}>
              <span className="px-2.5 py-0.5 rounded-md bg-cyan-500 text-slate-950 font-bold text-[11px] tracking-wider uppercase inline-block mb-1.5 shadow-md">
                {service.badge || (isArabic ? 'خدمة معملية' : 'Laboratory Service')}
              </span>
              <h2 className="text-xl sm:text-2xl font-black text-white">
                {service.name}
              </h2>
            </div>
          </div>

          {/* Scrollable Body */}
          <div className="p-5 sm:p-6 overflow-y-auto space-y-5 flex-1 text-start">
            {/* Description */}
            <div>
              <h4 className="text-xs font-bold text-cyan-400 uppercase tracking-widest mb-1.5">
                {isArabic ? 'نبذة عن التركيبة' : 'Restoration Overview'}
              </h4>
              <p className="text-xs sm:text-sm text-slate-200 leading-relaxed">
                {service.fullDesc}
              </p>
            </div>

            {/* Clinical Indications */}
            <div>
              <h4 className="text-xs font-bold text-cyan-400 uppercase tracking-widest mb-2">
                {isArabic ? 'دواعي وحالات الاستخدام السريرية' : 'Recommended Clinical Indications'}
              </h4>
              <ul className="space-y-2">
                {service.indications.map((ind, i) => (
                  <li key={i} className="flex items-start gap-2 text-xs sm:text-sm text-slate-300">
                    <CheckCircle2 className="w-4 h-4 text-cyan-400 shrink-0 mt-0.5" />
                    <span>{ind}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Technical Specifications Matrix */}
            <div className="p-4 rounded-2xl bg-slate-950/90 border border-cyan-500/25 space-y-2.5 text-xs">
              <div className="flex items-start justify-between gap-2 pb-2 border-b border-cyan-500/15">
                <span className="text-slate-400 flex items-center gap-1.5">
                  <Layers className="w-3.5 h-3.5 text-cyan-400" />
                  {isArabic ? 'الخامات المستخدمة:' : 'Material Composition:'}
                </span>
                <span className="text-cyan-200 font-semibold text-end max-w-[60%]">
                  {service.materials}
                </span>
              </div>

              <div className="flex items-start justify-between gap-2 pt-0.5">
                <span className="text-slate-400 flex items-center gap-1.5">
                  <Sparkles className="w-3.5 h-3.5 text-cyan-400" />
                  {isArabic ? 'نظام درجات الألوان:' : 'Shade Spectrum:'}
                </span>
                <span className="text-slate-300 text-end max-w-[60%]">
                  {service.shadeSystem}
                </span>
              </div>
            </div>
          </div>

          {/* Action Footer */}
          <div className="p-4 sm:p-5 bg-slate-950 border-t border-cyan-500/25 flex flex-col sm:flex-row items-center gap-3">
            <button
              onClick={() => {
                onClose();
                onOpenRx(service.name);
              }}
              className="w-full sm:flex-1 py-3 px-4 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-bold text-xs sm:text-sm tracking-wider uppercase transition-all shadow-[0_0_20px_rgba(6,182,212,0.4)] flex items-center justify-center gap-2 cursor-pointer active:scale-95"
            >
              <FileText className="w-4 h-4" />
              <span>{isArabic ? `طلب تركيبة: ${service.name}` : `Submit Case For ${service.name}`}</span>
            </button>

            <a
              href={`https://wa.me/${lab.phone1Raw}?text=${encodeURIComponent(isArabic ? `مرحباً معمل حرفوش للأسنان، أود الاستفسار بخصوص ${service.name}.` : `Hello Harfoush Dental Lab, I would like to inquire specifically about ${service.name}.`)}`}
              target="_blank"
              rel="noreferrer"
              className="w-full sm:w-auto py-3 px-4 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs uppercase flex items-center justify-center gap-2"
            >
              <MessageSquare className="w-4 h-4 fill-white" />
              <span>{isArabic ? 'استفسار واتساب' : 'WhatsApp Inquiry'}</span>
            </a>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
