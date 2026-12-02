import React, { useState } from 'react';
import {
  ArrowRight,
  HardHat,
  ShieldCheck,
  FileText,
  BookOpen,
  Calendar,
  Compass,
  CheckCircle2,
  Building2,
} from 'lucide-react';

interface EngineeringDeliverySectionProps {
  onOpenConstructions: () => void;
  onOpenAbout: () => void;
  onOpenViewing: () => void;
  onOpenVault: () => void;
  onOpenEducation: () => void;
}

const ACQUISITION_STEPS = [
  {
    step: '01',
    title: 'Beacon & Boundary Extraction',
    detail:
      'Physical reconnaissance of parcel beacons using calibrated GPS coordinates to establish exact dimensions and zero boundary encroachment.',
  },
  {
    step: '02',
    title: 'Ministry Cadastral Charting',
    detail:
      'Independent plotting against Oyo State and Lagos State survey records to confirm zero government acquisition, forest reserve, or highway setback overlap.',
  },
  {
    step: '03',
    title: 'Root-of-Title & Lineage Search',
    detail:
      'Verification of Registered Survey plans, Deed of Assignment, Gazette, and Baale or family lineage consent prior to any capital commitment.',
  },
  {
    step: '04',
    title: 'Physical or Live 4K Walkthrough',
    detail:
      'Scheduled Tuesday on-site ground inspections behind LAUTECH Teaching Hospital or real-time unedited WhatsApp video verification for diaspora clients.',
  },
];

const CONSTRUCTION_PHASES = [
  {
    step: '01',
    title: 'Geotechnical & Substructure',
    detail:
      'Site clearing, deep trench excavation, soil bearing checks (>250 kPa), concrete blinding, and high-yield rebar footing cages.',
  },
  {
    step: '02',
    title: 'Superstructure & Deck Casting',
    detail:
      '9-inch vibrated solid sandcrete masonry, BS 8110 columns, lintels, and suspended slab concrete pours inspected prior to shutter striking.',
  },
  {
    step: '03',
    title: 'Roof Trusses & Weatherproofing',
    detail:
      'Anti-termite treated hardwood king-post roof framing, wind-uplift bracing, concealed parapet drainage, and stone-coated aluminum tiles.',
  },
  {
    step: '04',
    title: 'MEP Systems, POP & Cladding',
    detail:
      'Flame-retardant electrical conduits, motorized borehole plumbing, multi-tier recessed POP ceilings, tempered glass balconies, and interlocking paving.',
  },
  {
    step: '05',
    title: 'As-Built Ledger & Key Handover',
    detail:
      'Complete quality punch-list sign-off, milestone cost accountability report, and formal physical key handover to local or diaspora owners.',
  },
];

