import React, { useState, useMemo, useEffect, Suspense, lazy } from 'react';
import { Navbar } from './components/Navbar';
import { VideoHero } from './components/VideoHero';
import { PropertyCard } from './components/PropertyCard';
import { EngineeringDeliverySection } from './components/EngineeringDeliverySection';
import { BlogsSection } from './components/BlogsSection';
import { OlaLogoMark } from './components/OlaLogoMark';
import { Footer } from './components/Footer';
import { PROPERTIES } from './data/properties';
import { listenToProperties } from './lib/firebase';
import { Property, PropertyPurpose, PropertyType, Corridor, PageType, ContactInquiry, CustomerProfile } from './types';
import {
  Sparkles,
  Scale,
  Building2,
  Phone,
  ArrowRight,
  ArrowLeft,
  MapPin,
  Award,
  UserCheck,
  HardHat,
  BookOpen,
} from 'lucide-react';

// Lazy-load secondary pages & modals so initial homepage load is instantaneous
const SearchFilterBar = lazy(() => import('./components/SearchFilterBar').then((m) => ({ default: m.SearchFilterBar })));
const PropertyDetailModal = lazy(() => import('./components/PropertyDetailModal').then((m) => ({ default: m.PropertyDetailModal })));
const PropertyMatcherModal = lazy(() => import('./components/PropertyMatcherModal').then((m) => ({ default: m.PropertyMatcherModal })));
const PropertyCompareModal = lazy(() => import('./components/PropertyCompareModal').then((m) => ({ default: m.PropertyCompareModal })));
const CorridorsSection = lazy(() => import('./components/CorridorsSection').then((m) => ({ default: m.CorridorsSection })));
const ReviewsSection = lazy(() => import('./components/ReviewsSection').then((m) => ({ default: m.ReviewsSection })));
const AboutSection = lazy(() => import('./components/AboutSection').then((m) => ({ default: m.AboutSection })));
const ConstructionsSection = lazy(() => import('./components/ConstructionsSection').then((m) => ({ default: m.ConstructionsSection })));
const BuildingConstructionShowcase = lazy(() => import('./components/BuildingConstructionShowcase').then((m) => ({ default: m.BuildingConstructionShowcase })));
const BuyerEducationModal = lazy(() => import('./components/BuyerEducationModal').then((m) => ({ default: m.BuyerEducationModal })));
const DocumentVaultModal = lazy(() => import('./components/DocumentVaultModal').then((m) => ({ default: m.DocumentVaultModal })));
const ScheduleViewingModal = lazy(() => import('./components/ScheduleViewingModal').then((m) => ({ default: m.ScheduleViewingModal })));
const AiAssistantDrawer = lazy(() => import('./components/AiAssistantDrawer').then((m) => ({ default: m.AiAssistantDrawer })));
const AdminDashboardModal = lazy(() => import('./components/AdminDashboardModal').then((m) => ({ default: m.AdminDashboardModal })));
const CustomerAuthSection = lazy(() => import('./components/CustomerAuthSection').then((m) => ({ default: m.CustomerAuthSection })));
const AdminSection = lazy(() => import('./components/AdminSection').then((m) => ({ default: m.AdminSection })));

const PageLoader = () => (
  <div className="min-h-[60vh] flex items-center justify-center bg-[#090e17] text-slate-300 text-xs tracking-widest uppercase">
    Loading section...
  </div>
);

