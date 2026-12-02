import React from 'react';

interface OlaLogoMarkProps {
  variant?: 'navbar' | 'hero' | 'section' | 'footer';
  className?: string;
}

const OFFICIAL_LOGO_SRC = '/assets/aistudio/ola-continental-logo.png';

/**
 * Official Ola Continental Properties & Associates Crest Lockup (RC: 203356)
 * Displays the authentic brand logo across navigation, hero, section headers, and footer.
 */
export const OlaLogoMark: React.FC<OlaLogoMarkProps> = ({
  variant = 'section',
  className = '',
}) => {
  if (variant === 'navbar') {
    return (
      <div className={`inline-flex items-center whitespace-nowrap shrink-0 ${className}`}>
        <div className="rounded-full bg-white px-2 sm:px-2.5 py-0.5 sm:py-1 shadow-lg shadow-black/40 ring-2 ring-[#d4af37]/70 overflow-hidden flex items-center transition-transform duration-200 group-hover:scale-[1.02]">
          <img
            src={OFFICIAL_LOGO_SRC}
            alt="Ola Continental Properties & Associates RC: 203356"
            className="h-10 sm:h-12 md:h-[50px] w-auto object-contain select-none contrast-[1.08] saturate-[1.1]"
          />
        </div>
      </div>
    );
  }

  if (variant === 'hero') {
    return (
      <div className={`inline-flex flex-wrap items-center gap-3.5 ${className}`}>
        <div className="rounded-full bg-white px-3 sm:px-4 py-1.5 shadow-2xl shadow-black/60 ring-2 ring-[#d4af37]/85 overflow-hidden inline-flex items-center">
          <img
            src={OFFICIAL_LOGO_SRC}
            alt="Ola Continental Properties & Associates RC: 203356"
            className="h-16 sm:h-20 md:h-[88px] w-auto object-contain select-none contrast-[1.08] saturate-[1.1]"
          />
        </div>
      </div>
    );
  }

  if (variant === 'footer') {
    return (
      <div className={`inline-flex items-center ${className}`}>
        <div className="rounded-full bg-white px-3 py-1 shadow-xl shadow-black/50 ring-2 ring-[#d4af37]/65 overflow-hidden inline-flex items-center">
          <img
            src={OFFICIAL_LOGO_SRC}
            alt="Ola Continental Properties & Associates RC: 203356"
            className="h-14 sm:h-16 w-auto object-contain select-none contrast-[1.08] saturate-[1.1]"
          />
        </div>
      </div>
    );
  }

  // 'section' lockup
  return (
    <div className={`inline-flex items-center ${className}`}>
      <div className="rounded-full bg-white px-2.5 py-1 shadow-xl shadow-black/45 ring-2 ring-[#d4af37]/65 overflow-hidden inline-flex items-center">
        <img
          src={OFFICIAL_LOGO_SRC}
          alt="Ola Continental Properties & Associates RC: 203356"
          className="h-12 sm:h-14 md:h-16 w-auto object-contain select-none contrast-[1.08] saturate-[1.1]"
        />
      </div>
    </div>
  );
};
