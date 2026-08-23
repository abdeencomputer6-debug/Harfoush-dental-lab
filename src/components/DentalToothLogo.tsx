import React from 'react';
import harfoushOfficialLogoImg from '../assets/images/harfoush_official_logo_1787418038976.jpg';

interface DentalToothLogoProps {
  size?: 'sm' | 'md' | 'lg' | 'xl';
  showText?: boolean;
  className?: string;
  variant?: 'image' | 'hybrid' | 'emblem';
}

export const DentalToothLogo: React.FC<DentalToothLogoProps> = ({
  size = 'md',
  showText = true,
  className = '',
  variant = 'hybrid'
}) => {
  const containerHeights = {
    sm: 'h-9 sm:h-10',
    md: 'h-11 sm:h-13',
    lg: 'h-16 sm:h-20',
    xl: 'h-24 sm:h-28'
  };

  const textSizes = {
    sm: { title: 'text-sm tracking-wider', sub: 'text-[8.5px]' },
    md: { title: 'text-base sm:text-lg tracking-widest', sub: 'text-[10px] sm:text-[11px]' },
    lg: { title: 'text-xl sm:text-2xl tracking-[0.2em]', sub: 'text-xs' },
    xl: { title: 'text-2xl sm:text-3xl tracking-[0.25em]', sub: 'text-sm' }
  };

  return (
    <div className={`flex items-center gap-2.5 sm:gap-3.5 group select-none ${className}`} id="harfoush-lab-official-logo">
      {/* Official High-Definition Logo Display */}
      <div className={`relative flex items-center justify-center ${containerHeights[size]} aspect-[16/10] overflow-hidden rounded-xl bg-black/60 p-0.5 border border-cyan-500/20 shadow-[0_0_15px_rgba(6,182,212,0.15)] group-hover:border-cyan-400/50 group-hover:shadow-[0_0_20px_rgba(6,182,212,0.3)] transition-all duration-300`}>
        {/* Ambient Backlight Glow */}
        <div className="absolute inset-0 bg-gradient-to-r from-emerald-500/20 via-cyan-500/30 to-blue-500/20 rounded-xl blur-sm group-hover:opacity-100 opacity-60 transition-opacity" />
        
        <img
          src={harfoushOfficialLogoImg}
          alt="Harfoush Dental Lab Official Logo"
          className="relative z-10 w-full h-full object-contain filter contrast-110 brightness-105 transform group-hover:scale-105 transition-transform duration-300"
          referrerPolicy="no-referrer"
        />
      </div>

      {/* Typography block if shown separately or for screen readers */}
      {showText && size === 'xl' && (
        <div className="hidden sm:flex flex-col text-left">
          <span className={`font-black text-white ${textSizes[size].title} font-['Outfit'] drop-shadow-[0_2px_8px_rgba(0,0,0,0.8)]`}>
            HARFOUSH
          </span>
          <div className="flex items-center gap-1.5 -mt-1">
            <span className="w-3 h-px bg-cyan-400/80" />
            <span className={`font-medium text-cyan-400 tracking-[0.28em] uppercase ${textSizes[size].sub} font-['Plus_Jakarta_Sans']`}>
              Dental lab
            </span>
            <span className="w-3 h-px bg-cyan-400/80" />
          </div>
        </div>
      )}
    </div>
  );
};

