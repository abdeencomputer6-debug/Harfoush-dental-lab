import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, ShieldCheck, Award, Zap, HeartHandshake, FileCheck } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { UI_TRANSLATIONS, LAB_CONTENT_AR, LAB_CONTENT_EN } from '../data/translations';

interface WhyChooseUsModalProps {
  isOpen: boolean;
  onClose: () => void;
  onOpenRx: () => void;
}

export const WhyChooseUsModal: React.FC<WhyChooseUsModalProps> = ({
  isOpen,
  onClose,
  onOpenRx
}) => {
  const { language, isArabic } = useLanguage();
  const t = UI_TRANSLATIONS[language];
  const lab = isArabic ? LAB_CONTENT_AR : LAB_CONTENT_EN;

  if (!isOpen) return null;

  const reasonsAR = [
    {
      title: 'دقة خراطة رقمية خماسية المحاور CAD/CAM',
      desc: 'انطباق حفافي دقيق بنسبة تفاوت أقل من 15 ميكرون مما يقلل وقت التعديل على كرسي العيادة إلى الصفر ويمنع التسرب الدقيق.',
      icon: Zap
    },
    {
      title: '100% خامات طبية أصلية ومعتمدة',
      desc: 'نستخدم حصرياً أقراص الزركونيا وإيماكس المستوردة الأصلية من كبرى الشركات العالمية Ivoclar Vivadent و Aidite و Noritake مع تيتانيوم طبي معتمد.',
      icon: Award
    },
    {
      title: 'إتقان جمالي وتدرج لوني يحاكي الطبيعة',
      desc: 'تتم دراسة كل تركيبة أمامية تحت إضاءة نهارية معيارية 5500K مع تدرج لوني وانعكاس ضوئي يندمج بشكل غير ملحوظ مع الأسنان الطبيعية.',
      icon: ShieldCheck
    },
    {
      title: 'تنسيق ومتابعة مباشرة عبر واتساب مع الخزاف',
      desc: 'تواصل مباشر مع فني الخزف المسؤول عن حالتك أثناء اختيار درجات اللون، البروفات (Try-ins)، وتصميم الابتسامات الكاملة.',
      icon: HeartHandshake
    },
    {
      title: 'فحص مجهري ومطابقة جودة دقيقة قبل التسليم',
      desc: 'تخضع كل تركيبة لفحص حواف دقيق تحت الميكروسكوب ومطابقة إطباقية على كاست الماستر لضمان انطباق مثالي بدون أي تعديل عيادي.',
      icon: FileCheck
    }
  ];

  const reasonsEN = [
    {
      title: 'Digital 5-Axis CAD/CAM Accuracy',
      desc: 'Sub-15 micron marginal fit reduces chairside adjustment time to virtually zero and eliminates microleakage risks.',
      icon: Zap
    },
    {
      title: '100% Certified Raw Materials',
      desc: 'Only genuine imported biocompatible materials from Ivoclar Vivadent, Aidite 3D Pro, Noritake EX-3, and Medical Grade Titanium.',
      icon: Award
    },
    {
      title: 'Biomimetic Esthetics & Shade Mastery',
      desc: 'Every anterior restoration is analyzed with advanced colorimetry under 5500K daylight lighting for undetectable natural integration.',
      icon: ShieldCheck
    },
    {
      title: 'Direct WhatsApp Doctor-Ceramist Sync',
      desc: 'Connect directly with our master ceramists during shade matching, try-ins, and complex full-arch smile designs.',
      icon: HeartHandshake
    },
    {
      title: 'Microscopic Quality Inspection & Fit Testing',
      desc: 'Every unit undergoes rigorous stereomicroscopic marginal evaluation and articulated occlusion checking prior to dispatch.',
      icon: FileCheck
    }
  ];

  const reasons = isArabic ? reasonsAR : reasonsEN;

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
          className="relative w-full max-w-xl max-h-[90vh] bg-[#060b11] border border-cyan-500/40 rounded-3xl overflow-hidden z-10 shadow-[0_0_60px_rgba(6,182,212,0.35)] flex flex-col"
        >
          {/* Header */}
          <div className="p-5 sm:p-6 border-b border-cyan-500/20 flex items-center justify-between bg-slate-950">
            <div className="text-start">
              <span className="text-[10px] font-bold tracking-widest text-cyan-400 uppercase font-mono">
                {isArabic ? 'مميزات ومعايير معمل حرفوش' : 'HARFOUSH ADVANTAGE'}
              </span>
              <h2 className="text-xl sm:text-2xl font-black text-white">
                {t.whyChooseTitle}
              </h2>
            </div>
            <button
              onClick={onClose}
              className="w-9 h-9 rounded-full bg-slate-900 border border-cyan-500/30 text-cyan-400 hover:text-white flex items-center justify-center transition-colors cursor-pointer shrink-0"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {/* Body Content */}
          <div className="p-5 sm:p-6 overflow-y-auto space-y-4 flex-1 text-start">
            <p className="text-xs sm:text-sm text-slate-200 leading-relaxed">
              {isArabic
                ? 'في معمل حرفوش لطب الأسنان، نعتبر أنفسنا شريكاً استراتيجياً لعيادتك ومركزك الطبي. مهمتنا هي تعزيز رضا المرضى، توفير وقت جلسات العلاج، والارتقاء بجودة التركيبات السنية لأعلى المستويات.'
                : 'At Harfoush Dental Lab, we view ourselves as an extension of your clinical practice. Our mission is to enhance patient satisfaction, streamline clinic workflow, and elevate the standard of dental restorations.'}
            </p>

            <div className="space-y-3">
              {reasons.map((r, idx) => {
                const Icon = r.icon;
                return (
                  <div
                    key={idx}
                    className="p-3.5 rounded-2xl bg-slate-950/80 border border-cyan-500/20 flex items-start gap-3.5"
                  >
                    <div className="w-9 h-9 rounded-xl bg-cyan-950/80 border border-cyan-500/40 flex items-center justify-center text-cyan-400 shrink-0">
                      <Icon className="w-4 h-4" />
                    </div>
                    <div>
                      <h4 className="text-sm font-bold text-white tracking-wide">
                        {r.title}
                      </h4>
                      <p className="text-xs text-slate-300 mt-0.5 leading-relaxed">
                        {r.desc}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Quality Statement */}
            <div className="p-4 rounded-2xl bg-gradient-to-r from-cyan-950/60 to-blue-950/60 border border-cyan-500/30 text-center">
              <p className="text-base sm:text-lg font-arabic-calligraphy italic text-cyan-200">
                "{lab.quote}"
              </p>
              <span className="text-[11px] text-cyan-400 font-bold uppercase tracking-widest mt-1 block">
                {lab.slogan}
              </span>
            </div>
          </div>

          {/* Action Footer */}
          <div className="p-4 sm:p-5 bg-slate-950 border-t border-cyan-500/20 flex flex-col sm:flex-row items-center gap-3">
            <button
              onClick={() => {
                onClose();
                onOpenRx();
              }}
              className="w-full sm:flex-1 py-3 px-4 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-bold text-xs sm:text-sm tracking-wider uppercase transition-all shadow-[0_0_20px_rgba(6,182,212,0.4)] cursor-pointer active:scale-95"
            >
              {isArabic ? 'بدء إرسال الحالات / روشتة رقمية' : 'Start Sending Cases / Digital Rx'}
            </button>
            <button
              onClick={onClose}
              className="w-full sm:w-auto py-3 px-5 rounded-xl bg-slate-900 border border-cyan-500/30 text-slate-300 hover:text-white text-xs font-semibold uppercase cursor-pointer"
            >
              {t.closeBtn}
            </button>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
