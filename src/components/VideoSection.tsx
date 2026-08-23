import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Film, Play, X, Volume2, VolumeX, Sparkles, CheckCircle2 } from 'lucide-react';
import { SHOWREEL_VIDEOS_AR, SHOWREEL_VIDEOS_EN } from '../data/labData';
import { VideoItem } from '../types';
import { useLanguage } from '../context/LanguageContext';
import { UI_TRANSLATIONS } from '../data/translations';

export const VideoSection: React.FC = () => {
  const { language, isArabic } = useLanguage();
  const t = UI_TRANSLATIONS[language];
  const allVideos = isArabic ? SHOWREEL_VIDEOS_AR : SHOWREEL_VIDEOS_EN;

  const [selectedVideo, setSelectedVideo] = useState<VideoItem | null>(null);
  const [isMuted, setIsMuted] = useState(true);

  const mainVideo = allVideos[0];
  const gridVideos = allVideos.slice(1);

  return (
    <section id="video" className="py-12 sm:py-16 border-t border-cyan-500/20 relative">
      {/* Background glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 w-80 h-80 bg-cyan-600/10 rounded-full blur-3xl pointer-events-none -z-10" />

      <div className="max-w-4xl mx-auto px-4 sm:px-6">
        
        {/* Section Header */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-cyan-950/60 border border-cyan-500/30 text-cyan-300 text-xs font-bold tracking-widest uppercase mb-2">
            <Film className="w-3.5 h-3.5 text-cyan-400" />
            <span>{t.videoBadge}</span>
          </div>
          <h2 className="text-xl sm:text-3xl font-black text-white tracking-wide uppercase">
            {t.videoHeading}
          </h2>
          <p className="text-xs sm:text-sm text-slate-300 max-w-md mx-auto mt-1 leading-relaxed">
            {t.videoSubheading}
          </p>
        </div>

        {/* Large Main Feature Video Card */}
        <motion.div
          id="main-showreel-card"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          onClick={() => setSelectedVideo(mainVideo)}
          className="group relative rounded-2xl sm:rounded-3xl overflow-hidden bg-slate-950 border border-cyan-500/40 hover:border-cyan-400 shadow-[0_10px_30px_rgba(0,0,0,0.6)] cursor-pointer mb-5 transition-all duration-300"
        >
          {/* Main Showcase Image / Video Poster */}
          <div className="aspect-[16/9] sm:aspect-[21/9] w-full overflow-hidden relative">
            <img
              src={mainVideo.thumbnail}
              alt={mainVideo.title}
              className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-700 filter brightness-95"
            />
            {/* Ambient Dark Cyan Gradient */}
            <div className="absolute inset-0 bg-gradient-to-t from-[#060b11] via-transparent to-black/40" />

            {/* Glowing Big Play Icon Overlay */}
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="relative flex items-center justify-center">
                {/* Glowing Outer Rings */}
                <div className="absolute w-20 h-20 rounded-full bg-cyan-400/20 animate-ping" />
                <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-full bg-cyan-500/90 text-slate-950 flex items-center justify-center shadow-[0_0_30px_rgba(6,182,212,0.8)] group-hover:scale-110 group-hover:bg-cyan-300 transition-all duration-300">
                  <Play className="w-7 h-7 sm:w-9 sm:h-9 fill-slate-950 translate-x-0.5" />
                </div>
              </div>
            </div>

            {/* Top Left Badge */}
            <div className={`absolute top-3 ${isArabic ? 'right-3' : 'left-3'} px-3 py-1 rounded-full bg-black/80 backdrop-blur-md border border-cyan-500/40 text-xs font-semibold text-cyan-300 flex items-center gap-1.5`}>
              <Sparkles className="w-3.5 h-3.5 text-cyan-400" />
              <span>{isArabic ? 'فيديو المعمل الشامل' : 'Lab Showreel'} • {mainVideo.duration}</span>
            </div>

            {/* Bottom Title & Information */}
            <div className="absolute bottom-3 inset-x-3 sm:bottom-4 sm:inset-x-4 text-start">
              <h3 className="text-sm sm:text-lg font-bold text-white group-hover:text-cyan-300 transition-colors drop-shadow-md">
                {mainVideo.title}
              </h3>
              <p className="text-xs text-slate-300 hidden sm:block mt-1 line-clamp-1">
                {mainVideo.description}
              </p>
            </div>
          </div>
        </motion.div>

        {/* 2x2 Grid of Video Thumbnails */}
        <div className="grid grid-cols-2 gap-3 sm:gap-4">
          {gridVideos.map((video, idx) => (
            <motion.div
              key={video.id}
              id={`video-thumb-${video.id}`}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.35, delay: idx * 0.05 }}
              onClick={() => setSelectedVideo(video)}
              className="group relative rounded-xl sm:rounded-2xl overflow-hidden bg-slate-950 border border-cyan-500/25 hover:border-cyan-400 cursor-pointer shadow-md transition-all duration-300"
            >
              <div className="aspect-[16/10] w-full overflow-hidden relative">
                <img
                  src={video.thumbnail}
                  alt={video.title}
                  className="w-full h-full object-cover transform group-hover:scale-108 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#060b11] via-black/30 to-transparent" />

                {/* Small Play Button */}
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="w-9 h-9 sm:w-11 sm:h-11 rounded-full bg-cyan-500/90 text-slate-950 flex items-center justify-center shadow-[0_0_15px_rgba(6,182,212,0.6)] group-hover:scale-110 group-hover:bg-cyan-300 transition-all">
                    <Play className="w-4 h-4 sm:w-5 sm:h-5 fill-slate-950 translate-x-0.5" />
                  </div>
                </div>

                {/* Duration Badge */}
                <div className={`absolute top-2 ${isArabic ? 'left-2' : 'right-2'} px-1.5 py-0.5 rounded bg-black/80 backdrop-blur-sm border border-cyan-500/30 text-[10px] font-mono text-cyan-300 font-semibold`}>
                  {video.duration}
                </div>

                {/* Bottom Title */}
                <div className="absolute bottom-2 inset-x-2 text-start">
                  <h4 className="text-[11px] sm:text-xs font-bold text-white group-hover:text-cyan-300 transition-colors line-clamp-1">
                    {video.title}
                  </h4>
                  <span className="text-[9px] text-cyan-400/90 font-semibold block">
                    {video.category}
                  </span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Bottom PLAY SHOWREEL Button */}
        <div className="mt-8 text-center">
          <button
            id="video-play-showreel-btn"
            onClick={() => setSelectedVideo(mainVideo)}
            className="px-8 py-3.5 rounded-full bg-gradient-to-r from-cyan-500 to-sky-400 hover:from-cyan-400 hover:to-sky-300 text-slate-950 font-black text-xs sm:text-sm tracking-widest uppercase flex items-center justify-center gap-2 mx-auto shadow-[0_0_25px_rgba(6,182,212,0.5)] hover:shadow-[0_0_35px_rgba(6,182,212,0.8)] transition-all hover:scale-105 active:scale-95 cursor-pointer"
          >
            <Play className="w-4 h-4 fill-slate-950" />
            <span>{t.playShowreelBtn}</span>
          </button>
        </div>

      </div>

      {/* Video Modal Player */}
      <AnimatePresence>
        {selectedVideo && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedVideo(null)}
              className="fixed inset-0 bg-black/90 backdrop-blur-md"
            />

            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="relative w-full max-w-2xl bg-[#060b11] border border-cyan-500/40 rounded-2xl overflow-hidden z-10 shadow-[0_0_50px_rgba(6,182,212,0.4)]"
            >
              {/* Close Button */}
              <button
                onClick={() => setSelectedVideo(null)}
                className={`absolute top-3 ${isArabic ? 'left-3' : 'right-3'} z-30 w-9 h-9 rounded-full bg-black/80 border border-cyan-500/40 text-cyan-400 hover:text-white flex items-center justify-center transition-colors cursor-pointer`}
              >
                <X className="w-4 h-4" />
              </button>

              {/* Video Player */}
              <div className="relative aspect-video w-full bg-black">
                <video
                  src={selectedVideo.videoUrl}
                  poster={selectedVideo.thumbnail}
                  controls
                  autoPlay
                  muted={isMuted}
                  playsInline
                  className="w-full h-full object-cover"
                />
              </div>

              {/* Video Info */}
              <div className="p-5 space-y-3 text-start">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-semibold px-2.5 py-0.5 rounded-full bg-cyan-950 border border-cyan-500/30 text-cyan-300">
                    {selectedVideo.category}
                  </span>
                  <span className="text-xs text-slate-400 font-mono">
                    {isArabic ? 'المدة:' : 'Duration:'} {selectedVideo.duration}
                  </span>
                </div>

                <h3 className="text-base sm:text-lg font-bold text-white">
                  {selectedVideo.title}
                </h3>
                <p className="text-xs sm:text-sm text-slate-200 leading-relaxed">
                  {selectedVideo.description}
                </p>

                <div className="pt-2 border-t border-cyan-500/20 flex items-center justify-between">
                  <div className="flex items-center gap-2 text-xs text-cyan-300">
                    <CheckCircle2 className="w-3.5 h-3.5 text-cyan-400" />
                    <span>{isArabic ? 'تصوير مجهري عالي الدقة HD' : 'Harfoush Lab HD Optical Capture'}</span>
                  </div>
                  <button
                    onClick={() => setIsMuted(!isMuted)}
                    className="flex items-center gap-1 text-xs text-slate-400 hover:text-cyan-300 transition-colors cursor-pointer"
                  >
                    {isMuted ? <VolumeX className="w-3.5 h-3.5" /> : <Volume2 className="w-3.5 h-3.5" />}
                    <span>{isMuted ? (isArabic ? 'تشغيل الصوت' : 'Unmute') : (isArabic ? 'كتم الصوت' : 'Mute')}</span>
                  </button>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
};
