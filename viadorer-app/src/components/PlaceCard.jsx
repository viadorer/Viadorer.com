import { MapPin, Clock, Star, ExternalLink } from 'lucide-react';
import { formatScore } from '../lib/viadorerScore';
import { getGoogleMapsUrl, getDirectionsUrl } from '../lib/googlePlaces';

/**
 * PlaceCard - Karta místa s Viadorer přidanou hodnotou
 * 
 * Zobrazuje:
 * - Základní info (z Google nebo cache)
 * - Kurátorský kontext (naše přidaná hodnota)
 * - Viadorer Score
 * - Vibe tagy
 */
const PlaceCard = ({ 
  place,
  googleData = null, // Live data z Google API
  variant = 'default', // 'default' | 'compact' | 'map-popup'
  onSave,
  onDetails,
}) => {
  // Použij Google data pokud jsou, jinak cache
  const name = googleData?.name || place.cachedName || 'Načítám...';
  const address = googleData?.address || place.cachedAddress;
  const isOpenNow = googleData?.isOpenNow;
  
  const scoreInfo = formatScore(place.overallScore);
  
  if (variant === 'compact') {
    return (
      <div className="flex items-center gap-4 p-4 bg-white rounded-sm border border-gray-100 hover:shadow-md transition-shadow cursor-pointer">
        {/* Score badge */}
        <div className="flex-shrink-0 w-12 h-12 rounded-full bg-viadorer-cream flex items-center justify-center">
          <span className="font-serif text-lg text-viadorer-bordo font-medium">
            {place.overallScore.toFixed(1)}
          </span>
        </div>
        
        {/* Info */}
        <div className="flex-1 min-w-0">
          <h3 className="font-serif text-lg truncate">{name}</h3>
          <p className="font-sans text-sm text-viadorer-gray truncate">
            {place.neighborhood || address}
          </p>
        </div>
        
        {/* Tags */}
        <div className="hidden md:flex gap-1">
          {place.vibeTags?.slice(0, 2).map(tag => (
            <span 
              key={tag.slug}
              className="font-sans text-xs px-2 py-1 bg-viadorer-cream text-viadorer-bordo rounded-sm"
            >
              {tag.name}
            </span>
          ))}
        </div>
      </div>
    );
  }
  
  if (variant === 'map-popup') {
    return (
      <div className="w-64 p-3">
        <h3 className="font-serif text-base mb-1">{name}</h3>
        <p className="font-sans text-xs text-viadorer-gray mb-2 line-clamp-2">
          {place.whyItsHere}
        </p>
        <div className="flex items-center justify-between">
          <span className="font-sans text-sm font-medium text-viadorer-bordo">
            {place.overallScore.toFixed(1)}
          </span>
          <button 
            onClick={() => onDetails?.(place)}
            className="font-sans text-xs text-viadorer-gold hover:underline"
          >
            Detail →
          </button>
        </div>
      </div>
    );
  }
  
  // Default variant
  return (
    <div className="bg-white rounded-sm overflow-hidden shadow-[0_4px_24px_rgba(0,0,0,0.06)] hover:shadow-[0_12px_48px_rgba(0,0,0,0.1)] transition-all">
      {/* Header with score */}
      <div className="relative h-48 bg-gradient-to-br from-viadorer-cream-dark to-viadorer-cream">
        {/* Category badge */}
        <div className="absolute top-4 left-4">
          <span className="font-sans text-xs tracking-wider uppercase px-3 py-1 bg-white/90 text-viadorer-gray rounded-sm">
            {getCategoryLabel(place.category)}
          </span>
        </div>
        
        {/* Score */}
        <div className="absolute top-4 right-4 w-14 h-14 rounded-full bg-white shadow-lg flex flex-col items-center justify-center">
          <span className="font-serif text-xl text-viadorer-bordo font-medium leading-none">
            {place.overallScore.toFixed(1)}
          </span>
          <span className="font-sans text-[0.6rem] text-viadorer-gray uppercase tracking-wider">
            score
          </span>
        </div>
        
        {/* Location */}
        <div className="absolute bottom-4 left-4 right-4">
          <h3 className="font-serif text-xl text-viadorer-black mb-1">{name}</h3>
          <div className="flex items-center gap-1 text-viadorer-gray">
            <MapPin className="w-3 h-3" />
            <span className="font-sans text-sm">{place.neighborhood || address}</span>
          </div>
        </div>
      </div>
      
      {/* Content */}
      <div className="p-5">
        {/* Why it's here */}
        <p className="font-sans text-sm text-viadorer-gray leading-relaxed mb-4">
          {place.whyItsHere}
        </p>
        
        {/* Best for */}
        <div className="mb-4">
          <span className="font-sans text-xs uppercase tracking-wider text-viadorer-bordo">
            Pro koho
          </span>
          <p className="font-sans text-sm text-viadorer-black mt-1">
            {place.bestFor}
          </p>
        </div>
        
        {/* Timing tips */}
        {(place.bestTime || place.avoidTime) && (
          <div className="flex items-start gap-2 mb-4 p-3 bg-viadorer-cream rounded-sm">
            <Clock className="w-4 h-4 text-viadorer-bordo flex-shrink-0 mt-0.5" />
            <div className="font-sans text-sm">
              {place.bestTime && (
                <p className="text-viadorer-black">
                  <span className="text-viadorer-gray">Nejlepší:</span> {place.bestTime}
                </p>
              )}
              {place.avoidTime && (
                <p className="text-viadorer-gray">
                  <span>Vyhni se:</span> {place.avoidTime}
                </p>
              )}
            </div>
          </div>
        )}
        
        {/* Vibe tags */}
        <div className="flex flex-wrap gap-2 mb-4">
          {place.vibeTags?.map(tag => (
            <span 
              key={tag.slug}
              className="font-sans text-xs px-2 py-1 bg-viadorer-cream text-viadorer-bordo rounded-sm"
            >
              {tag.name}
            </span>
          ))}
        </div>
        
        {/* Actions */}
        <div className="flex items-center justify-between pt-4 border-t border-gray-100">
          <div className="flex gap-3">
            <a 
              href={getGoogleMapsUrl(place.googlePlaceId)}
              target="_blank"
              rel="noopener noreferrer"
              className="font-sans text-xs text-viadorer-gray hover:text-viadorer-bordo flex items-center gap-1"
            >
              <ExternalLink className="w-3 h-3" />
              Mapa
            </a>
            <a 
              href={getDirectionsUrl(place.googlePlaceId)}
              target="_blank"
              rel="noopener noreferrer"
              className="font-sans text-xs text-viadorer-gray hover:text-viadorer-bordo flex items-center gap-1"
            >
              Navigace
            </a>
          </div>
          
          <button
            onClick={() => onSave?.(place)}
            className="font-sans text-xs px-3 py-1.5 bg-viadorer-gold text-viadorer-black rounded-sm hover:bg-viadorer-gold-dark transition-colors"
          >
            Uložit
          </button>
        </div>
      </div>
      
      {/* Open now indicator */}
      {isOpenNow !== null && (
        <div className={`px-5 py-2 text-center font-sans text-xs ${
          isOpenNow 
            ? 'bg-green-50 text-green-700' 
            : 'bg-gray-50 text-gray-500'
        }`}>
          {isOpenNow ? 'Právě otevřeno' : 'Zavřeno'}
        </div>
      )}
    </div>
  );
};

function getCategoryLabel(category) {
  const labels = {
    ACCOMMODATION_ESSENTIAL: 'Ubytování',
    ACCOMMODATION_SIGNATURE: 'Boutique hotel',
    ACCOMMODATION_ICONIC: 'Ikonické ubytování',
    GASTRO_DAILY_WIN: 'Pekárna / Bistro',
    GASTRO_SIGNATURE: 'Restaurace',
    GASTRO_ONCE_IN_CITY: 'Gastronomický zážitek',
    EXPERIENCE_LOCAL_RITUAL: 'Místní rituál',
    EXPERIENCE_CURATED: 'Zážitek',
    EXPERIENCE_PRIVATE: 'Privátní zážitek',
  };
  return labels[category] || category;
}

export default PlaceCard;
