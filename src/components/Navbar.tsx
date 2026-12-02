import React, { useState } from 'react';
import { Menu, X, Phone, UserCheck, Lock, Calendar } from 'lucide-react';
import { PageType, CustomerProfile } from '../types';
import { OlaLogoMark } from './OlaLogoMark';

interface NavbarProps {
  currentPage: PageType;
  onNavigate: (page: PageType) => void;
  onOpenViewing: () => void;
  onOpenMatcher: () => void;
  onOpenChat: () => void;
  onOpenEducation: () => void;
  onOpenVault: () => void;
  customerProfile: CustomerProfile | null;
}

export const Navbar: React.FC<NavbarProps> = ({
  currentPage,
  onNavigate,
  onOpenViewing,
  onOpenMatcher,
  onOpenChat,
  customerProfile,
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navItems: { label: string; page: PageType }[] = [
    { label: 'About Us', page: 'about' },
    { label: 'Properties', page: 'properties' },
    { label: 'Constructions', page: 'constructions' },
    { label: 'Corridors', page: 'corridors' },
    { label: 'Journal', page: 'blogs' },
  ];

  const isLoginActive = currentPage === 'customer-login' || currentPage === 'admin-login';

  return (
    <header className="sticky top-0 z-40 bg-[#090e17]/90 backdrop-blur-xl border-b border-white/10 text-slate-100">
      {/* 3-Zone Top Bar Contract */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 sm:h-[84px] flex items-center justify-between gap-4 xl:gap-8">
        {/* Zone 1: Brand Crest */}
        <button
          onClick={() => {
            onNavigate('home');
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
          className="text-left group cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#d4af37] rounded-full shrink-0"
          aria-label="Ola Continental Properties & Associates Home"
        >
          <OlaLogoMark variant="navbar" />
        </button>

        {/* Zone 2: Refined Single-Line Editorial Links */}
        <nav className="hidden lg:flex items-center gap-4 xl:gap-6 text-[13px] font-medium tracking-wide">
          <button
            onClick={() => {
              onNavigate('home');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className={`py-1.5 transition-colors cursor-pointer border-b-2 whitespace-nowrap shrink-0 ${
              currentPage === 'home'
                ? 'text-[#e5c158] border-[#d4af37] font-semibold'
                : 'text-slate-300 hover:text-white border-transparent'
            }`}
          >
            Home
          </button>

          {navItems.map((item) => {
            const isActive = currentPage === item.page;
            return (
              <button
                key={item.page}
                onClick={() => {
                  onNavigate(item.page);
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className={`py-1.5 transition-colors cursor-pointer border-b-2 whitespace-nowrap shrink-0 ${
                  isActive
                    ? 'text-[#e5c158] border-[#d4af37] font-semibold'
                    : 'text-slate-300 hover:text-white border-transparent'
                }`}
              >
                {item.label}
              </button>
            );
          })}

          <button
            onClick={() => {
              onNavigate('customer-login');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className={`py-1.5 transition-colors cursor-pointer border-b-2 whitespace-nowrap shrink-0 inline-flex items-center gap-1.5 ${
              isLoginActive
                ? 'text-[#e5c158] border-[#d4af37] font-semibold'
                : 'text-slate-300 hover:text-white border-transparent'
            }`}
          >
            <span>{customerProfile ? customerProfile.fullName.split(' ')[0] : 'Client Portal'}</span>
          </button>
        </nav>

        {/* Zone 3: Primary Action */}
        <div className="flex items-center gap-2.5 sm:gap-3 shrink-0">
          <button
            onClick={onOpenViewing}
            className="px-3 sm:px-4 py-2 sm:py-2.5 text-[11px] sm:text-xs font-semibold tracking-wider uppercase text-[#090e17] bg-[#d4af37] hover:bg-[#e5c158] rounded-lg transition-colors shadow-lg shadow-black/30 whitespace-nowrap shrink-0 cursor-pointer inline-flex items-center gap-1.5 sm:gap-2"
          >
            <Calendar className="w-3.5 h-3.5" />
            <span className="sm:hidden">Book Tour</span>
            <span className="hidden sm:inline">Book Inspection</span>
          </button>

          {/* Mobile hamburger button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden p-2 text-slate-200 hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-[#d4af37] rounded-lg cursor-pointer"
            aria-label="Toggle navigation menu"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-[#090e17] border-b border-white/10 px-4 pt-3 pb-6 space-y-4">
          <div className="flex flex-col space-y-1 text-sm font-medium">
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                onNavigate('home');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className={`text-left px-3 py-2.5 rounded-lg transition-colors ${
                currentPage === 'home'
                  ? 'bg-white/10 text-[#e5c158] font-semibold'
                  : 'text-slate-200 hover:bg-white/5'
              }`}
            >
              Home
            </button>
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                onNavigate('about');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className={`text-left px-3 py-2.5 rounded-lg transition-colors ${
                currentPage === 'about'
                  ? 'bg-white/10 text-[#e5c158] font-semibold'
                  : 'text-slate-200 hover:bg-white/5'
              }`}
            >
              About Us · Engr. Samuel Aleji
            </button>
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                onNavigate('properties');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className={`text-left px-3 py-2.5 rounded-lg transition-colors ${
                currentPage === 'properties'
                  ? 'bg-white/10 text-[#e5c158] font-semibold'
                  : 'text-slate-200 hover:bg-white/5'
              }`}
            >
              Verified Properties Portfolio
            </button>
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                onNavigate('constructions');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className={`text-left px-3 py-2.5 rounded-lg transition-colors ${
                currentPage === 'constructions'
                  ? 'bg-white/10 text-[#e5c158] font-semibold'
                  : 'text-slate-200 hover:bg-white/5'
              }`}
            >
              Constructions &amp; Finished Works
            </button>
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                onNavigate('corridors');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className={`text-left px-3 py-2.5 rounded-lg transition-colors ${
                currentPage === 'corridors'
                  ? 'bg-white/10 text-[#e5c158] font-semibold'
                  : 'text-slate-200 hover:bg-white/5'
              }`}
            >
              Operating Corridors (Ogbomoso &amp; Lagos)
            </button>
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                onNavigate('blogs');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className={`text-left px-3 py-2.5 rounded-lg transition-colors ${
                currentPage === 'blogs'
                  ? 'bg-white/10 text-[#e5c158] font-semibold'
                  : 'text-slate-200 hover:bg-white/5'
              }`}
            >
              Editorial Journal &amp; Guides
            </button>
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                onNavigate('customer-login');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="text-left px-3 py-2.5 rounded-lg text-[#e5c158] hover:bg-white/5 flex items-center justify-between"
            >
              <span>Client Sign Up / Login</span>
              <UserCheck className="w-4 h-4" />
            </button>
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                onNavigate('admin-login');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="text-left px-3 py-2.5 rounded-lg text-slate-300 hover:bg-white/5 flex items-center justify-between"
            >
              <span>Owner Admin Portal</span>
              <Lock className="w-4 h-4 text-slate-400" />
            </button>
          </div>

          <div className="pt-3 border-t border-white/10 flex flex-col gap-2">
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenMatcher();
              }}
              className="w-full py-2.5 px-4 text-xs font-semibold text-center text-white bg-[#121a28] border border-white/15 rounded-lg"
            >
              Open 7-Step Property Matcher
            </button>
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenChat();
              }}
              className="w-full py-2.5 px-4 text-xs font-semibold text-center text-[#090e17] bg-[#d4af37] rounded-lg"
            >
              Consult Ola AI Concierge
            </button>
            <a
              href="https://wa.me/2348033848107?text=Hello%20Engineer%20Samuel%20Aleji,%20I%20am%20inquiring%20about%20Ola%20Continental%20Properties"
              target="_blank"
              rel="noopener noreferrer"
              className="w-full py-2.5 px-4 text-xs font-semibold text-center text-emerald-300 bg-[#121a28] border border-emerald-500/30 rounded-lg flex items-center justify-center gap-2"
            >
              <Phone className="w-4 h-4" />
              <span>Direct WhatsApp: 0803 384 8107</span>
            </a>
          </div>
        </div>
      )}
    </header>
  );
};
