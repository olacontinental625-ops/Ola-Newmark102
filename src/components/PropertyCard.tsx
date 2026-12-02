import React, { useState } from 'react';
import { Property } from '../types';
import { MapPin, Bed, Bath, Layers, CheckSquare, Square, ArrowUpRight, Calendar, Building2 } from 'lucide-react';

interface PropertyCardProps {
  property: Property;
  onSelect: (property: Property) => void;
  onBookViewing: (property: Property) => void;
  isCompared: boolean;
  onToggleCompare: (property: Property) => void;
}

export const PropertyCard: React.FC<PropertyCardProps> = ({
  property,
  onSelect,
  onBookViewing,
  isCompared,
  onToggleCompare,
}) => {
  const [imageError, setImageError] = useState(false);

  return (
    <article className="group bg-[#0e1522] rounded-2xl overflow-hidden border border-white/10 hover:border-[#d4af37]/50 transition-all duration-300 flex flex-col shadow-xl hover:shadow-2xl hover:shadow-black/50">
      {/* Visual Asset Container */}
      <div
        onClick={() => onSelect(property)}
        className="relative aspect-[4/3] w-full overflow-hidden bg-[#070b13] cursor-pointer"
      >
        {!imageError ? (
          <img
            src={property.featuredImage}
            alt={property.title}
            referrerPolicy="no-referrer"
            loading="lazy"
            decoding="async"
            onError={() => setImageError(true)}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          />
        ) : (
          <div className="w-full h-full flex flex-col items-center justify-center p-6 text-center bg-[#090e17]">
            <Building2 className="w-12 h-12 text-[#d4af37]/60 mb-2" />
            <span className="text-xs font-semibold text-white">{property.title}</span>
            <span className="text-[11px] text-slate-400 mt-1">{property.corridor}</span>
          </div>
        )}

        {/* Measured Gradient Scrim */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#0e1522] via-black/20 to-black/35 pointer-events-none" />

        {/* Top Row: Quiet Category Text + Compare Control */}
        <div className="absolute top-3.5 left-3.5 right-3.5 z-10 flex items-center justify-between gap-2">
          <span className="text-[11px] font-medium tracking-wider uppercase text-white/95 bg-[#090e17]/75 backdrop-blur-md px-2.5 py-1 rounded-md border border-white/10">
            {property.purpose} · {property.type}
          </span>

          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onToggleCompare(property);
            }}
            className={`px-2.5 py-1 rounded-md text-[11px] font-medium backdrop-blur-md transition-colors flex items-center gap-1.5 cursor-pointer border ${
              isCompared
                ? 'bg-[#d4af37] text-[#090e17] border-[#d4af37] font-semibold'
                : 'bg-[#090e17]/75 text-slate-200 hover:text-white border-white/10'
            }`}
            title="Add to side-by-side comparison"
          >
            {isCompared ? <CheckSquare className="w-3.5 h-3.5" /> : <Square className="w-3.5 h-3.5" />}
            <span>Compare</span>
          </button>
        </div>

        {/* Bottom Overlay: Availability & Valuation Inquiry */}
        <div className="absolute bottom-3.5 left-4 right-4 z-10 flex items-end justify-between gap-2">
          <div>
            <div className="text-[10px] font-semibold tracking-[0.14em] uppercase text-[#e5c158]">
              {property.status === 'Available' ? 'Verified Holding' : property.status}
            </div>
            <div className="text-xs sm:text-sm font-semibold text-white drop-shadow mt-0.5">
              {property.status === 'Available' ? 'Available for Private Viewing' : property.status}
            </div>
          </div>

          <div className="text-right shrink-0">
            <span className="text-[10px] uppercase tracking-wider text-slate-400 block">Valuation</span>
            <span className="text-xs font-semibold text-[#e5c158]">
              Upon Request
            </span>
          </div>
        </div>
      </div>

      {/* Content Body */}
      <div className="p-6 flex-1 flex flex-col justify-between">
        <div>
          {/* Corridor */}
          <div className="flex items-center gap-1.5 text-[11px] font-medium tracking-wide uppercase text-[#d4af37] mb-2">
            <MapPin className="w-3.5 h-3.5 shrink-0" />
            <span className="truncate">{property.corridor}</span>
          </div>

          {/* Editorial Serif Title */}
          <h3
            onClick={() => onSelect(property)}
            className="font-display text-xl sm:text-[1.35rem] font-semibold text-white group-hover:text-[#e5c158] transition-colors cursor-pointer line-clamp-1 leading-snug"
          >
            {property.title}
          </h3>

          {/* Description */}
          <p className="mt-2 text-xs text-slate-300 leading-relaxed line-clamp-2">
            {property.shortDescription}
          </p>

          {/* Architectural Specs Strip */}
          <div className="mt-4 pt-4 border-t border-white/10 flex flex-wrap items-center gap-x-4 gap-y-1.5 text-xs text-slate-300 font-data">
            {property.bedrooms && (
              <div className="flex items-center gap-1.5">
                <Bed className="w-3.5 h-3.5 text-[#d4af37]" />
                <span>{property.bedrooms} Beds</span>
              </div>
            )}
            {property.bathrooms && (
              <div className="flex items-center gap-1.5">
                <Bath className="w-3.5 h-3.5 text-[#d4af37]" />
                <span>{property.bathrooms} Baths</span>
              </div>
            )}
            {property.units && (
              <div className="flex items-center gap-1.5">
                <Building2 className="w-3.5 h-3.5 text-[#d4af37]" />
                <span>{property.units} Units</span>
              </div>
            )}
            <div className="flex items-center gap-1.5">
              <Layers className="w-3.5 h-3.5 text-[#d4af37]" />
              <span>{property.landSize}</span>
            </div>
          </div>

          {/* Title Lineage */}
          <div className="mt-3 text-[11px] text-slate-400 truncate">
            <span>Title: </span>
            <span className="font-medium text-slate-200">{property.titleType}</span>
          </div>
        </div>

        {/* Card Actions */}
        <div className="mt-5 pt-4 border-t border-white/10 flex items-center gap-2.5">
          <button
            onClick={() => onSelect(property)}
            className="flex-1 py-2.5 px-3 text-xs font-semibold text-white bg-white/5 hover:bg-white/10 border border-white/15 rounded-lg transition-colors inline-flex items-center justify-center gap-1.5 cursor-pointer whitespace-nowrap"
          >
            <span>View Dossier</span>
            <ArrowUpRight className="w-3.5 h-3.5 text-[#d4af37]" />
          </button>

          <button
            onClick={() => onBookViewing(property)}
            className="py-2.5 px-4 text-xs font-semibold text-[#090e17] bg-[#d4af37] hover:bg-[#e5c158] rounded-lg transition-colors inline-flex items-center justify-center gap-1.5 cursor-pointer whitespace-nowrap"
            title="Schedule Private Inspection"
          >
            <Calendar className="w-3.5 h-3.5" />
            <span>Inspect</span>
          </button>
        </div>
      </div>
    </article>
  );
};
