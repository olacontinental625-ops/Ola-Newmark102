import React, { useState, useRef, useEffect } from 'react';
import { OlaLogoMark } from './OlaLogoMark';
import { PropertyPurpose } from '../types';
import {
  Volume2,
  VolumeX,
  Play,
  Pause,
  Maximize2,
  ArrowRight,
  ShieldCheck,
  MapPin,
  Building2,
  Phone,
  Film,
  Search,
} from 'lucide-react';

interface VideoHeroProps {
  onExploreProperties: () => void;
  onOpenConstructions: () => void;
  onOpenChat: () => void;
  onOpenViewing: () => void;
  onQuickSearch: (purpose: PropertyPurpose, query: string) => void;
  onSelectCorridorShortcut: (corridorQuery: string) => void;
}

const DEFAULT_HERO_VIDEO_URL = '/assets/aistudio/lv_0_20261124130730_823e19d4.mp4';
const DEFAULT_HERO_POSTER = '/assets/aistudio/910713664_1455940486721545_188622865862031933_n_c003821d.jpg';

const ROTATING_HEADLINES = [
  'Verified Homes & Luxury Duplexes.',
  'Survey-Charted Land & Estates.',
  'Turnkey Civil Construction.',
  'High-Yield Student Hostels.',
  'Commercial & Agro-Industrial Assets.',
];

type HeroIntent = 'Buy' | 'Rent' | 'Invest' | 'Build';

