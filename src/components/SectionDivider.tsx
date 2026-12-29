import React from 'react';
import { BrandLogoMark } from './BrandLogoMark';

interface SectionDividerProps {
  className?: string;
}

export const SectionDivider: React.FC<SectionDividerProps> = ({ className = '' }) => {
  return (
    <div
      className={`relative w-full max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 my-2 sm:my-4 ${className}`}
      aria-hidden="true"
    >
      <div className="relative flex items-center justify-center">
        {/* Subtle Horizontal Gradient Line */}
        <div className="w-full h-[1px] bg-gradient-to-r from-transparent via-slate-300/90 dark:via-[#0284ff]/28 to-transparent" />

        {/* Miniature Branded Leaf Emblem Centerpiece */}
        <div className="absolute flex items-center justify-center px-3 bg-[#f8fafc] dark:bg-[#08090d]">
          <div className="relative flex items-center justify-center w-6 h-6 rounded-full border border-slate-200/90 dark:border-[#0284ff]/25 bg-white/80 dark:bg-[#0f1117]/90 shadow-[0_0_14px_rgba(2,132,255,0.14)]">
            <BrandLogoMark sizeClassName="w-3.5 h-3.5" alt="" />
          </div>
        </div>
      </div>
    </div>
  );
};
