import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  X, 
  Home, 
  Sparkles, 
  Layers, 
  Images, 
  Film, 
  PhoneCall, 
  MessageSquare, 
  QrCode, 
  FileText, 
  ChevronRight,
  ChevronLeft,
  Shield,
  Clock,
  MapPin,
  Globe
} from 'lucide-react';
import { DentalToothLogo } from './DentalToothLogo';
import { useLanguage } from '../context/LanguageContext';
import { UI_TRANSLATIONS, LAB_CONTENT_AR, LAB_CONTENT_EN } from '../data/translations';

interface NavigationDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  onNavigate: (sectionId: string) => void;
  onOpenPrescription: () => void;
  onOpenQRModal: () => void;
  onOpenWhyChooseUs: () => void;
}

export const NavigationDrawer: React.FC<NavigationDrawerProps> = ({
  isOpen,
  onClose,
  onNavigate,
  onOpenPrescription,
  onOpenQRModal,
  onOpenWhyChooseUs
}) => {
  const { language, toggleLanguage, isArabic } = useLanguage();
  const t = UI_TRANSLATIONS[language];
  const lab = isArabic ? LAB_CONTENT_AR : LAB_CONTENT_EN;

  const menuItems = [
    { id: 'hero', label: t.navHome, icon: Home, badge: isArabic ? 'الرئيسية' : 'Main' },
    { id: 'about', label: t.navAbout, icon: Sparkles, badge: isArabic ? 'تقنية' : 'Tech' },
    { id: 'services', label: t.navServices, icon: Layers, badge: isArabic ? '8 تخصصات' : '8 Types' },
    { id: 'gallery', label: t.navGallery, icon: Images, badge: isArabic ? 'حالات' : 'Cases' },
    { id: 'video', label: t.navVideo, icon: Film, badge: 'HD' },
    { id: 'contact', label: t.navContact, icon: PhoneCall, badge: isArabic ? 'مصر' : 'Egypt' }
  ];

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop Blur */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md"
          />

          {/* Drawer Panel (Responsive for RTL/LTR) */}
          <motion.div
            initial={{ x: isArabic ? '-100%' : '100%' }}
            animate={{ x: 0 }}
            exit={{ x: isArabic ? '-100%' : '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 220 }}
            className={`fixed top-0 ${isArabic ? 'left-0 border-r' : 'right-0 border-l'} bottom-0 z-50 w-full max-w-sm bg-[#060b11]/95 border-cyan-500/30 flex flex-col justify-between overflow-y-auto p-5 shadow-[0_0_50px_rgba(6,182,212,0.2)]`}
          >
            {/* Top Header inside Drawer */}
            <div>
              <div className="flex items-center justify-between pb-4 border-b border-cyan-500/20">
                <DentalToothLogo size="sm" />
                <button
                  id="close-drawer-btn"
                  onClick={onClose}
                  className="w-10 h-10 rounded-full bg-slate-900/80 border border-cyan-500/30 text-cyan-400 hover:text-white hover:bg-cyan-500/20 flex items-center justify-center transition-colors cursor-pointer"
                  aria-label="Close navigation menu"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Language Switch Bar inside Drawer */}
              <div className="mt-4 p-2 rounded-xl bg-cyan-950/40 border border-cyan-500/30 flex items-center justify-between">
                <div className="flex items-center gap-2 text-xs font-semibold text-cyan-300">
                  <Globe className="w-4 h-4 text-cyan-400" />
                  <span>{isArabic ? 'اللغة الحالية: العربية' : 'Current Language: English'}</span>
                </div>
                <button
                  onClick={toggleLanguage}
                  className="px-3 py-1 rounded-lg bg-cyan-500 text-slate-950 text-xs font-bold hover:bg-cyan-400 transition-all cursor-pointer"
                >
                  {t.switchLangText}
                </button>
              </div>

              {/* Status Badge */}
              <div className="mt-3 px-3 py-2 rounded-lg bg-cyan-950/30 border border-cyan-500/20 flex items-center justify-between text-xs">
                <div className="flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
                  <span className="text-cyan-200 font-medium">{isArabic ? 'استقبال الحالات الرقمية متاح' : 'Digital CAD/CAM Reception'}</span>
                </div>
                <span className="text-slate-400 text-[11px] font-mono">{isArabic ? 'متاح الآن' : 'Online'}</span>
              </div>

              {/* Navigation Links */}
              <div className="mt-4 space-y-1.5">
                <p className="text-[11px] font-semibold text-slate-400 tracking-wider uppercase px-2 mb-2 text-start">
                  {t.navMenuTitle}
                </p>
                {menuItems.map((item) => {
                  const Icon = item.icon;
                  return (
                    <button
                      key={item.id}
                      id={`nav-link-${item.id}`}
                      onClick={() => {
                        onNavigate(item.id);
                        onClose();
                      }}
                      className="w-full flex items-center justify-between p-3 rounded-xl hover:bg-cyan-950/40 border border-transparent hover:border-cyan-500/30 text-slate-200 hover:text-cyan-300 transition-all text-start group cursor-pointer"
                    >
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-lg bg-cyan-950/60 border border-cyan-500/30 flex items-center justify-center text-cyan-400 group-hover:scale-110 group-hover:border-cyan-400 transition-transform shrink-0">
                          <Icon className="w-4 h-4" />
                        </div>
                        <span className="text-sm font-semibold">{item.label}</span>
                      </div>
                      <div className="flex items-center gap-2 shrink-0">
                        {item.badge && (
                          <span className="text-[10px] px-2 py-0.5 rounded-full bg-cyan-900/40 text-cyan-300 border border-cyan-700/30 font-medium">
                            {item.badge}
                          </span>
                        )}
                        {isArabic ? (
                          <ChevronLeft className="w-4 h-4 text-slate-500 group-hover:text-cyan-400 transition-all" />
                        ) : (
                          <ChevronRight className="w-4 h-4 text-slate-500 group-hover:text-cyan-400 group-hover:translate-x-0.5 transition-all" />
                        )}
                      </div>
                    </button>
                  );
                })}
              </div>

              {/* Doctor Quick Actions */}
              <div className="mt-4 pt-4 border-t border-cyan-500/20 space-y-2">
                <p className="text-[11px] font-semibold text-slate-400 tracking-wider uppercase px-2 mb-1 text-start">
                  {t.doctorToolsTitle}
                </p>

                <button
                  id="drawer-open-rx-btn"
                  onClick={() => {
                    onClose();
                    onOpenPrescription();
                  }}
                  className="w-full flex items-center justify-between p-3 rounded-xl bg-gradient-to-r from-cyan-950/80 to-blue-950/80 border border-cyan-500/40 text-cyan-200 hover:border-cyan-400 transition-all cursor-pointer"
                >
                  <div className="flex items-center gap-2.5">
                    <FileText className="w-4 h-4 text-cyan-400 shrink-0" />
                    <span className="text-xs font-semibold">{t.submitRxBtn}</span>
                  </div>
                  <span className="text-[10px] bg-cyan-500/20 px-2 py-0.5 rounded text-cyan-300 border border-cyan-400/30 font-mono font-bold">
                    Rx
                  </span>
                </button>

                <button
                  id="drawer-why-choose-btn"
                  onClick={() => {
                    onClose();
                    onOpenWhyChooseUs();
                  }}
                  className="w-full flex items-center justify-between p-2.5 rounded-xl bg-slate-900/60 border border-slate-800 hover:border-cyan-500/30 text-slate-300 hover:text-white transition-all text-xs cursor-pointer"
                >
                  <div className="flex items-center gap-2.5">
                    <Shield className="w-4 h-4 text-cyan-400 shrink-0" />
                    <span>{t.whyChooseTitle}</span>
                  </div>
                  {isArabic ? <ChevronLeft className="w-3.5 h-3.5 text-slate-500" /> : <ChevronRight className="w-3.5 h-3.5 text-slate-500" />}
                </button>

                <button
                  id="drawer-qr-btn"
                  onClick={() => {
                    onClose();
                    onOpenQRModal();
                  }}
                  className="w-full flex items-center justify-between p-2.5 rounded-xl bg-slate-900/60 border border-slate-800 hover:border-cyan-500/30 text-slate-300 hover:text-white transition-all text-xs cursor-pointer"
                >
                  <div className="flex items-center gap-2.5">
                    <QrCode className="w-4 h-4 text-cyan-400 shrink-0" />
                    <span>{t.posterQR}</span>
                  </div>
                  {isArabic ? <ChevronLeft className="w-3.5 h-3.5 text-slate-500" /> : <ChevronRight className="w-3.5 h-3.5 text-slate-500" />}
                </button>
              </div>
            </div>

            {/* Bottom Actions & WhatsApp */}
            <div className="mt-6 pt-4 border-t border-cyan-500/20 space-y-3">
              {/* Direct WhatsApp Call to Action */}
              <a
                id="drawer-whatsapp-btn"
                href={`https://wa.me/${lab.phone1Raw}?text=${encodeURIComponent(isArabic ? 'مرحباً معمل حرفوش لتركيبات الأسنان، أود الاستفسار عن تفاصيل الأسعار وإرسال حالة.' : 'Hello Harfoush Dental Lab, I would like to inquire about dental restorations and send a case.')}`}
                target="_blank"
                rel="noreferrer"
                className="w-full py-3 px-4 rounded-xl bg-gradient-to-r from-emerald-600 to-emerald-500 hover:from-emerald-500 hover:to-emerald-400 text-white font-bold text-xs tracking-wider flex items-center justify-center gap-2 shadow-[0_0_20px_rgba(16,185,129,0.35)] transition-all uppercase"
              >
                <MessageSquare className="w-4 h-4 fill-white" />
                <span>{t.whatsappBtn}</span>
              </a>

              <div className="flex items-center justify-between text-[11px] text-slate-400 px-1">
                <div className="flex items-center gap-1.5">
                  <MapPin className="w-3.5 h-3.5 text-cyan-400" />
                  <span>{isArabic ? 'الإسكندرية - سموحة' : 'Alexandria - Smouha'}</span>
                </div>
                <div className="flex items-center gap-1.5 font-mono">
                  <Clock className="w-3.5 h-3.5 text-cyan-400" />
                  <span>{isArabic ? '9 ص - 9 م' : '9AM - 9PM'}</span>
                </div>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};
