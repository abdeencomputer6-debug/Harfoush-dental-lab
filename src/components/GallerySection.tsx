import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Images, Maximize2, X } from 'lucide-react';
import { GALLERY_CASES_AR, GALLERY_CASES_EN } from '../data/labData';
import { GalleryItem } from '../types';
import { useLanguage } from '../context/LanguageContext';
import { UI_TRANSLATIONS } from '../data/translations';

export const GallerySection: React.FC = () => {
  const { language, isArabic } = useLanguage();
  const t = UI_TRANSLATIONS[language];
  const allCases = isArabic ? GALLERY_CASES_AR : GALLERY_CASES_EN;

  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [activeItem, setActiveItem] = useState<GalleryItem | null>(null);
  const [visibleCount, setVisibleCount] = useState<number>(4);

  const categories = [
    { id: 'all', label: t.filterAll },
    { id: 'zirconia', label: t.filterZirconia },
    { id: 'veneers', label: t.filterVeneers },
    { id: 'implants', label: t.filterImplants },
    { id: 'emax', label: t.filterEmax }
  ];

  const filteredCases = selectedCategory === 'all'
    ? allCases
    : allCases.filter((c) => c.category === selectedCategory);

  const displayedCases = filteredCases.slice(0, visibleCount);

  const handleViewMore = () => {
    if (visibleCount >= filteredCases.length) {
      setVisibleCount(4);
    } else {
      setVisibleCount((prev) => Math.min(prev + 4, filteredCases.length));
    }
  };

  return (
    <section id="gallery" className="py-12 sm:py-16 border-t border-cyan-500/20 relative">
      <div className="max-w-4xl mx-auto px-4 sm:px-6">
        
        {/* Section Header */}
        <div className="text-center mb-6">
          <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-cyan-950/60 border border-cyan-500/30 text-cyan-300 text-xs font-bold tracking-widest uppercase mb-2">
            <Images className="w-3.5 h-3.5 text-cyan-400" />
            <span>{t.galleryBadge}</span>
          </div>
          <h2 className="text-xl sm:text-3xl font-black text-white tracking-wide uppercase">
            {t.galleryHeading}
          </h2>
          <p className="text-xs sm:text-sm text-slate-300 max-w-md mx-auto mt-1 leading-relaxed">
            {t.gallerySubheading}
          </p>
        </div>

        {/* Filter Pills */}
        <div className="flex items-center justify-center gap-1.5 sm:gap-2 flex-wrap mb-6">
          {categories.map((cat) => {
            const isActive = selectedCategory === cat.id;
            return (
              <button
                key={cat.id}
                onClick={() => {
                  setSelectedCategory(cat.id);
                  setVisibleCount(4);
                }}
                className={`px-3 sm:px-4 py-1.5 rounded-full text-xs font-semibold tracking-wider transition-all cursor-pointer ${
                  isActive
                    ? 'bg-cyan-500 text-slate-950 shadow-[0_0_15px_rgba(6,182,212,0.6)] font-bold'
                    : 'bg-slate-900/80 border border-cyan-500/20 text-slate-300 hover:text-white hover:border-cyan-500/40'
                }`}
              >
                {cat.label}
              </button>
            );
          })}
        </div>

        {/* 2-Column Image Grid */}
        <div className="grid grid-cols-2 gap-3 sm:gap-4">
          {displayedCases.map((item, index) => (
            <motion.div
              key={item.id}
              id={`gallery-card-${item.id}`}
              initial={{ opacity: 0, scale: 0.96 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.3, delay: index * 0.05 }}
              onClick={() => setActiveItem(item)}
              className="group relative rounded-2xl overflow-hidden bg-slate-950 border border-cyan-500/30 hover:border-cyan-400 cursor-pointer shadow-lg transition-all duration-300"
            >
              {/* Image Container with 4:3 Aspect Ratio */}
              <div className="aspect-[4/3] w-full overflow-hidden relative">
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-full h-full object-cover transform group-hover:scale-108 transition-transform duration-500"
                />
                
                {/* Dark Vignette Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-[#060b11] via-[#060b11]/30 to-transparent opacity-80 group-hover:opacity-60 transition-opacity" />

                {/* Floating Category Badge */}
                <div className={`absolute top-2 ${isArabic ? 'right-2' : 'left-2'} px-2 py-0.5 rounded-md bg-black/75 backdrop-blur-md border border-cyan-500/30 text-[10px] font-semibold text-cyan-300`}>
                  {item.categoryLabel}
                </div>

                {/* Magnify Icon Overlay */}
                <div className={`absolute top-2 ${isArabic ? 'left-2' : 'right-2'} w-7 h-7 rounded-full bg-cyan-950/80 border border-cyan-500/40 flex items-center justify-center text-cyan-400 opacity-0 group-hover:opacity-100 transition-opacity shadow-md`}>
                  <Maximize2 className="w-3.5 h-3.5" />
                </div>

                {/* Bottom Title & Specs Info */}
                <div className="absolute bottom-0 inset-x-0 p-2.5 sm:p-3 text-start">
                  <h4 className="text-xs sm:text-sm font-bold text-white group-hover:text-cyan-300 transition-colors line-clamp-1">
                    {item.title}
                  </h4>
                  <div className="flex items-center gap-2 text-[10px] text-slate-300 font-mono mt-0.5">
                    <span>{item.shade}</span>
                    <span>•</span>
                    <span>{item.units}</span>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* VIEW MORE Button */}
        {filteredCases.length > 4 && (
          <div className="mt-8 text-center">
            <button
              id="gallery-view-more-btn"
              onClick={handleViewMore}
              className="px-8 py-3 rounded-full bg-gradient-to-r from-slate-900 to-cyan-950 border border-cyan-400 hover:border-cyan-300 text-cyan-300 hover:text-white font-bold text-xs sm:text-sm tracking-widest uppercase transition-all shadow-[0_0_20px_rgba(6,182,212,0.3)] hover:shadow-[0_0_25px_rgba(6,182,212,0.5)] cursor-pointer"
            >
              {visibleCount >= filteredCases.length
                ? (isArabic ? 'عرض حالات أقل' : 'SHOW LESS')
                : (isArabic ? 'عرض المزيد من الحالات' : 'VIEW MORE')}
            </button>
          </div>
        )}

      </div>

      {/* Fullscreen Case Details Lightbox Modal */}
      <AnimatePresence>
        {activeItem && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setActiveItem(null)}
              className="fixed inset-0 bg-black/85 backdrop-blur-md"
            />

            {/* Modal Body */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="relative w-full max-w-lg bg-[#060b11] border border-cyan-500/40 rounded-2xl overflow-hidden z-10 shadow-[0_0_50px_rgba(6,182,212,0.3)]"
            >
              {/* Close Button */}
              <button
                onClick={() => setActiveItem(null)}
                className={`absolute top-3 ${isArabic ? 'left-3' : 'right-3'} z-20 w-9 h-9 rounded-full bg-black/70 border border-cyan-500/40 text-cyan-400 hover:text-white flex items-center justify-center transition-colors cursor-pointer`}
              >
                <X className="w-4 h-4" />
              </button>

              {/* Large Image */}
              <div className="relative h-64 sm:h-72 w-full bg-slate-950">
                <img
                  src={activeItem.image}
                  alt={activeItem.title}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#060b11] via-transparent to-transparent" />
                <div className={`absolute bottom-3 ${isArabic ? 'right-4' : 'left-4'} px-2.5 py-1 rounded-lg bg-cyan-950/80 border border-cyan-500/40 text-xs font-semibold text-cyan-300`}>
                  {activeItem.categoryLabel}
                </div>
              </div>

              {/* Content Information */}
              <div className="p-5 space-y-4 text-start">
                <div>
                  <h3 className="text-lg font-bold text-white">
                    {activeItem.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-200 mt-1 leading-relaxed">
                    {activeItem.description}
                  </p>
                </div>

                {/* Specs Table */}
                <div className="grid grid-cols-2 gap-2 text-xs bg-slate-950/80 p-3 rounded-xl border border-cyan-500/20">
                  <div>
                    <span className="text-slate-400 block text-[10px]">{t.caseMaterial}:</span>
                    <span className="font-semibold text-cyan-300">{activeItem.material}</span>
                  </div>
                  <div>
                    <span className="text-slate-400 block text-[10px]">{t.caseShade}:</span>
                    <span className="font-semibold text-cyan-300">{activeItem.shade}</span>
                  </div>
                  <div className="col-span-2 pt-1 border-t border-cyan-500/10">
                    <span className="text-slate-400 block text-[10px]">{t.clinicalNotes}:</span>
                    <span className="text-slate-200 text-xs leading-relaxed">{activeItem.clinicalNotes}</span>
                  </div>
                </div>

                {/* Close Button */}
                <button
                  onClick={() => setActiveItem(null)}
                  className="w-full py-2.5 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-bold text-xs uppercase tracking-wider transition-all cursor-pointer active:scale-95"
                >
                  {t.closeBtn}
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
};
