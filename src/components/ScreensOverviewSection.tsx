import React from 'react';
import { motion } from 'motion/react';
import { ArrowRight, ArrowLeft, Eye } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { UI_TRANSLATIONS } from '../data/translations';
import zirconiaRestorationImg from '../assets/images/zirconia_restoration_full_1787419083062.jpg';

interface ScreensOverviewSectionProps {
  onNavigate: (sectionId: string) => void;
}

export const ScreensOverviewSection: React.FC<ScreensOverviewSectionProps> = ({ onNavigate }) => {
  const { language, isArabic } = useLanguage();
  const t = UI_TRANSLATIONS[language];

  const screensAR = [
    {
      id: 'about',
      title: 'من نحن',
      desc: 'دقة رقمية، خراطة خماسية المحاور، وخامات ألمانية معتمدة.',
      image: 'https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?auto=format&fit=crop&w=400&q=80',
      badge: 'شاشة 1'
    },
    {
      id: 'services',
      title: 'خدماتنا',
      desc: '8 تخصصات معملية: زركونيا، إيماكس، فينير، تركيبات زراعة وأكثر.',
      image: zirconiaRestorationImg,
      badge: 'شاشة 2'
    },
    {
      id: 'gallery',
      title: 'معرض الأعمال',
      desc: 'حالات سريرية متميزة، إتقان ملمس الأسنان وتدرجات الألوان الطبيعية.',
      image: 'https://images.unsplash.com/photo-1571772996211-2f02c9727629?auto=format&fit=crop&w=400&q=80',
      badge: 'شاشة 3'
    },
    {
      id: 'video',
      title: 'فيديو المعمل',
      desc: 'شاهد مراحل الخراطة الدقيقة ووضع طبقات الخزف واختبارات الجودة.',
      image: 'https://images.unsplash.com/photo-1629909613654-28e377c37b09?auto=format&fit=crop&w=400&q=80',
      badge: 'شاشة 4'
    },
    {
      id: 'contact',
      title: 'تواصل معنا',
      desc: 'اتصال مباشر، طلب عبر واتساب، وخريطة الموقع بالعاشر من رمضان.',
      image: 'https://images.unsplash.com/photo-1609840114035-3c981b782dfe?auto=format&fit=crop&w=400&q=80',
      badge: 'شاشة 5'
    }
  ];

  const screensEN = [
    {
      id: 'about',
      title: 'ABOUT US',
      desc: 'Digital precision, 5-axis milling & high-tech certified materials.',
      image: 'https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?auto=format&fit=crop&w=400&q=80',
      badge: 'Screen 1'
    },
    {
      id: 'services',
      title: 'OUR SERVICES',
      desc: '8 core restoration types: Zirconia, E-Max, Veneers, Implants & more.',
      image: zirconiaRestorationImg,
      badge: 'Screen 2'
    },
    {
      id: 'gallery',
      title: 'GALLERY',
      desc: 'High-esthetic clinical cases, micro-texture & shade mastery.',
      image: 'https://images.unsplash.com/photo-1571772996211-2f02c9727629?auto=format&fit=crop&w=400&q=80',
      badge: 'Screen 3'
    },
    {
      id: 'video',
      title: 'VIDEO SHOWREEL',
      desc: 'Watch precision milling, ceramic layering & final QA inspection.',
      image: 'https://images.unsplash.com/photo-1629909613654-28e377c37b09?auto=format&fit=crop&w=400&q=80',
      badge: 'Screen 4'
    },
    {
      id: 'contact',
      title: 'CONTACT US',
      desc: 'Direct phone, WhatsApp order dispatch & 10th of Ramadan City map.',
      image: 'https://images.unsplash.com/photo-1609840114035-3c981b782dfe?auto=format&fit=crop&w=400&q=80',
      badge: 'Screen 5'
    }
  ];

  const screens = isArabic ? screensAR : screensEN;

  return (
    <section className="py-10 border-t border-cyan-500/20 bg-slate-950/40 relative">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        
        {/* Title */}
        <div className="flex items-center justify-between mb-6 flex-wrap gap-2 text-start">
          <div>
            <span className="text-[10px] font-mono text-cyan-400 font-bold uppercase tracking-widest block">
              {isArabic ? 'هيكلية التطبيق الرقمي' : 'MOBILE APP ARCHITECTURE'}
            </span>
            <h3 className="text-base sm:text-lg font-bold text-white uppercase">
              {t.screensOverviewTitle}
            </h3>
          </div>
          <span className="text-xs text-slate-400 font-medium">
            {isArabic ? '5 شاشات تفاعلية متكاملة' : '5 Dedicated Clinical Modules'}
          </span>
        </div>

        {/* 5 Mockup Cards Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3 sm:gap-4">
          {screens.map((sc, i) => (
            <motion.div
              key={sc.id}
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.3, delay: i * 0.05 }}
              onClick={() => onNavigate(sc.id)}
              className="group glass-card rounded-2xl p-2.5 border border-cyan-500/20 hover:border-cyan-400 cursor-pointer transition-all duration-300 flex flex-col justify-between"
            >
              {/* Mini Phone Screen Wrapper */}
              <div className="relative aspect-[9/14] w-full rounded-xl overflow-hidden bg-slate-950 border border-cyan-500/30 group-hover:border-cyan-400 transition-colors mb-2">
                <img
                  src={sc.image}
                  alt={sc.title}
                  className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-500 opacity-80"
                />
                
                {/* Dark Vignette Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-[#060b11] via-[#060b11]/40 to-transparent" />

                {/* Top Mini Header inside Screen */}
                <div className="absolute top-2 inset-x-2 flex items-center justify-between">
                  <div className="w-4 h-4 rounded-full bg-cyan-500/30 flex items-center justify-center">
                    <span className="w-1.5 h-1.5 rounded-full bg-cyan-400" />
                  </div>
                  <span className="text-[9px] font-mono font-bold text-cyan-300 bg-black/70 px-1.5 py-0.5 rounded border border-cyan-500/30">
                    {sc.badge}
                  </span>
                </div>

                {/* Center / Bottom Info */}
                <div className="absolute bottom-2 inset-x-2 text-start">
                  <span className="text-[9px] font-mono text-cyan-400 font-semibold uppercase tracking-wider block">
                    HARFOUSH
                  </span>
                  <h4 className="text-xs font-bold text-white group-hover:text-cyan-300 transition-colors">
                    {sc.title}
                  </h4>
                </div>

                {/* Hover Jump Pill */}
                <div className="absolute inset-0 flex items-center justify-center bg-cyan-950/80 opacity-0 group-hover:opacity-100 transition-opacity">
                  <div className="px-2.5 py-1 rounded-full bg-cyan-500 text-slate-950 font-bold text-[10px] flex items-center gap-1 shadow-lg">
                    <Eye className="w-3 h-3" />
                    <span>{isArabic ? 'عرض القسم' : 'View Section'}</span>
                  </div>
                </div>
              </div>

              {/* Bottom Label */}
              <div className="text-start px-1">
                <div className="flex items-center justify-between text-xs font-bold text-slate-200 group-hover:text-cyan-300">
                  <span>{sc.title}</span>
                  {isArabic ? (
                    <ArrowLeft className="w-3.5 h-3.5 text-cyan-400 group-hover:-translate-x-0.5 transition-transform" />
                  ) : (
                    <ArrowRight className="w-3.5 h-3.5 text-cyan-400 group-hover:translate-x-0.5 transition-transform" />
                  )}
                </div>
                <p className="text-[10px] text-slate-300 line-clamp-2 mt-0.5 leading-snug">
                  {sc.desc}
                </p>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
};