export const EngineeringDeliverySection: React.FC<EngineeringDeliverySectionProps> = ({
  onOpenConstructions,
  onOpenAbout,
  onOpenViewing,
  onOpenVault,
  onOpenEducation,
}) => {
  const [protocolTab, setProtocolTab] = useState<'acquisition' | 'construction'>('acquisition');
  const activeSteps = protocolTab === 'acquisition' ? ACQUISITION_STEPS : CONSTRUCTION_PHASES;

  return (
    <section className="py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 border-t border-white/10">
      {/* Header Row */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
        <div className="max-w-2xl">
          <div className="text-[11px] font-semibold tracking-[0.18em] uppercase text-[#d4af37] mb-2">
            CIVIL ENGINEERING &amp; TURNKEY CONSTRUCTION
          </div>
          <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-semibold text-white tracking-tight text-balance">
            Built to BS 8110 Structural Standards
          </h2>
          <p className="mt-3 text-sm text-slate-300 leading-relaxed font-light">
            Unlike conventional real estate agencies, Ola Continental engineers, constructs, and certifies every development in-house—from deep foundation trenches to contemporary luxury handovers.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3 shrink-0">
          <button
            onClick={onOpenConstructions}
            className="px-5 py-2.5 text-xs font-semibold text-[#090e17] bg-[#d4af37] hover:bg-[#e5c158] rounded-xl transition-all flex items-center gap-2 cursor-pointer shadow-lg shadow-[#d4af37]/15"
          >
            <HardHat className="w-3.5 h-3.5" />
            <span>Explore Constructions Portfolio</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* Asymmetric Engineering Proof Bento Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 mb-14">
        {/* Marquee Feature Build Card (Left 7 cols) */}
        <div
          onClick={onOpenConstructions}
          className="lg:col-span-7 group bg-[#0e1522]/90 backdrop-blur-xl border border-white/10 hover:border-[#d4af37]/50 rounded-2xl overflow-hidden cursor-pointer transition-all duration-300 flex flex-col justify-between"
        >
          <div className="relative aspect-[16/10] bg-[#090e17] overflow-hidden">
            <img
              src="/assets/aistudio/Real_Estate_flyer_design_background_a74e8250.jpg"
              alt="Finished Contemporary Luxury Duplex engineered by Ola Continental"
              loading="lazy"
              decoding="async"
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover object-[50%_58%] group-hover:scale-105 transition-transform duration-700"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#0e1522] via-black/25 to-transparent" />
            <div className="absolute bottom-5 left-6 right-6 flex flex-wrap items-end justify-between gap-4">
              <div>
                <div className="text-[11px] font-semibold tracking-[0.16em] uppercase text-[#e5c158] mb-1">
                  01. Turnkey Residential Estates · 180+ Delivered
                </div>
                <h3 className="font-display text-2xl sm:text-3xl font-semibold text-white">
                  Executive Duplexes &amp; Contemporary Bungalows
                </h3>
              </div>
              <span className="text-xs font-semibold text-[#d4af37] inline-flex items-center gap-1 group-hover:translate-x-1 transition-transform">
                <span>Inspect Builds</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </span>
            </div>
          </div>
          <div className="p-6 sm:px-7 grid grid-cols-1 sm:grid-cols-3 gap-4 border-t border-white/10 text-xs">
            <div>
              <div className="font-data font-semibold text-white">BS 8110</div>
              <div className="text-slate-400 mt-0.5">Reinforced Structural Code</div>
            </div>
            <div>
              <div className="font-data font-semibold text-[#e5c158]">45+ Hostels</div>
              <div className="text-slate-400 mt-0.5">LAUTECH &amp; Under-G Zones</div>
            </div>
            <div>
              <div className="font-data font-semibold text-white">Turnkey</div>
              <div className="text-slate-400 mt-0.5">Architectural Design to Key</div>
            </div>
          </div>
        </div>

        {/* Right 5 cols: Stacked Civil Substructure + Industrial Weighbridge Proof Cards */}
        <div className="lg:col-span-5 flex flex-col gap-6">
          <div
            onClick={onOpenConstructions}
            className="flex-1 group bg-[#0e1522]/90 backdrop-blur-xl border border-white/10 hover:border-[#d4af37]/50 rounded-2xl overflow-hidden cursor-pointer transition-all duration-300 grid grid-cols-1 sm:grid-cols-5"
          >
            <div className="sm:col-span-2 relative min-h-[160px] bg-[#090e17] overflow-hidden">
              <img
                src="/assets/aistudio/IMG-20261031-WA0099_65c15e31.jpg"
                alt="Reinforced concrete retaining wall and steel rebar shuttering"
                loading="lazy"
                decoding="async"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
              />
            </div>
            <div className="sm:col-span-3 p-5 flex flex-col justify-between">
              <div>
                <div className="text-[11px] font-semibold tracking-[0.14em] uppercase text-[#34d399] mb-1.5">
                  02. Active Substructures
                </div>
                <h4 className="font-display text-xl font-semibold text-white group-hover:text-[#e5c158] transition-colors">
                  Deep Foundations &amp; Rebar Framing
                </h4>
                <p className="mt-2 text-xs text-slate-300 leading-relaxed font-light">
                  T16/T20 high-tensile steel reinforcement, marine-board retaining shuttering, and C25/30 concrete mix pours supervised live on site.
                </p>
              </div>
              <div className="mt-4 text-[11px] font-semibold text-[#d4af37] inline-flex items-center gap-1">
                <span>View Ongoing Sites</span>
                <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
              </div>
            </div>
          </div>

          <div
            onClick={onOpenConstructions}
            className="flex-1 group bg-[#0e1522]/90 backdrop-blur-xl border border-white/10 hover:border-[#d4af37]/50 rounded-2xl overflow-hidden cursor-pointer transition-all duration-300 grid grid-cols-1 sm:grid-cols-5"
          >
            <div className="sm:col-span-2 relative min-h-[160px] bg-[#090e17] overflow-hidden">
              <img
                src="/assets/aistudio/IMG-20261031-WA0094_c444fb16.jpg"
                alt="Calibrated 60-Tonne Industrial Weighbridge Station built by Ola Continental"
                loading="lazy"
                decoding="async"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
              />
            </div>
            <div className="sm:col-span-3 p-5 flex flex-col justify-between">
              <div>
                <div className="text-[11px] font-semibold tracking-[0.14em] uppercase text-[#d4af37] mb-1.5">
                  03. Industrial &amp; Commercial
                </div>
                <h4 className="font-display text-xl font-semibold text-white group-hover:text-[#e5c158] transition-colors">
                  Weighbridges, Plants &amp; Reservoirs
                </h4>
                <p className="mt-2 text-xs text-slate-300 leading-relaxed font-light">
                  Turnkey 60-tonne heavy truck weighbridges, Grade 50 structural steel gantries, and agro-industrial processing complexes across Oyo State.
                </p>
              </div>
              <div className="mt-4 text-[11px] font-semibold text-[#d4af37] inline-flex items-center gap-1">
                <span>Explore Industrial Works</span>
                <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Delivery Protocol + Principal Leadership Split */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
        {/* Left 7 cols: Interactive Acquisition vs Turnkey Construction Protocol */}
        <div className="lg:col-span-7 bg-[#0e1522]/90 backdrop-blur-xl border border-white/10 rounded-2xl p-6 sm:p-8 flex flex-col justify-between">
          <div>
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-white/10">
              <div>
                <div className="text-[11px] font-semibold tracking-[0.16em] uppercase text-[#d4af37]">
                  TRANSPARENT CLIENT GOVERNANCE
                </div>
                <h3 className="font-display text-2xl sm:text-3xl font-semibold text-white mt-1">
                  How We Protect Every Capital Commitment
                </h3>
              </div>

              {/* Segmented Protocol Switch */}
              <div className="inline-flex items-center p-1 bg-[#090e17] border border-white/10 rounded-xl shrink-0 self-start sm:self-auto">
                <button
                  type="button"
                  onClick={() => setProtocolTab('acquisition')}
                  className={`px-3.5 py-2 text-xs font-semibold rounded-lg transition-colors cursor-pointer whitespace-nowrap ${
                    protocolTab === 'acquisition'
                      ? 'bg-[#d4af37] text-[#090e17]'
                      : 'text-slate-300 hover:text-white'
                  }`}
                >
                  Land Acquisition
                </button>
                <button
                  type="button"
                  onClick={() => setProtocolTab('construction')}
                  className={`px-3.5 py-2 text-xs font-semibold rounded-lg transition-colors cursor-pointer whitespace-nowrap ${
                    protocolTab === 'construction'
                      ? 'bg-[#d4af37] text-[#090e17]'
                      : 'text-slate-300 hover:text-white'
                  }`}
                >
                  Turnkey Build
                </button>
              </div>
            </div>

            {/* Step Grid */}
            <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-5">
              {activeSteps.map((item) => (
                <div
                  key={item.step}
                  className="p-4 rounded-xl bg-[#090e17]/80 border border-white/10 flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between mb-2">
                      <span className="font-data text-xs font-semibold text-[#d4af37]">
                        Step {item.step}
                      </span>
                      <CheckCircle2 className="w-4 h-4 text-[#34d399]" />
                    </div>
                    <h4 className="font-semibold text-sm text-white">{item.title}</h4>
                    <p className="mt-1.5 text-xs text-slate-300 leading-relaxed font-light">
                      {item.detail}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Buyer Resources Strip */}
          <div className="mt-7 pt-6 border-t border-white/10 flex flex-wrap items-center justify-between gap-3">
            <div className="text-xs text-slate-400">
              Client Due Diligence Tools · Oyo &amp; Lagos Jurisdictions
            </div>
            <div className="flex flex-wrap items-center gap-2.5">
              <button
                type="button"
                onClick={onOpenVault}
                className="px-3.5 py-2 text-xs font-semibold text-slate-200 hover:text-white bg-[#090e17] hover:bg-[#162033] border border-white/15 hover:border-[#d4af37]/40 rounded-lg transition-colors inline-flex items-center gap-1.5 cursor-pointer"
              >
                <FileText className="w-3.5 h-3.5 text-[#d4af37]" />
                <span>Document Vault</span>
              </button>
              <button
                type="button"
                onClick={onOpenEducation}
                className="px-3.5 py-2 text-xs font-semibold text-slate-200 hover:text-white bg-[#090e17] hover:bg-[#162033] border border-white/15 hover:border-[#d4af37]/40 rounded-lg transition-colors inline-flex items-center gap-1.5 cursor-pointer"
              >
                <BookOpen className="w-3.5 h-3.5 text-[#d4af37]" />
                <span>Buyer Due Diligence Guide</span>
              </button>
            </div>
          </div>
        </div>

        {/* Right 5 cols: Principal Engineer Leadership Spotlight */}
        <div className="lg:col-span-5 bg-[#0e1522]/90 backdrop-blur-xl border border-[#d4af37]/30 rounded-2xl overflow-hidden flex flex-col justify-between">
          <div className="relative h-60 bg-[#090e17] overflow-hidden">
            <img
              src="/assets/aistudio/IMG-20261021-WA0035_171c1087.jpg"
              alt="Engineer Samuel Aleji inspecting reinforced slab steel rebar on active site"
              loading="lazy"
              decoding="async"
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover object-top"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#0e1522] via-[#0e1522]/30 to-transparent" />
            <div className="absolute bottom-4 left-6 right-6">
              <div className="text-[11px] font-semibold tracking-[0.15em] uppercase text-[#e5c158]">
                Principal Managing Consultant &amp; Chief Civil Engineer
              </div>
              <h3 className="font-display text-2xl font-semibold text-white">
                Engineer Samuel Aleji
              </h3>
            </div>
          </div>

          <div className="p-6 sm:p-7 flex-1 flex flex-col justify-between space-y-5">
            <div className="space-y-3">
              <p className="text-xs sm:text-sm text-slate-300 leading-relaxed font-light">
                Since founding Ola Continental in 2006, Engineer Samuel Aleji has personally overseen foundation excavations, cadastral charting verifications, and turnkey building handovers for Nigerian residents and diaspora investors in the UK, US, Canada, and Europe.
              </p>

              <div className="grid grid-cols-2 gap-3 pt-2 text-xs">
                <div className="p-3 rounded-xl bg-[#090e17] border border-white/10">
                  <div className="flex items-center gap-1.5 text-[#d4af37] font-semibold mb-0.5">
                    <Compass className="w-3.5 h-3.5" />
                    <span>Tuesday Protocol</span>
                  </div>
                  <div className="text-slate-300 text-[11px]">Dedicated on-site field walkthroughs</div>
                </div>
                <div className="p-3 rounded-xl bg-[#090e17] border border-white/10">
                  <div className="flex items-center gap-1.5 text-[#34d399] font-semibold mb-0.5">
                    <ShieldCheck className="w-3.5 h-3.5" />
                    <span>Direct Oversight</span>
                  </div>
                  <div className="text-slate-300 text-[11px]">Zero unverified sub-agents</div>
                </div>
              </div>
            </div>

            <div className="pt-4 border-t border-white/10 flex flex-wrap items-center gap-2.5">
              <button
                type="button"
                onClick={onOpenViewing}
                className="flex-1 py-2.5 px-4 text-xs font-semibold text-[#090e17] bg-[#d4af37] hover:bg-[#e5c158] rounded-xl transition-colors inline-flex items-center justify-center gap-1.5 cursor-pointer whitespace-nowrap"
              >
                <Calendar className="w-3.5 h-3.5" />
                <span>Book Consultation</span>
              </button>
              <button
                type="button"
                onClick={onOpenAbout}
                className="py-2.5 px-4 text-xs font-semibold text-white bg-[#090e17] hover:bg-[#162033] border border-white/15 hover:border-[#d4af37]/50 rounded-xl transition-colors inline-flex items-center justify-center gap-1.5 cursor-pointer whitespace-nowrap"
              >
                <Building2 className="w-3.5 h-3.5 text-[#d4af37]" />
                <span>Full Profile</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