export default function App() {
  // Page Routing State ('home' | 'about' | 'properties' | 'corridors' | 'testimonials' | 'constructions' | 'blogs' | 'customer-login' | 'admin-login')
  const [currentPage, setCurrentPage] = useState<PageType>('home');
  const [activeContactInquiry, setActiveContactInquiry] = useState<ContactInquiry | null>(null);
  const [customerProfile, setCustomerProfile] = useState<CustomerProfile | null>(null);
  const [dynamicProperties, setDynamicProperties] = useState<any[]>([]);

  // Restore customer session cookie & subscribe to live dynamic property catalog
  useEffect(() => {
    let active = true;
    fetch('/api/customers/me')
      .then((res) => res.json())
      .then((data) => {
        if (active && data.authenticated && data.customer) {
          setCustomerProfile(data.customer);
        }
      })
      .catch(() => {});

    fetch('/api/properties')
      .then((res) => res.json())
      .then((data) => {
        if (active && Array.isArray(data.properties)) {
          setDynamicProperties(data.properties);
        }
      })
      .catch(() => {});

    const unsubProps = listenToProperties((fsProps) => {
      if (!active || fsProps.length === 0) return;
      setDynamicProperties((prev) => {
        const seen = new Set(fsProps.map((p) => p.id));
        return [...fsProps, ...prev.filter((p) => !seen.has(p.id))];
      });
    });

    return () => {
      active = false;
      unsubProps();
    };
  }, []);

  const handleCustomerSignOut = async () => {
    try {
      await fetch('/api/customers/logout', { method: 'POST' });
    } catch {
      // ignore
    }
    setCustomerProfile(null);
  };

  // Sync with browser hash routing
  useEffect(() => {
    const handleHashChange = () => {
      const rawHash = window.location.hash.replace(/^#\/?/, '').toLowerCase().trim();
      if (rawHash === 'contact') {
        setCurrentPage('constructions');
      } else if (
        [
          'about',
          'properties',
          'corridors',
          'testimonials',
          'constructions',
          'blogs',
          'customer-login',
          'admin-login',
        ].includes(rawHash)
      ) {
        setCurrentPage(rawHash as PageType);
      } else if (!rawHash || rawHash === 'home') {
        setCurrentPage('home');
      }
    };

    handleHashChange();
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  const navigateTo = (page: PageType) => {
    setCurrentPage(page);
    if (page === 'properties') {
      fetch('/api/properties')
        .then((res) => res.json())
        .then((data) => {
          if (Array.isArray(data.properties)) {
            setDynamicProperties(data.properties);
          }
        })
        .catch(() => {});
    }
    if (page === 'home') {
      if (window.location.hash) {
        window.history.pushState(null, '', window.location.pathname);
      }
    } else {
      window.location.hash = page;
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Search & Filter States
  const [selectedPurpose, setSelectedPurpose] = useState<PropertyPurpose>('All');
  const [selectedType, setSelectedType] = useState<PropertyType>('All');
  const [selectedCorridor, setSelectedCorridor] = useState<Corridor>('All Corridors');
  const [maxBudget, setMaxBudget] = useState<number>(80000000);
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [homePurposeFilter, setHomePurposeFilter] = useState<PropertyPurpose>('All');

  // Modals & Drawers States
  const [selectedPropertyForDetail, setSelectedPropertyForDetail] = useState<Property | null>(null);
  const [comparedProperties, setComparedProperties] = useState<Property[]>([]);
  const [isCompareModalOpen, setIsCompareModalOpen] = useState(false);
  const [isMatcherOpen, setIsMatcherOpen] = useState(false);
  const [isChatOpen, setIsChatOpen] = useState(false);
  const [isEducationOpen, setIsEducationOpen] = useState(false);
  const [isVaultOpen, setIsVaultOpen] = useState(false);
  const [isAdminOpen, setIsAdminOpen] = useState(false);
  const [isViewingModalOpen, setIsViewingModalOpen] = useState(false);
  const [targetPropertyForViewing, setTargetPropertyForViewing] = useState<Property | null>(null);

  const allProperties = useMemo<Property[]>(() => {
    const overrideMap = new Map<string, any>();
    const customFullProps: Property[] = [];
    for (const rec of dynamicProperties) {
      overrideMap.set(rec.id, rec);
      if (!rec.isOverride && !PROPERTIES.some((bp) => bp.id === rec.id)) {
        customFullProps.push(rec as Property);
      }
    }
    const mergedBuiltIns = PROPERTIES.map((bp) => {
      const ov = overrideMap.get(bp.id);
      return ov ? { ...bp, ...ov } : bp;
    });
    return [...customFullProps, ...mergedBuiltIns];
  }, [dynamicProperties]);

  // Filter Logic
  const filteredProperties = useMemo(() => {
    return allProperties.filter((property) => {
      // Purpose filter
      if (selectedPurpose !== 'All' && property.purpose !== selectedPurpose) {
        return false;
      }
      // Type filter
      if (selectedType !== 'All' && property.type !== selectedType) {
        return false;
      }
      // Corridor filter
      if (selectedCorridor !== 'All Corridors' && property.corridor !== selectedCorridor) {
        return false;
      }
      // Keyword search query
      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase();
        const matchesTitle = property.title.toLowerCase().includes(q);
        const matchesDesc = property.shortDescription.toLowerCase().includes(q) || property.fullDescription.toLowerCase().includes(q);
        const matchesCorridor = property.corridor.toLowerCase().includes(q);
        const matchesAmenities = property.amenities.some((a) => a.toLowerCase().includes(q));
        if (!matchesTitle && !matchesDesc && !matchesCorridor && !matchesAmenities) {
          return false;
        }
      }
      return true;
    });
  }, [allProperties, selectedPurpose, selectedType, selectedCorridor, searchQuery]);

  // Comparison Handlers
  const handleToggleCompare = (property: Property) => {
    setComparedProperties((prev) => {
      const exists = prev.some((p) => p.id === property.id);
      if (exists) {
        return prev.filter((p) => p.id !== property.id);
      } else {
        if (prev.length >= 3) {
          return [...prev.slice(1), property];
        }
        return [...prev, property];
      }
    });
  };

  const handleBookViewing = (property: Property | null) => {
    setTargetPropertyForViewing(property);
    setIsViewingModalOpen(true);
  };

  const handleResetFilters = () => {
    setSelectedPurpose('All');
    setSelectedType('All');
    setSelectedCorridor('All Corridors');
    setMaxBudget(80000000);
    setSearchQuery('');
  };

  const handleHeroQuickSearch = (purpose: PropertyPurpose, query: string) => {
    setSelectedPurpose(purpose);
    setSelectedType('All');
    setSelectedCorridor('All Corridors');
    setSearchQuery(query);
    navigateTo('properties');
  };

  const handleHeroCorridorShortcut = (corridorKeyword: string) => {
    const matchedCorridor = (
      [
        'Behind LAUTECH Teaching Hospital',
        'Under G',
        'Adenike',
        'Mushin Commercial Corridor',
        'Aroje',
        'Takie',
        'Odo-Oba',
      ] as Corridor[]
    ).find((c) => c.toLowerCase().includes(corridorKeyword.toLowerCase()));

    setSelectedPurpose('All');
    setSelectedType('All');
    if (matchedCorridor) {
      setSelectedCorridor(matchedCorridor);
      setSearchQuery('');
    } else {
      setSelectedCorridor('All Corridors');
      setSearchQuery(corridorKeyword);
    }
    navigateTo('properties');
  };

  const homeFeaturedProperties = useMemo(() => {
    const pool =
      homePurposeFilter === 'All'
        ? allProperties
        : allProperties.filter((p) => p.purpose === homePurposeFilter);
    return pool.slice(0, 3);
  }, [allProperties, homePurposeFilter]);

  const isHome = currentPage === 'home';

  return (
    <div className={`min-h-screen flex flex-col font-sans selection:bg-[#d4af37] selection:text-[#090e17] transition-colors duration-300 ${
      isHome ? 'bg-[#090e17] text-[#f4f5f7]' : 'bg-[#090e17] text-[#f4f5f7]'
    }`}>
      {/* 3-Zone Sticky Navigation Bar */}
      <Navbar
        currentPage={currentPage}
        onNavigate={navigateTo}
        onOpenViewing={() => handleBookViewing(null)}
        onOpenMatcher={() => setIsMatcherOpen(true)}
        onOpenChat={() => setIsChatOpen(true)}
        onOpenEducation={() => setIsEducationOpen(true)}
        onOpenVault={() => setIsVaultOpen(true)}
        customerProfile={customerProfile}
      />

      <main className="flex-1">
        {/* =========================================================================
            VIEW 1: HOMEPAGE (Architectural Grey Theme)
            Each division is represented by a showcase portal card that takes the user
            directly to that specific section as an independent page.
           ========================================================================= */}
        {currentPage === 'home' && (
          <div className="relative bg-[#090e17] min-h-screen">
            {/* Full-Bleed Homepage Twilight Villa Background */}
            <div className="fixed inset-0 z-0 pointer-events-none" aria-hidden="true">
              <img
                src="/assets/aistudio/file_00000000dd1481f4b6f48f8b6a40b7da_b23c6bf0.png"
                alt=""
                fetchPriority="high"
                decoding="async"
                className="w-full h-full object-cover object-center"
              />
              <div className="absolute inset-0 bg-gradient-to-b from-[#090e17]/70 via-[#090e17]/80 to-[#090e17]/95" />
            </div>

            <div className="relative z-10">
              {/* Split Editorial Hero */}
              <VideoHero
                onExploreProperties={() => navigateTo('properties')}
                onOpenConstructions={() => navigateTo('constructions')}
                onOpenChat={() => setIsChatOpen(true)}
                onOpenViewing={() => handleBookViewing(null)}
                onQuickSearch={handleHeroQuickSearch}
                onSelectCorridorShortcut={handleHeroCorridorShortcut}
              />

              {/* Zillow-Style 3-Pathway Quick Start — Instant Comprehension on Entry */}
              <section className="pt-14 pb-4 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-6">
                  <div>
                    <div className="text-[11px] font-semibold tracking-[0.18em] uppercase text-[#d4af37]">
                      HOW CAN WE SERVE YOU TODAY?
                    </div>
                    <h2 className="font-display text-2xl sm:text-3xl font-semibold text-white mt-1">
                      Three Clear Ways to Work With Ola Continental
                    </h2>
                  </div>
                  <button
                    onClick={() => setIsEducationOpen(true)}
                    className="text-xs font-semibold text-[#e5c158] hover:underline inline-flex items-center gap-1.5 self-start sm:self-auto cursor-pointer"
                  >
                    <span>New to buying land in Nigeria? Read Buyer Guide</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                  {/* Pathway 1: Buy */}
                  <button
                    type="button"
                    onClick={() => {
                      setSelectedPurpose('Buy');
                      setSelectedType('All');
                      setSelectedCorridor('All Corridors');
                      setSearchQuery('');
                      navigateTo('properties');
                    }}
                    className="text-left group bg-[#0e1522]/90 hover:bg-[#131d2f] border border-white/10 hover:border-[#d4af37]/60 rounded-2xl p-6 transition-all duration-200 flex flex-col justify-between cursor-pointer"
                  >
                    <div>
                      <div className="flex items-center justify-between mb-3">
                        <span className="font-data text-xs font-semibold text-[#d4af37]">01 · ACQUIRE</span>
                        <span className="font-data text-[11px] text-slate-400">
                          {allProperties.filter((p) => p.purpose === 'Buy').length} Listed
                        </span>
                      </div>
                      <h3 className="font-display text-2xl font-semibold text-white group-hover:text-[#e5c158] transition-colors">
                        Buy Homes &amp; Verified Land
                      </h3>
                      <p className="mt-2 text-xs text-slate-300 leading-relaxed font-light">
                        Finished duplexes, modern bungalows, and ministry-charted land with GPS beacon coordinates and clean lineage.
                      </p>
                    </div>
                    <div className="mt-5 pt-4 border-t border-white/10 flex items-center justify-between text-xs font-semibold text-[#d4af37]">
                      <span>Browse For Sale</span>
                      <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                    </div>
                  </button>

                  {/* Pathway 2: Rent */}
                  <button
                    type="button"
                    onClick={() => {
                      setSelectedPurpose('Rent');
                      setSelectedType('All');
                      setSelectedCorridor('All Corridors');
                      setSearchQuery('');
                      navigateTo('properties');
                    }}
                    className="text-left group bg-[#0e1522]/90 hover:bg-[#131d2f] border border-white/10 hover:border-[#d4af37]/60 rounded-2xl p-6 transition-all duration-200 flex flex-col justify-between cursor-pointer"
                  >
                    <div>
                      <div className="flex items-center justify-between mb-3">
                        <span className="font-data text-xs font-semibold text-[#d4af37]">02 · LEASE &amp; RENT</span>
                        <span className="font-data text-[11px] text-slate-400">
                          {allProperties.filter((p) => p.purpose === 'Rent' || p.purpose === 'Lease').length} Available
                        </span>
                      </div>
                      <h3 className="font-display text-2xl font-semibold text-white group-hover:text-[#e5c158] transition-colors">
                        Rent Hostels &amp; Residences
                      </h3>
                      <p className="mt-2 text-xs text-slate-300 leading-relaxed font-light">
                        Vetted LAUTECH student hostels (Under G, Adenike), executive flats, and commercial retail spaces in Lagos &amp; Ogbomoso.
                      </p>
                    </div>
                    <div className="mt-5 pt-4 border-t border-white/10 flex items-center justify-between text-xs font-semibold text-[#d4af37]">
                      <span>Find Rentals</span>
                      <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                    </div>
                  </button>

                  {/* Pathway 3: Build */}
                  <button
                    type="button"
                    onClick={() => navigateTo('constructions')}
                    className="text-left group bg-[#0e1522]/90 hover:bg-[#131d2f] border border-white/10 hover:border-[#d4af37]/60 rounded-2xl p-6 transition-all duration-200 flex flex-col justify-between cursor-pointer"
                  >
                    <div>
                      <div className="flex items-center justify-between mb-3">
                        <span className="font-data text-xs font-semibold text-[#34d399]">03 · ENGINEER &amp; BUILD</span>
                        <span className="font-data text-[11px] text-slate-400">BS 8110 Standard</span>
                      </div>
                      <h3 className="font-display text-2xl font-semibold text-white group-hover:text-[#e5c158] transition-colors">
                        Build With Engineer Aleji
                      </h3>
                      <p className="mt-2 text-xs text-slate-300 leading-relaxed font-light">
                        Custom residential builds, hostels, and industrial weighbridges with transparent weekly photo/4K progress updates.
                      </p>
                    </div>
                    <div className="mt-5 pt-4 border-t border-white/10 flex items-center justify-between text-xs font-semibold text-[#d4af37]">
                      <span>Inspect Active Sites</span>
                      <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                    </div>
                  </button>
                </div>
              </section>

              {/* Signature Properties Showcase — Interactive Zillow-Style Instant Preview */}
              {allProperties.length > 0 && (
                <section className="pt-14 pb-8 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                  <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-8">
                    <div className="max-w-2xl">
                      <div className="text-[11px] font-semibold tracking-[0.18em] uppercase text-[#d4af37] mb-2">
                        CURATED ACQUISITIONS · OGBOMOSO &amp; LAGOS
                      </div>
                      <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-semibold text-white tracking-tight">
                        Signature Properties Portfolio
                      </h2>
                      <p className="mt-3 text-sm text-slate-300 leading-relaxed font-light">
                        Selected residential duplexes, yield-focused student residences, and titled commercial holdings inspected by Engineer Samuel Aleji.
                      </p>
                    </div>

                    <div className="flex flex-wrap items-center gap-3 shrink-0">
                      {/* Segmented Live Filter Tabs */}
                      <div className="inline-flex items-center p-1 bg-[#0e1522] border border-white/10 rounded-xl">
                        {(['All', 'Buy', 'Rent', 'Invest'] as PropertyPurpose[]).map((tab) => (
                          <button
                            key={tab}
                            type="button"
                            onClick={() => setHomePurposeFilter(tab)}
                            className={`px-3 py-1.5 text-xs font-semibold rounded-lg transition-colors cursor-pointer whitespace-nowrap ${
                              homePurposeFilter === tab
                                ? 'bg-[#d4af37] text-[#090e17]'
                                : 'text-slate-300 hover:text-white'
                            }`}
                          >
                            {tab === 'All' ? 'All' : tab}
                          </button>
                        ))}
                      </div>

                      <button
                        onClick={() => navigateTo('properties')}
                        className="px-5 py-2.5 text-xs font-semibold text-[#090e17] bg-[#d4af37] hover:bg-[#e5c158] rounded-xl transition-all flex items-center gap-2 cursor-pointer shadow-lg shadow-[#d4af37]/15 whitespace-nowrap"
                      >
                        <span>Explore All {allProperties.length} Listings</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>

                  {homeFeaturedProperties.length > 0 ? (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
                      {homeFeaturedProperties.map((property) => (
                        <PropertyCard
                          key={property.id}
                          property={property}
                          onSelect={(p) => setSelectedPropertyForDetail(p)}
                          onBookViewing={(p) => handleBookViewing(p)}
                          isCompared={comparedProperties.some((cp) => cp.id === property.id)}
                          onToggleCompare={handleToggleCompare}
                        />
                      ))}
                    </div>
                  ) : (
                    <div className="p-8 bg-[#0e1522] border border-white/10 rounded-2xl text-center">
                      <p className="text-xs text-slate-300">
                        No featured items in this quick category right now. View all {allProperties.length} properties in the full repository.
                      </p>
                      <button
                        onClick={() => navigateTo('properties')}
                        className="mt-3 px-4 py-2 text-xs font-semibold bg-[#d4af37] text-[#090e17] rounded-lg cursor-pointer"
                      >
                        Open Full Portfolio
                      </button>
                    </div>
                  )}
                </section>
              )}

              {/* Civil Engineering, Turnkey Construction & Governance Section */}
              <EngineeringDeliverySection
                onOpenConstructions={() => navigateTo('constructions')}
                onOpenAbout={() => navigateTo('about')}
                onOpenViewing={() => handleBookViewing(null)}
                onOpenVault={() => setIsVaultOpen(true)}
                onOpenEducation={() => setIsEducationOpen(true)}
              />

              {/* Homepage Department Showcase Portals */}
              <section className="py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 border-t border-white/10 mt-10">
                <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
                  <div className="max-w-3xl">
                    <div className="mb-4">
                      <OlaLogoMark variant="section" />
                    </div>
                    <div className="text-[11px] font-semibold tracking-[0.18em] uppercase text-[#d4af37] mb-2 flex items-center gap-2">
                      <span>ARCHITECTURAL &amp; CIVIL ENGINEERING DIVISIONS</span>
                      <span aria-hidden="true" className="text-white/25">·</span>
                      <span className="font-data text-xs text-slate-400">ESTABLISHED 2006</span>
                    </div>
                    <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-semibold text-white tracking-tight">
                      Explore Ola Continental Divisions
                    </h2>
                    <p className="mt-3 text-sm text-slate-300 leading-relaxed font-light">
                      Under the leadership of Engineer Samuel Aleji, Ola Continental delivers certified real estate brokerage and turnkey building construction across Ogbomoso and Lagos. Explore each dedicated division below.
                    </p>
                  </div>

                  <div className="flex items-center gap-3 shrink-0">
                    <button
                      onClick={() => navigateTo('properties')}
                      className="px-5 py-2.5 text-xs font-semibold text-white bg-[#0e1522] hover:bg-[#162033] border border-white/15 hover:border-[#d4af37]/50 rounded-xl transition-all flex items-center gap-2 cursor-pointer"
                    >
                      <span>Browse All Listings</span>
                      <ArrowRight className="w-3.5 h-3.5 text-[#d4af37]" />
                    </button>
                  </div>
                </div>

                {/* Grid of 6 Luxury Portal Cards in Obsidian Glass */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
                  {/* Portal Card 1: About Us */}
                  <div
                    onClick={() => navigateTo('about')}
                    className="group bg-[#0e1522]/90 backdrop-blur-xl border border-white/10 hover:border-[#d4af37]/50 rounded-2xl overflow-hidden transition-all duration-300 hover:-translate-y-1 hover:shadow-2xl hover:shadow-black/60 cursor-pointer flex flex-col justify-between"
                  >
                    <div>
                      <div className="relative aspect-[16/10] bg-[#090e17] overflow-hidden">
                        <img
                          src="/assets/aistudio/910713664_1455940486721545_188622865862031933_n_c003821d.jpg"
                          alt="Ola Continental Corporate Headquarters Building"
                          loading="lazy"
                          decoding="async"
                          className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-700"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-[#0e1522] via-transparent to-black/20" />
                      </div>
                      <div className="p-7 pt-5">
                        <div className="flex items-center justify-between mb-3">
                          <span className="text-[11px] font-semibold tracking-[0.15em] uppercase text-[#d4af37]">
                            Since 2006 · CAC BN: 3189204
                          </span>
                          <Award className="w-4 h-4 text-[#d4af37] group-hover:scale-110 transition-transform" />
                        </div>
                        <h3 className="font-display text-2xl font-semibold text-white group-hover:text-[#e5c158] transition-colors mb-2.5">
                          About Us
                        </h3>
                        <p className="text-xs text-slate-300 leading-relaxed line-clamp-3 font-light">
                          Discover our 19-year legacy under Engineer Samuel Aleji, established in 2006. Learn about his civil engineering discipline, 180+ completed homes, 45+ student hostels, and executive leadership.
                        </p>
                      </div>
                    </div>
                    <div className="px-7 pb-6 pt-4 border-t border-white/10 flex items-center justify-between text-xs font-semibold text-[#d4af37] group-hover:text-[#e5c158] transition-colors">
                      <span>Read About Us &amp; Our 19-Year Story</span>
                      <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                    </div>
                  </div>

                  {/* Portal Card 2: Constructions (Ongoing & Finished Properties) */}
                  <div
                    onClick={() => navigateTo('constructions')}
                    className="group bg-[#0e1522]/90 backdrop-blur-xl border border-white/10 hover:border-[#d4af37]/50 rounded-2xl overflow-hidden transition-all duration-300 hover:-translate-y-1 hover:shadow-2xl hover:shadow-black/60 cursor-pointer flex flex-col justify-between"
                  >
                    <div>
                      <div className="relative aspect-[16/10] bg-[#090e17] overflow-hidden">
                        <img
                          src="/assets/aistudio/Real_Estate_flyer_design_background_a74e8250.jpg"
                          alt="Finished Contemporary Luxury Duplex by Ola Continental"
                          loading="lazy"
                          decoding="async"
                          className="w-full h-full object-cover object-[50%_60%] group-hover:scale-105 transition-transform duration-700"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-[#0e1522] via-transparent to-black/20" />
                      </div>
                      <div className="p-7 pt-5">
                        <div className="flex items-center justify-between mb-3">
                          <span className="text-[11px] font-semibold tracking-[0.15em] uppercase text-[#34d399]">
                            Ongoing &amp; Finished Works
                          </span>
                          <HardHat className="w-4 h-4 text-[#34d399] group-hover:scale-110 transition-transform" />
                        </div>
                        <h3 className="font-display text-2xl font-semibold text-white group-hover:text-[#e5c158] transition-colors mb-2.5">
                          Constructions &amp; Finished Properties
                        </h3>
                        <p className="text-xs text-slate-300 leading-relaxed line-clamp-3 font-light">
                          Inspect active building sites currently worked on alongside completed turnkey duplexes, student hostels, industrial weighbridges, and corporate estates.
                        </p>
                      </div>
                    </div>
                    <div className="px-7 pb-6 pt-4 border-t border-white/10 flex items-center justify-between text-xs font-semibold text-[#d4af37] group-hover:text-[#e5c158] transition-colors">
                      <span>Open Constructions Portfolio</span>
                      <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                    </div>
                  </div>

                  {/* Portal Card 3: Verified Properties Repository */}
                  <div
                    onClick={() => navigateTo('properties')}
                    className="group bg-[#0e1522]/90 backdrop-blur-xl border border-white/10 hover:border-[#d4af37]/50 rounded-2xl overflow-hidden transition-all duration-300 hover:-translate-y-1 hover:shadow-2xl hover:shadow-black/60 cursor-pointer flex flex-col justify-between"
                  >
                    <div>
                      <div className="relative aspect-[16/10] bg-[#090e17] overflow-hidden">
                        <img
                          src="/assets/aistudio/907264287466848862_5d01df1c.jpg"
                          alt="Modern Executive Residence — Verified Properties Repository"
                          loading="lazy"
                          decoding="async"
                          className="w-full h-full object-cover object-[50%_65%] group-hover:scale-105 transition-transform duration-700"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-[#0e1522] via-transparent to-black/20" />
                      </div>
                      <div className="p-7 pt-5">
                        <div className="flex items-center justify-between mb-3">
                          <span className="text-[11px] font-semibold tracking-[0.15em] uppercase text-[#d4af37]">
                            {allProperties.length}+ Verified Listings
                          </span>
                          <Building2 className="w-4 h-4 text-[#d4af37] group-hover:scale-110 transition-transform" />
                        </div>
                        <h3 className="font-display text-2xl font-semibold text-white group-hover:text-[#e5c158] transition-colors mb-2.5">
                          Verified Properties Repository
                        </h3>
                        <p className="text-xs text-slate-300 leading-relaxed line-clamp-3 font-light">
                          Explore active student hostels, modern bungalows, executive duplexes, commercial land, and fertile farms across Ogbomoso and Lagos corridors with live GPS beacon coordinates.
                        </p>
                      </div>
                    </div>
                    <div className="px-7 pb-6 pt-4 border-t border-white/10 flex items-center justify-between text-xs font-semibold text-[#d4af37] group-hover:text-[#e5c158] transition-colors">
                      <span>Open Properties Page</span>
                      <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                    </div>
                  </div>

                  {/* Portal Card 4: Operating Corridors & Zones */}
                  <div
                    onClick={() => navigateTo('corridors')}
                    className="group bg-[#0e1522]/90 backdrop-blur-xl border border-white/10 hover:border-[#d4af37]/50 rounded-2xl overflow-hidden transition-all duration-300 hover:-translate-y-1 hover:shadow-2xl hover:shadow-black/60 cursor-pointer flex flex-col justify-between"
                  >
                    <div>
                      <div className="relative aspect-[16/10] bg-[#090e17] overflow-hidden">
                        <img
                          src="/assets/aistudio/IMG-20261031-WA0097_f6d3f6dd.jpg"
                          alt="Operating Corridors in Ogbomoso and Lagos"
                          loading="lazy"
                          decoding="async"
                          className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-700"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-[#0e1522] via-transparent to-black/20" />
                      </div>
                      <div className="p-7 pt-5">
                        <div className="flex items-center justify-between mb-3">
                          <span className="text-[11px] font-semibold tracking-[0.15em] uppercase text-[#d4af37]">
                            Ogbomoso &amp; Lagos
                          </span>
                          <MapPin className="w-4 h-4 text-[#d4af37] group-hover:scale-110 transition-transform" />
                        </div>
                        <h3 className="font-display text-2xl font-semibold text-white group-hover:text-[#e5c158] transition-colors mb-2.5">
                          Operating Corridors &amp; Zones
                        </h3>
                        <p className="text-xs text-slate-300 leading-relaxed line-clamp-3 font-light">
                          Strategic geospatial zoning across LAUTECH Hospital quarters, Under-G student rentals, Adenike, Aroje Industrial Highway, Takie, and Mushin Commercial District.
                        </p>
                      </div>
                    </div>
                    <div className="px-7 pb-6 pt-4 border-t border-white/10 flex items-center justify-between text-xs font-semibold text-[#d4af37] group-hover:text-[#e5c158] transition-colors">
                      <span>Explore Corridors</span>
                      <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                    </div>
                  </div>

                  {/* Portal Card 5: Client Sign Up & Ask Ola AI Access */}
                  <div
                    onClick={() => navigateTo('customer-login')}
                    className="group bg-[#0e1522]/90 backdrop-blur-xl border border-white/10 hover:border-[#d4af37]/50 rounded-2xl overflow-hidden transition-all duration-300 hover:-translate-y-1 hover:shadow-2xl hover:shadow-black/60 cursor-pointer flex flex-col justify-between"
                  >
                    <div>
                      <div className="relative aspect-[16/10] bg-[#090e17] overflow-hidden">
                        <img
                          src="/assets/aistudio/907264287466848862_5d01df1c.jpg"
                          alt="Client Property Consultation & Ask Ola AI Portal"
                          loading="lazy"
                          decoding="async"
                          className="w-full h-full object-cover object-[50%_65%] group-hover:scale-105 transition-transform duration-700"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-[#0e1522] via-transparent to-black/20" />
                      </div>
                      <div className="p-7 pt-5">
                        <div className="flex items-center justify-between mb-3">
                          <span className="text-[11px] font-semibold tracking-[0.15em] uppercase text-[#e5c158]">
                            Nigeria &amp; Diaspora Access
                          </span>
                          <UserCheck className="w-4 h-4 text-[#e5c158] group-hover:scale-110 transition-transform" />
                        </div>
                        <h3 className="font-display text-2xl font-semibold text-white group-hover:text-[#e5c158] transition-colors mb-2.5">
                          Customer Sign Up &amp; Ask Ola AI
                        </h3>
                        <p className="text-xs text-slate-300 leading-relaxed line-clamp-3 font-light">
                          Register with your Full Name, Phone, Email, and WhatsApp Number to unlock personalized Ola AI real estate and construction guidance across Nigeria and abroad.
                        </p>
                      </div>
                    </div>
                    <div className="px-7 pb-6 pt-4 border-t border-white/10 flex items-center justify-between text-xs font-semibold text-[#d4af37] group-hover:text-[#e5c158] transition-colors">
                      <span>Sign Up or Access Portal</span>
                      <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                    </div>
                  </div>

                  {/* Portal Card 6: Real Estate & Civil Engineering Blogs */}
                  <div
                    onClick={() => navigateTo('blogs')}
                    className="group bg-[#0e1522]/90 backdrop-blur-xl border border-white/10 hover:border-[#d4af37]/50 rounded-2xl overflow-hidden transition-all duration-300 hover:-translate-y-1 hover:shadow-2xl hover:shadow-black/60 cursor-pointer flex flex-col justify-between"
                  >
                    <div>
                      <div className="relative aspect-[16/10] bg-[#090e17] overflow-hidden">
                        <img
                          src="/assets/aistudio/IMG-20261031-WA0089_fc7755dc.jpg"
                          alt="Real Estate & Civil Engineering Field Journal"
                          loading="lazy"
                          decoding="async"
                          className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-700"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-[#0e1522] via-transparent to-black/20" />
                      </div>
                      <div className="p-7 pt-5">
                        <div className="flex items-center justify-between mb-3">
                          <span className="text-[11px] font-semibold tracking-[0.15em] uppercase text-[#d4af37] flex items-center gap-1.5">
                            <BookOpen className="w-3.5 h-3.5" />
                            <span>Field Journal</span>
                          </span>
                          <span className="text-[11px] text-slate-400 font-data uppercase tracking-wider">Articles</span>
                        </div>
                        <h3 className="font-display text-2xl font-semibold text-white group-hover:text-[#e5c158] transition-colors mb-2.5">
                          Real Estate &amp; Construction Blogs
                        </h3>
                        <p className="text-xs text-slate-300 leading-relaxed line-clamp-3 font-light">
                          Technical guides written by Engineer Samuel Aleji covering Oyo State cadastral charting, LAUTECH student hostel ROI, BS 8110 structural standards, and remote diaspora building protocols.
                        </p>
                      </div>
                    </div>
                    <div className="px-7 pb-6 pt-4 border-t border-white/10 flex items-center justify-between text-xs font-semibold text-[#d4af37] group-hover:text-[#e5c158] transition-colors">
                      <span>Read Editorial Blogs</span>
                      <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                    </div>
                  </div>
                </div>

                {/* Private Consultation & Direct Desk Callout Strip */}
                <div className="mt-14 bg-[#0e1522]/92 backdrop-blur-xl border border-[#d4af37]/30 rounded-2xl p-8 flex flex-col md:flex-row items-center justify-between gap-6 shadow-2xl">
                  <div className="space-y-2 text-center md:text-left">
                    <div className="flex justify-center md:justify-start mb-1">
                      <OlaLogoMark variant="navbar" />
                    </div>
                    <div className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#d4af37] flex items-center gap-2 justify-center md:justify-start">
                      <HardHat className="w-3.5 h-3.5 text-[#34d399]" />
                      <span>Real Estate &amp; Civil Construction Desk</span>
                    </div>
                    <h4 className="font-display text-2xl font-semibold text-white">
                      Need Custom Building Works or Verified Land Acquisition?
                    </h4>
                    <p className="text-xs text-slate-300 max-w-xl font-light leading-relaxed">
                      Reach Engineer Samuel Aleji directly for structural engineering consultations, student hostel developments, or dedicated diaspora inspection reports.
                    </p>
                  </div>
                  <div className="flex flex-wrap items-center justify-center gap-3 shrink-0">
                    <button
                      onClick={() => navigateTo('constructions')}
                      className="px-5 py-2.5 text-xs font-semibold text-[#090e17] bg-[#d4af37] hover:bg-[#e5c158] rounded-xl transition-colors cursor-pointer flex items-center gap-1.5 shadow-lg shadow-[#d4af37]/15"
                    >
                      <HardHat className="w-3.5 h-3.5" />
                      <span>Explore Constructions</span>
                    </button>
                    <button
                      onClick={() => setIsChatOpen(true)}
                      className="px-4 py-2.5 text-xs font-semibold text-slate-200 bg-[#090e17] hover:bg-[#162033] border border-white/15 hover:border-[#d4af37]/50 rounded-xl transition-colors cursor-pointer flex items-center gap-1.5"
                    >
                      <Sparkles className="w-3.5 h-3.5 text-[#d4af37]" />
                      <span>Ask Ola AI</span>
                    </button>
                    <a
                      href="https://wa.me/2348033848107?text=Hello%20Engineer%20Samuel%20Aleji,%20I%20am%20inquiring%20about%20Ola%20Continental%20Properties%20and%20Construction"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="px-4 py-2.5 text-xs font-semibold text-[#34d399] bg-[#090e17] border border-[#34d399]/35 hover:border-[#34d399] rounded-xl transition-colors flex items-center gap-2"
                    >
                      <Phone className="w-3.5 h-3.5" />
                      <span>WhatsApp: 0803 384 8107</span>
                    </a>
                  </div>
                </div>
              </section>

              {/* Dedicated Homepage Blog Section */}
              <BlogsSection
                variant="homepage"
                onOpenViewing={() => handleBookViewing(null)}
                onOpenChat={() => setIsChatOpen(true)}
                onNavigateProperties={() => navigateTo('properties')}
                onViewAllBlogs={() => navigateTo('blogs')}
              />
            </div>
          </div>
        )}

        {/* =========================================================================
            VIEW 2: DEDICATED ABOUT PAGE (Royal Blue & Light Blue Theme)
            Deep biographical chronicle of Engr. Samuel Aleji, building & construction
            division, dual portraits, and animated reel collage.
           ========================================================================= */}
        <Suspense fallback={<PageLoader />}>
        {currentPage === 'about' && (
          <div className="min-h-[80vh] bg-[#090e17]">
            {/* Dedicated Page Breadcrumb Banner */}
            <div className="bg-[#0e1522] border-b border-white/10 py-4 px-4 sm:px-6 lg:px-8">
              <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-4">
                <div className="flex items-center gap-2 text-xs sm:text-sm text-slate-300">
                  <button
                    onClick={() => navigateTo('home')}
                    className="hover:text-[#e5c158] transition-colors flex items-center gap-1.5 cursor-pointer font-semibold text-white"
                  >
                    <ArrowLeft className="w-4 h-4 text-[#d4af37]" />
                    <span>Homepage</span>
                  </button>
                  <span className="text-white/25">/</span>
                  <span className="text-[#d4af37] font-semibold">About Us · Ola Continental &amp; Engineer Samuel Aleji Profile</span>
                </div>

                <div className="flex items-center gap-3">
                  <button
                    onClick={() => navigateTo('constructions')}
                    className="text-xs font-medium text-slate-300 hover:text-[#e5c158] transition-colors cursor-pointer"
                  >
                    Constructions Portfolio →
                  </button>
                </div>
              </div>
            </div>

            {/* Standalone About Section */}
            <AboutSection
              onOpenViewing={() => handleBookViewing(null)}
              onOpenChat={() => setIsChatOpen(true)}
            />
          </div>
        )}

        {/* =========================================================================
            VIEW 3: DEDICATED PROPERTIES PAGE
           ========================================================================= */}
        {currentPage === 'properties' && (
          <div className="min-h-[80vh] bg-[#090e17]">
            {/* Dedicated Page Breadcrumb Banner */}
            <div className="bg-[#0e1522] border-b border-white/10 py-4 px-4 sm:px-6 lg:px-8">
              <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-4">
                <div className="flex items-center gap-2 text-xs sm:text-sm text-slate-300">
                  <button
                    onClick={() => navigateTo('home')}
                    className="hover:text-[#e5c158] transition-colors flex items-center gap-1.5 cursor-pointer font-semibold text-white"
                  >
                    <ArrowLeft className="w-4 h-4 text-[#d4af37]" />
                    <span>Homepage</span>
                  </button>
                  <span className="text-white/25">/</span>
                  <span className="text-[#d4af37] font-semibold">Verified Properties Repository</span>
                </div>

                <div className="flex items-center gap-3">
                  <button
                    onClick={() => setIsMatcherOpen(true)}
                    className="px-3.5 py-1.5 text-xs font-semibold text-white bg-[#090e17] hover:bg-[#162033] border border-[#d4af37]/40 rounded-lg transition-colors flex items-center gap-1.5 cursor-pointer"
                  >
                    <Sparkles className="w-3.5 h-3.5 text-[#d4af37]" />
                    <span>7-Step Matcher</span>
                  </button>
                </div>
              </div>
            </div>

            <section className="py-12 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-8">
                <div className="max-w-2xl">
                  <div className="mb-4">
                    <OlaLogoMark variant="section" />
                  </div>
                  <div className="text-[11px] font-semibold tracking-[0.18em] uppercase text-[#d4af37] mb-2 flex items-center gap-2">
                    <span>VERIFIED PROPERTY REPOSITORY</span>
                    <span aria-hidden="true" className="text-white/25">·</span>
                    <span className="font-data text-xs text-slate-400">OGBOMOSO &amp; LAGOS</span>
                  </div>
                  <h1 className="font-display text-3xl sm:text-4xl md:text-5xl font-semibold text-white tracking-tight">
                    Current Verified Portfolio
                  </h1>
                  <p className="mt-3 text-sm text-slate-300 leading-relaxed font-light">
                    Every listing is backed by actual survey beacon coordinates, physical ground walkthrough records, civil construction durability, and verifiable root-of-title documentation.
                  </p>
                </div>

                <div className="flex items-center gap-3">
                  <button
                    onClick={() => handleBookViewing(null)}
                    className="px-5 py-2.5 text-xs font-semibold text-[#090e17] bg-[#d4af37] hover:bg-[#e5c158] rounded-xl transition-colors cursor-pointer shadow-lg shadow-[#d4af37]/15"
                  >
                    Schedule Field Inspection
                  </button>
                </div>
              </div>

              {/* Interactive Search & Filter Controls */}
              <SearchFilterBar
                selectedPurpose={selectedPurpose}
                onSelectPurpose={setSelectedPurpose}
                selectedType={selectedType}
                onSelectType={setSelectedType}
                selectedCorridor={selectedCorridor}
                onSelectCorridor={setSelectedCorridor}
                searchQuery={searchQuery}
                onSearchChange={setSearchQuery}
                onReset={handleResetFilters}
                onOpenMatcher={() => setIsMatcherOpen(true)}
                totalResults={filteredProperties.length}
              />

              {/* Property Cards Grid */}
              {filteredProperties.length > 0 ? (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
                  {filteredProperties.map((property) => (
                    <PropertyCard
                      key={property.id}
                      property={property}
                      onSelect={(p) => setSelectedPropertyForDetail(p)}
                      onBookViewing={(p) => handleBookViewing(p)}
                      isCompared={comparedProperties.some((cp) => cp.id === property.id)}
                      onToggleCompare={handleToggleCompare}
                    />
                  ))}
                </div>
              ) : (
                <div className="p-12 text-center bg-[#0e1522] border border-white/10 rounded-2xl space-y-4 shadow-xl">
                  <Building2 className="w-12 h-12 text-[#d4af37]/60 mx-auto" />
                  <h3 className="font-display text-xl font-semibold text-white">No Properties Match This Exact Filter</h3>
                  <p className="text-xs text-slate-300 max-w-md mx-auto font-light">
                    We adhere strictly to real properties and do not invent placeholder records. Adjust your category, purpose, or corridor filters to review other verified holdings.
                  </p>
                  <div className="pt-2 flex justify-center gap-3">
                    <button
                      onClick={handleResetFilters}
                      className="px-4 py-2 bg-[#090e17] hover:bg-[#162033] text-xs font-semibold text-white rounded-lg border border-white/15 cursor-pointer"
                    >
                      Reset Filters
                    </button>
                    <button
                      onClick={() => setIsMatcherOpen(true)}
                      className="px-4 py-2 bg-[#d4af37] hover:bg-[#e5c158] text-xs font-semibold text-[#090e17] rounded-lg cursor-pointer"
                    >
                      Request Off-Market Search
                    </button>
                  </div>
                </div>
              )}

              {/* DEDICATED BUILDING & CONSTRUCTION DIVISION ON PROPERTIES PAGE */}
              <BuildingConstructionShowcase
                onOpenViewingModal={() => handleBookViewing(null)}
                onOpenChat={() => setIsChatOpen(true)}
              />
            </section>
          </div>
        )}

        {/* =========================================================================
            VIEW 4: DEDICATED CORRIDORS PAGE (Royal Blue & Light Blue Theme)
           ========================================================================= */}
        {currentPage === 'corridors' && (
          <div className="min-h-[80vh] bg-[#090e17]">
            {/* Dedicated Page Breadcrumb Banner */}
            <div className="bg-[#0e1522] border-b border-white/10 py-4 px-4 sm:px-6 lg:px-8">
              <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-4">
                <div className="flex items-center gap-2 text-xs sm:text-sm text-slate-300">
                  <button
                    onClick={() => navigateTo('home')}
                    className="hover:text-[#e5c158] transition-colors flex items-center gap-1.5 cursor-pointer font-semibold text-white"
                  >
                    <ArrowLeft className="w-4 h-4 text-[#d4af37]" />
                    <span>Homepage</span>
                  </button>
                  <span className="text-white/25">/</span>
                  <span className="text-[#d4af37] font-semibold">Operating Corridors (Ogbomoso &amp; Lagos)</span>
                </div>

                <div className="flex items-center gap-3">
                  <button
                    onClick={() => navigateTo('properties')}
                    className="text-xs font-medium text-slate-300 hover:text-[#e5c158] transition-colors cursor-pointer"
                  >
                    View Properties in Corridors →
                  </button>
                </div>
              </div>
            </div>

            {/* Standalone Operating Corridors Section */}
            <CorridorsSection
              onSelectCorridor={(corridor) => {
                setSelectedCorridor(corridor);
                navigateTo('properties');
              }}
              onOpenViewing={() => handleBookViewing(null)}
            />
          </div>
        )}

        {/* =========================================================================
            VIEW 6: DEDICATED TESTIMONIALS PAGE
           ========================================================================= */}
        {currentPage === 'testimonials' && (
          <div className="min-h-[80vh] bg-[#090e17]">
            {/* Dedicated Page Breadcrumb Banner */}
            <div className="bg-[#0e1522] border-b border-white/10 py-4 px-4 sm:px-6 lg:px-8">
              <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-4">
                <div className="flex items-center gap-2 text-xs sm:text-sm text-slate-300">
                  <button
                    onClick={() => navigateTo('home')}
                    className="hover:text-[#e5c158] transition-colors flex items-center gap-1.5 cursor-pointer font-semibold text-white"
                  >
                    <ArrowLeft className="w-4 h-4 text-[#d4af37]" />
                    <span>Homepage</span>
                  </button>
                  <span className="text-white/25">/</span>
                  <span className="text-[#d4af37] font-semibold">Client Testimonials &amp; Live Field Reviews</span>
                </div>

                <div className="flex items-center gap-3">
                  <button
                    onClick={() => handleBookViewing(null)}
                    className="text-xs font-medium text-slate-300 hover:text-[#e5c158] transition-colors cursor-pointer"
                  >
                    Schedule an Inspection →
                  </button>
                </div>
              </div>
            </div>

            {/* Standalone Client Reviews & Live Testimonial Submission Section */}
            <ReviewsSection />
          </div>
        )}

        {/* =========================================================================
            VIEW 7: DEDICATED CONSTRUCTIONS PAGE
           ========================================================================= */}
        {currentPage === 'constructions' && (
          <div className="min-h-[80vh] bg-[#090e17]">
            {/* Dedicated Page Breadcrumb Banner */}
            <div className="bg-[#0e1522] border-b border-white/10 py-4 px-4 sm:px-6 lg:px-8">
              <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-4">
                <div className="flex items-center gap-2 text-xs sm:text-sm text-slate-300">
                  <button
                    onClick={() => navigateTo('home')}
                    className="hover:text-[#e5c158] transition-colors flex items-center gap-1.5 cursor-pointer font-semibold text-white"
                  >
                    <ArrowLeft className="w-4 h-4 text-[#d4af37]" />
                    <span>Homepage</span>
                  </button>
                  <span className="text-white/25">/</span>
                  <span className="text-[#d4af37] font-semibold">
                    Constructions &amp; Finished Properties Portfolio
                  </span>
                </div>

                <div className="flex items-center gap-3">
                  <a
                    href="https://wa.me/2348033848107?text=Hello%20Engineer%20Samuel%20Aleji,%20I%20am%20inquiring%20about%20Ola%20Continental%20Constructions%20and%20Finished%20Properties"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-xs font-medium text-[#34d399] hover:underline flex items-center gap-1"
                  >
                    <Phone className="w-3.5 h-3.5" />
                    <span>WhatsApp Engr. Samuel Aleji</span>
                  </a>
                </div>
              </div>
            </div>

            {/* Standalone Constructions Section: Ongoing Constructions & Finished Properties */}
            <ConstructionsSection
              onOpenViewing={() => handleBookViewing(null)}
              onOpenChat={() => setIsChatOpen(true)}
              onConnectWithAi={(inquiry) => {
                setActiveContactInquiry(inquiry);
                setIsChatOpen(true);
              }}
            />
          </div>
        )}

        {/* =========================================================================
            VIEW 8: DEDICATED REAL ESTATE & CONSTRUCTION BLOGS PAGE
           ========================================================================= */}
        {currentPage === 'blogs' && (
          <div className="min-h-[80vh] bg-[#090e17]">
            {/* Dedicated Page Breadcrumb Banner */}
            <div className="bg-[#0e1522] border-b border-white/10 py-4 px-4 sm:px-6 lg:px-8">
              <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-4">
                <div className="flex items-center gap-2 text-xs sm:text-sm text-slate-300">
                  <button
                    onClick={() => navigateTo('home')}
                    className="hover:text-[#e5c158] transition-colors flex items-center gap-1.5 cursor-pointer font-semibold text-white"
                  >
                    <ArrowLeft className="w-4 h-4 text-[#d4af37]" />
                    <span>Homepage</span>
                  </button>
                  <span className="text-white/25">/</span>
                  <span className="text-[#d4af37] font-semibold">Real Estate &amp; Civil Engineering Blogs</span>
                </div>

                <div className="flex items-center gap-3">
                  <button
                    onClick={() => navigateTo('properties')}
                    className="text-xs font-medium text-slate-300 hover:text-[#e5c158] transition-colors cursor-pointer"
                  >
                    Browse Properties →
                  </button>
                </div>
              </div>
            </div>

            <BlogsSection
              onOpenViewing={() => handleBookViewing(null)}
              onOpenChat={() => setIsChatOpen(true)}
              onNavigateProperties={() => navigateTo('properties')}
            />
          </div>
        )}

        {/* =========================================================================
            VIEW 9: CUSTOMER LOGIN / SIGN UP SECTION
           ========================================================================= */}
        {currentPage === 'customer-login' && (
          <div className="min-h-[80vh] bg-[#090e17]">
            <div className="bg-[#0e1522] border-b border-white/10 py-4 px-4 sm:px-6 lg:px-8">
              <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-4">
                <div className="flex items-center gap-2 text-xs sm:text-sm text-slate-300">
                  <button
                    onClick={() => navigateTo('home')}
                    className="hover:text-[#e5c158] transition-colors flex items-center gap-1.5 cursor-pointer font-semibold text-white"
                  >
                    <ArrowLeft className="w-4 h-4 text-[#d4af37]" />
                    <span>Homepage</span>
                  </button>
                  <span className="text-white/25">/</span>
                  <span className="text-[#e5c158] font-semibold">Customer Sign Up &amp; Ask Ola AI Access</span>
                </div>
              </div>
            </div>

            <CustomerAuthSection
              customerProfile={customerProfile}
              onCustomerRegistered={(customer) => setCustomerProfile(customer)}
              onCustomerSignOut={handleCustomerSignOut}
              onOpenChat={() => setIsChatOpen(true)}
              onNavigate={navigateTo}
            />
          </div>
        )}

        {/* =========================================================================
            VIEW 10: OWNER ADMIN LOGIN SECTION & REGISTERED CUSTOMERS DIRECTORY
           ========================================================================= */}
        {currentPage === 'admin-login' && (
          <div className="min-h-[80vh] bg-[#090e17]">
            <div className="bg-[#0e1522] border-b border-white/10 py-4 px-4 sm:px-6 lg:px-8">
              <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-4">
                <div className="flex items-center gap-2 text-xs sm:text-sm text-slate-300">
                  <button
                    onClick={() => navigateTo('home')}
                    className="hover:text-[#e5c158] transition-colors flex items-center gap-1.5 cursor-pointer font-semibold text-white"
                  >
                    <ArrowLeft className="w-4 h-4 text-[#d4af37]" />
                    <span>Homepage</span>
                  </button>
                  <span className="text-white/25">/</span>
                  <span className="text-[#d4af37] font-semibold">Real Estate Owner Admin Login &amp; Customer Records</span>
                </div>
              </div>
            </div>

            <AdminSection onNavigate={navigateTo} />
          </div>
        )}
        </Suspense>
      </main>

      {/* Side-by-Side Property Comparison Floating Dock */}
      {comparedProperties.length > 0 && (
        <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-30 bg-[#0e1522]/95 border border-[#d4af37]/40 shadow-2xl rounded-2xl px-5 py-3.5 flex items-center gap-4 text-white backdrop-blur-md">
          <div className="flex items-center gap-2 text-xs font-semibold">
            <Scale className="w-4 h-4 text-[#d4af37]" />
            <span>Comparing {comparedProperties.length} of 3 properties</span>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={() => setIsCompareModalOpen(true)}
              className="px-3.5 py-1.5 text-xs font-semibold bg-[#d4af37] hover:bg-[#e5c158] text-[#090e17] rounded-lg transition-colors cursor-pointer"
            >
              Compare Side-by-Side
            </button>
            <button
              onClick={() => setComparedProperties([])}
              className="p-1.5 hover:bg-white/10 rounded-lg text-white/70 hover:text-white text-xs cursor-pointer"
              title="Clear Comparison"
            >
              Clear
            </button>
          </div>
        </div>
      )}

      {/* Global Interactive Modals & Drawers (Lazy-loaded on demand) */}
      <Suspense fallback={null}>
        {selectedPropertyForDetail && (
          <PropertyDetailModal
            property={selectedPropertyForDetail}
            onClose={() => setSelectedPropertyForDetail(null)}
            onBookViewing={(p) => handleBookViewing(p)}
            isCompared={comparedProperties.some((cp) => cp.id === selectedPropertyForDetail.id)}
            onToggleCompare={handleToggleCompare}
          />
        )}

        {isCompareModalOpen && (
          <PropertyCompareModal
            properties={comparedProperties}
            onClose={() => setIsCompareModalOpen(false)}
            onRemove={(propertyId: string) => {
              setComparedProperties((prev) => prev.filter((p) => p.id !== propertyId));
            }}
            onSelectProperty={(p) => setSelectedPropertyForDetail(p)}
            onBookViewing={(p) => handleBookViewing(p)}
          />
        )}

        {isMatcherOpen && (
          <PropertyMatcherModal
            onClose={() => setIsMatcherOpen(false)}
            onSelectProperty={(p) => setSelectedPropertyForDetail(p)}
            onBookViewing={(p) => handleBookViewing(p)}
          />
        )}

        {isViewingModalOpen && (
          <ScheduleViewingModal
            property={targetPropertyForViewing}
            onClose={() => {
              setIsViewingModalOpen(false);
              setTargetPropertyForViewing(null);
            }}
          />
        )}

        {isEducationOpen && (
          <BuyerEducationModal
            onClose={() => setIsEducationOpen(false)}
            onOpenViewing={() => handleBookViewing(null)}
          />
        )}

        {isVaultOpen && (
          <DocumentVaultModal
            onClose={() => setIsVaultOpen(false)}
            onOpenViewing={() => handleBookViewing(null)}
          />
        )}

        {isAdminOpen && (
          <AdminDashboardModal onClose={() => setIsAdminOpen(false)} />
        )}

        {/* Ola AI Concierge Drawer */}
        {isChatOpen && (
          <AiAssistantDrawer
            onClose={() => setIsChatOpen(false)}
            onOpenViewing={() => handleBookViewing(null)}
            initialInquiry={activeContactInquiry}
            customerProfile={customerProfile}
            onCustomerRegistered={(customer) => setCustomerProfile(customer)}
            onOpenCustomerLoginPage={() => navigateTo('customer-login')}
          />
        )}
      </Suspense>

      {/* Floating Action Trigger for Ola AI */}
      <div className="fixed bottom-6 right-6 z-30">
        <button
          onClick={() => setIsChatOpen(true)}
          className="group flex items-center gap-2.5 px-4 py-3 bg-[#0e1522]/95 hover:bg-[#d4af37] text-[#e5c158] hover:text-[#090e17] rounded-full shadow-2xl transition-all duration-300 hover:scale-105 border border-[#d4af37]/50 backdrop-blur-md cursor-pointer"
          aria-label="Open Ola AI Concierge"
        >
          <Sparkles className="w-4 h-4 group-hover:rotate-12 transition-transform" />
          <span className="font-semibold text-xs pr-1">Ask Ola AI</span>
        </button>
      </div>

      {/* Comprehensive Corporate Footer with Centralized Bottom Testimonials */}
      <Footer onNavigate={navigateTo} />
    </div>
  );
}