export const VideoHero: React.FC<VideoHeroProps> = ({
  onExploreProperties,
  onOpenConstructions,
  onOpenChat,
  onOpenViewing,
  onQuickSearch,
  onSelectCorridorShortcut,
}) => {
  const [isPlaying, setIsPlaying] = useState(true);
  const [isMuted, setIsMuted] = useState(true);
  const [showFullVideoModal, setShowFullVideoModal] = useState(false);
  const [headlineIndex, setHeadlineIndex] = useState(0);
  const [searchIntent, setSearchIntent] = useState<HeroIntent>('Buy');
  const [heroSearchQuery, setHeroSearchQuery] = useState('');

  const videoRef = useRef<HTMLVideoElement>(null);
  const modalVideoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setHeadlineIndex((prev) => (prev + 1) % ROTATING_HEADLINES.length);
    }, 3200);
    return () => window.clearInterval(timer);
  }, []);

  useEffect(() => {
    const vid = videoRef.current;
    if (!vid) return;
    vid.defaultMuted = true;
    vid.muted = isMuted;
    if (isPlaying) {
      vid.play().catch(() => {
        setIsPlaying(false);
      });
    } else {
      vid.pause();
    }
  }, [isPlaying, isMuted]);

  const togglePlay = () => {
    const vid = videoRef.current;
    if (vid) {
      if (vid.paused) {
        vid.muted = isMuted;
        vid.play().then(() => setIsPlaying(true)).catch(() => setIsPlaying(false));
      } else {
        vid.pause();
        setIsPlaying(false);
      }
      return;
    }
    setIsPlaying((prev) => !prev);
  };

  const toggleMute = () => {
    const nextMuted = !isMuted;
    setIsMuted(nextMuted);
    if (videoRef.current) {
      videoRef.current.muted = nextMuted;
      if (videoRef.current.paused) {
        videoRef.current.play().then(() => setIsPlaying(true)).catch(() => {});
      }
    }
  };

  const handleHeroSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchIntent === 'Build') {
      onOpenConstructions();
      return;
    }
    onQuickSearch(searchIntent, heroSearchQuery.trim());
  };

  return (
    <section className="relative bg-transparent overflow-hidden border-b border-white/10">
      {/* Split 2-Column Executive Hero */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 lg:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
          {/* LEFT-HAND SIDE: Zillow-Clarity Search + Changing Headline + Value Proof */}
          <div className="lg:col-span-7 order-1 flex flex-col">
            <div className="flex-1 bg-[#0b111c]/88 backdrop-blur-xl border border-white/12 rounded-2xl p-6 sm:p-9 shadow-2xl flex flex-col justify-between">
              <div>
                {/* Official Company Crest — Highly Prominent */}
                <div className="mb-5">
                  <OlaLogoMark variant="hero" />
                </div>

                {/* Unboxed Editorial Credentials */}
                <div className="flex flex-wrap items-center gap-2.5 text-xs font-medium tracking-[0.14em] uppercase text-[#d4af37] mb-3.5">
                  <span>Established 2006</span>
                  <span aria-hidden="true" className="text-slate-500">·</span>
                  <span className="font-data text-slate-300">RC: 203356</span>
                  <span aria-hidden="true" className="text-slate-500">·</span>
                  <span className="font-data text-slate-400">Ogbomoso &amp; Lagos</span>
                </div>

                {/* Display Headline with Smooth Changing Text Animation (Zero Layout Shift) */}
                <h1 className="font-display text-3xl sm:text-5xl xl:text-[3.25rem] font-semibold tracking-tight text-white leading-[1.08] text-balance">
                  <span className="block">Your Direct Gateway to</span>
                  <span className="grid items-start mt-1 min-h-[2.2em] sm:min-h-[1.25em]">
                    {ROTATING_HEADLINES.map((phrase, idx) => {
                      const isActive = idx === headlineIndex;
                      return (
                        <span
                          key={phrase}
                          aria-hidden={!isActive}
                          className={`col-start-1 row-start-1 text-[#e5c158] italic font-normal transition-all duration-500 ease-out ${
                            isActive
                              ? 'opacity-100 translate-y-0'
                              : 'opacity-0 translate-y-2 pointer-events-none select-none'
                          }`}
                        >
                          {phrase}
                        </span>
                      );
                    })}
                  </span>
                </h1>

                {/* Clear Immediate Explanation */}
                <p className="mt-4 text-sm sm:text-[15px] text-slate-300 max-w-2xl font-normal leading-relaxed">
                  Buy survey-charted land, rent vetted student hostels &amp; residences, or build custom homes from foundation to key handover—every asset verified by <span className="text-white font-medium">Engineer Samuel Aleji</span>.
                </p>

                {/* Zillow-Inspired Instant Search & Intent Module */}
                <form
                  onSubmit={handleHeroSearchSubmit}
                  className="mt-6 bg-[#070b13]/95 border border-white/15 rounded-2xl p-3 sm:p-4 shadow-xl"
                >
                  {/* Segmented Intent Switcher */}
                  <div className="flex flex-wrap items-center gap-1.5 pb-3 mb-3 border-b border-white/10">
                    {(['Buy', 'Rent', 'Invest', 'Build'] as HeroIntent[]).map((tab) => {
                      const active = searchIntent === tab;
                      return (
                        <button
                          key={tab}
                          type="button"
                          onClick={() => setSearchIntent(tab)}
                          className={`px-3.5 py-1.5 text-xs font-semibold rounded-lg transition-colors cursor-pointer whitespace-nowrap ${
                            active
                              ? 'bg-[#d4af37] text-[#090e17]'
                              : 'text-slate-300 hover:text-white hover:bg-white/5'
                          }`}
                        >
                          {tab === 'Buy'
                            ? 'Buy Homes & Land'
                            : tab === 'Rent'
                            ? 'Rent Hostels & Suites'
                            : tab === 'Invest'
                            ? 'Commercial & Farms'
                            : 'Build With Us'}
                        </button>
                      );
                    })}
                  </div>

                  {/* Unified Search Bar */}
                  <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5">
                    <div className="relative flex-1">
                      <Search className="w-4 h-4 text-[#d4af37] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                      <input
                        type="text"
                        value={heroSearchQuery}
                        onChange={(e) => setHeroSearchQuery(e.target.value)}
                        placeholder={
                          searchIntent === 'Build'
                            ? 'Explore ongoing sites, duplexes & civil works...'
                            : 'Search Under-G, LAUTECH, Adenike, Lagos, Duplex, Land...'
                        }
                        aria-label="Search properties or locations"
                        className="w-full pl-10 pr-4 py-3 text-xs sm:text-sm text-white bg-[#0e1522] border border-white/15 rounded-xl focus:outline-none focus:border-[#d4af37] transition-colors placeholder:text-slate-400"
                      />
                    </div>
                    <button
                      type="submit"
                      className="px-6 py-3 text-xs sm:text-sm font-semibold text-[#090e17] bg-[#d4af37] hover:bg-[#e5c158] rounded-xl transition-colors inline-flex items-center justify-center gap-2 cursor-pointer whitespace-nowrap shrink-0 shadow-lg shadow-[#d4af37]/15"
                    >
                      <span>{searchIntent === 'Build' ? 'View Constructions' : 'Find Properties'}</span>
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>

                  {/* Quick Corridor Shortcuts */}
                  <div className="mt-3 flex flex-wrap items-center gap-x-3 gap-y-1.5 text-[11px] text-slate-400">
                    <span className="text-slate-500 font-medium">Popular corridors:</span>
                    {['Behind LAUTECH', 'Under G', 'Adenike', 'Mushin Commercial', 'Aroje'].map((loc, idx) => (
                      <React.Fragment key={loc}>
                        {idx > 0 && <span aria-hidden="true" className="text-white/20">·</span>}
                        <button
                          type="button"
                          onClick={() => onSelectCorridorShortcut(loc)}
                          className="text-slate-300 hover:text-[#e5c158] transition-colors cursor-pointer underline-offset-4 hover:underline"
                        >
                          {loc}
                        </button>
                      </React.Fragment>
                    ))}
                  </div>
                </form>

                {/* Motto & Quantitative Proof Row */}
                <div className="mt-6 pt-5 border-t border-white/10 grid grid-cols-3 gap-4">
                  <div>
                    <div className="font-data text-lg sm:text-2xl font-semibold text-white">19+ Yrs</div>
                    <div className="text-[11px] text-slate-400 mt-0.5">Active Practice</div>
                  </div>
                  <div>
                    <div className="font-data text-lg sm:text-2xl font-semibold text-[#e5c158]">1,400+</div>
                    <div className="text-[11px] text-slate-400 mt-0.5">Assets Delivered</div>
                  </div>
                  <div>
                    <div className="font-data text-lg sm:text-2xl font-semibold text-white">100%</div>
                    <div className="text-[11px] text-slate-400 mt-0.5">Survey Charted</div>
                  </div>
                </div>
              </div>

              {/* Action Hierarchy */}
              <div className="mt-6 pt-5 border-t border-white/10 flex flex-wrap items-center gap-3">
                <button
                  onClick={onExploreProperties}
                  className="px-5 py-2.5 text-xs sm:text-sm font-semibold text-white bg-white/8 hover:bg-white/15 border border-white/15 rounded-xl transition-colors inline-flex items-center gap-2 cursor-pointer whitespace-nowrap shrink-0"
                >
                  <span>Browse Full Portfolio</span>
                  <ArrowRight className="w-4 h-4 text-[#d4af37]" />
                </button>

                <button
                  onClick={onOpenViewing}
                  className="px-5 py-2.5 text-xs sm:text-sm font-medium text-[#e5c158] hover:text-white bg-transparent hover:bg-white/5 border border-[#d4af37]/35 rounded-xl transition-colors cursor-pointer whitespace-nowrap shrink-0"
                >
                  Schedule Tuesday Site Visit
                </button>

                <button
                  onClick={onOpenChat}
                  className="px-4 py-2.5 text-xs sm:text-sm font-medium text-slate-300 hover:text-[#e5c158] transition-colors cursor-pointer whitespace-nowrap shrink-0"
                >
                  Ask Ola AI
                </button>
              </div>
            </div>
          </div>

          {/* RIGHT-HAND SIDE: Cinema Showcase Video */}
          <div className="lg:col-span-5 order-2 flex flex-col">
            <div className="flex-1 bg-[#0b111c]/88 backdrop-blur-xl border border-white/12 rounded-2xl overflow-hidden shadow-2xl flex flex-col justify-between">
              {/* Video Viewport */}
              <div className="relative flex-1 min-h-[380px] sm:min-h-[450px] bg-[#06090f] overflow-hidden">
                <img
                  src={DEFAULT_HERO_POSTER}
                  alt=""
                  aria-hidden="true"
                  className="absolute inset-0 w-full h-full object-cover opacity-20 blur-xl scale-110 pointer-events-none"
                />

                <video
                  ref={videoRef}
                  src={DEFAULT_HERO_VIDEO_URL}
                  poster={DEFAULT_HERO_POSTER}
                  preload="metadata"
                  autoPlay
                  muted={isMuted}
                  loop
                  playsInline
                  onClick={togglePlay}
                  onCanPlay={(e) => {
                    const vid = e.currentTarget;
                    vid.muted = isMuted;
                    if (isPlaying && vid.paused) {
                      vid.play().catch(() => setIsPlaying(false));
                    }
                  }}
                  onPlay={() => setIsPlaying(true)}
                  onPause={() => setIsPlaying(false)}
                  onError={() => setIsPlaying(false)}
                  className="absolute inset-0 z-0 w-full h-full cursor-pointer object-contain"
                />

                {!isPlaying && (
                  <div className="absolute inset-0 z-10 bg-black/50 flex items-center justify-center">
                    <button
                      onClick={togglePlay}
                      className="w-16 h-16 rounded-full bg-[#d4af37] hover:bg-[#e5c158] text-[#090e17] flex items-center justify-center shadow-2xl cursor-pointer transition-transform hover:scale-105"
                      aria-label="Play Video"
                    >
                      <Play className="w-7 h-7 fill-current ml-0.5" />
                    </button>
                  </div>
                )}

                {/* Minimal Floating Video Controls */}
                <div className="absolute top-3.5 right-3.5 z-10 flex items-center gap-1.5">
                  <button
                    onClick={toggleMute}
                    className="p-2 rounded-lg bg-[#090e17]/80 hover:bg-[#090e17] text-slate-200 border border-white/15 backdrop-blur-md transition-colors cursor-pointer"
                    title={isMuted ? 'Unmute Video' : 'Mute Video'}
                    aria-label={isMuted ? 'Unmute Video' : 'Mute Video'}
                  >
                    {isMuted ? (
                      <VolumeX className="w-4 h-4" />
                    ) : (
                      <Volume2 className="w-4 h-4 text-[#e5c158]" />
                    )}
                  </button>
                  <button
                    onClick={togglePlay}
                    className="p-2 rounded-lg bg-[#090e17]/80 hover:bg-[#090e17] text-slate-200 border border-white/15 backdrop-blur-md transition-colors cursor-pointer"
                    title={isPlaying ? 'Pause Video' : 'Play Video'}
                    aria-label={isPlaying ? 'Pause Video' : 'Play Video'}
                  >
                    {isPlaying ? (
                      <Pause className="w-4 h-4" />
                    ) : (
                      <Play className="w-4 h-4 text-[#e5c158]" />
                    )}
                  </button>
                  <button
                    onClick={() => setShowFullVideoModal(true)}
                    className="p-2 rounded-lg bg-[#090e17]/80 hover:bg-[#090e17] text-slate-200 border border-white/15 backdrop-blur-md transition-colors cursor-pointer"
                    title="Expand Fullscreen Tour"
                    aria-label="Expand Fullscreen Tour"
                  >
                    <Maximize2 className="w-4 h-4 text-[#e5c158]" />
                  </button>
                </div>
              </div>

              {/* Showcase Caption Footer */}
              <div className="px-5 py-4 bg-[#090e17]/95 border-t border-white/10 flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-3 min-w-0">
                  <div className="w-9 h-9 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center shrink-0">
                    <Film className="w-4 h-4 text-[#d4af37]" />
                  </div>
                  <div className="min-w-0">
                    <div className="text-xs font-semibold text-white truncate">
                      Ola Continental Field &amp; Property Reel
                    </div>
                    <div className="text-[11px] text-slate-400 truncate">
                      Motto: Faithfulness is our Pride · Active Estates &amp; Sites
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-2 shrink-0">
                  <button
                    type="button"
                    onClick={() => setShowFullVideoModal(true)}
                    className="px-3.5 py-2 text-xs font-medium text-slate-200 hover:text-white bg-white/5 hover:bg-white/10 border border-white/15 rounded-lg transition-colors cursor-pointer inline-flex items-center gap-1.5 whitespace-nowrap shrink-0"
                  >
                    <Maximize2 className="w-3.5 h-3.5 text-[#d4af37]" />
                    <span>Expand Tour</span>
                  </button>
                  <button
                    type="button"
                    onClick={onOpenViewing}
                    className="px-3.5 py-2 text-xs font-semibold text-[#090e17] bg-[#d4af37] hover:bg-[#e5c158] rounded-lg transition-colors cursor-pointer inline-flex items-center gap-1.5 whitespace-nowrap shrink-0"
                  >
                    <span>Book Inspection</span>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* 4-Column Executive Credentials Strip */}
      <div className="relative z-10 w-full bg-[#090e17]/92 backdrop-blur-xl border-t border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 text-sm">
            <div className="flex items-start gap-3">
              <ShieldCheck className="w-5 h-5 text-[#d4af37] shrink-0 mt-0.5" />
              <div>
                <h4 className="font-semibold text-white text-xs tracking-wide uppercase">
                  Institutional Title Security
                </h4>
                <p className="text-xs text-slate-400 mt-1 leading-relaxed">
                  Cadastral survey charting, zero government acquisition, and certified lineage escrow.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <MapPin className="w-5 h-5 text-[#d4af37] shrink-0 mt-0.5" />
              <div>
                <h4 className="font-semibold text-white text-xs tracking-wide uppercase">
                  Corporate Headquarters
                </h4>
                <p className="text-xs text-slate-400 mt-1 leading-relaxed">
                  No. 2, Olukoko Rd., LAUTECH Teaching Hospital Area, Ogbomoso.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <Building2 className="w-5 h-5 text-[#d4af37] shrink-0 mt-0.5" />
              <div>
                <h4 className="font-semibold text-white text-xs tracking-wide uppercase">
                  Operating Corridors
                </h4>
                <p className="text-xs text-slate-400 mt-1 leading-relaxed">
                  Under G, Adenike Hostels, Aroje Belt, Odo-Oba, &amp; Mushin Commercial (Lagos).
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <Phone className="w-5 h-5 text-[#d4af37] shrink-0 mt-0.5" />
              <div>
                <h4 className="font-semibold text-white text-xs tracking-wide uppercase">
                  Principal Desk Direct
                </h4>
                <a
                  href="https://wa.me/2348033848107?text=Hello%20Engineer%20Samuel%20Aleji,%20I%20am%20inquiring%20about%20Ola%20Continental%20Properties"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-data text-xs text-[#e5c158] hover:underline block mt-1 tabular-nums"
                >
                  +234 803 384 8107 (Engr. Samuel Aleji)
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Fullscreen Video Tour Modal */}
      {showFullVideoModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 p-4 backdrop-blur-md">
          <div className="relative w-full max-w-3xl bg-[#0b111c] rounded-2xl overflow-hidden border border-white/15 shadow-2xl flex flex-col max-h-[92vh]">
            <div className="flex items-center justify-between px-6 py-4 border-b border-white/10 bg-[#090e17]">
              <div className="flex items-center gap-3">
                <OlaLogoMark variant="navbar" />
                <div>
                  <h3 className="text-base sm:text-lg font-bold font-display text-white">
                    Ola Continental Property &amp; Site Tour
                  </h3>
                  <p className="text-xs text-slate-400">
                    Field Operations &amp; Completed Estates
                  </p>
                </div>
              </div>
              <button
                onClick={() => setShowFullVideoModal(false)}
                className="px-3.5 py-1.5 text-xs text-slate-300 hover:text-white bg-white/5 hover:bg-white/10 rounded-lg border border-white/15 cursor-pointer transition-colors"
              >
                Close
              </button>
            </div>
            <div className="w-full flex justify-center bg-black p-4 sm:p-6 overflow-y-auto">
              <div className="h-[60vh] max-h-[560px] max-w-full aspect-[9/16] rounded-2xl overflow-hidden shadow-2xl border border-white/10 bg-black flex items-center justify-center">
                <video
                  ref={modalVideoRef}
                  src={DEFAULT_HERO_VIDEO_URL}
                  poster={DEFAULT_HERO_POSTER}
                  controls
                  autoPlay
                  playsInline
                  className="w-full h-full object-contain"
                />
              </div>
            </div>
            <div className="p-4 bg-[#090e17] border-t border-white/10 flex flex-wrap items-center justify-between gap-4">
              <div className="text-xs text-slate-300 flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-[#d4af37]" />
                <span>Verified Holdings &amp; Live Site Walkthrough</span>
              </div>
              <div className="flex items-center gap-3">
                <a
                  href="https://wa.me/2348033848107?text=Hello%20Engineer%20Samuel%20Aleji,%20I%20just%20watched%20the%20Ola%20Continental%20Video%20Tour%20and%20would%20like%20to%20inquire."
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-3.5 py-2 text-xs font-semibold text-emerald-300 bg-white/5 border border-emerald-500/30 hover:border-emerald-400 rounded-lg transition-colors flex items-center gap-1.5"
                >
                  <Phone className="w-3.5 h-3.5" />
                  <span>WhatsApp Inquiries</span>
                </a>
                <button
                  onClick={() => {
                    setShowFullVideoModal(false);
                    onOpenViewing();
                  }}
                  className="px-4 py-2 text-xs font-semibold text-[#090e17] bg-[#d4af37] hover:bg-[#e5c158] rounded-lg cursor-pointer shadow-md"
                >
                  Book Inspection
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
