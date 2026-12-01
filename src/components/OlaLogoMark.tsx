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
        <div className="rounded-full bg-white/95 p-0.5 shadow-md ring-1 ring-white/25 overflow-hidden flex items-center">
          <img
            src={OFFICIAL_LOGO_SRC}
            alt="Ola Continental Properties & Associates RC: 203356"
            className="h-10 sm:h-11 w-auto object-contain rounded-full select-none"
          />
        </div>
      </div>
    );
  }

  if (variant === 'hero') {
    return (
      <div className={`inline-flex flex-wrap items-center gap-3.5 ${className}`}>
        <div className="rounded-full bg-white p-1 shadow-xl shadow-black/40 ring-2 ring-[#dc2626]/70 overflow-hidden inline-flex items-center">
          <img
            src={OFFICIAL_LOGO_SRC}
            alt="Ola Continental Properties & Associates RC: 203356"
            className="h-14 sm:h-16 md:h-[70px] w-auto object-contain rounded-full select-none"
          />
        </div>
      </div>
    );
  }

  if (variant === 'footer') {
    return (
      <div className={`inline-flex items-center ${className}`}>
        <div className="rounded-full bg-white p-1 shadow-lg ring-1 ring-[#38bdf8]/40 overflow-hidden inline-flex items-center">
          <img
            src={OFFICIAL_LOGO_SRC}
            alt="Ola Continental Properties & Associates RC: 203356"
            className="h-12 sm:h-14 w-auto object-contain rounded-full select-none"
          />
        </div>
      </div>
    );
  }

  // 'section' lockup
  return (
    <div className={`inline-flex items-center ${className}`}>
      <div className="rounded-full bg-white p-0.5 shadow-lg shadow-black/30 ring-1 ring-[#38bdf8]/45 overflow-hidden inline-flex items-center">
        <img
          src={OFFICIAL_LOGO_SRC}
          alt="Ola Continental Properties & Associates RC: 203356"
          className="h-11 sm:h-13 w-auto object-contain rounded-full select-none"
        />
      </div>
    </div>
  );
};
