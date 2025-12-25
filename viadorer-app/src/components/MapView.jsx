import { useState, useEffect, useRef } from 'react';
import { MapPin, List, Filter } from 'lucide-react';

/**
 * MapView - Interaktivní mapa s místy
 * 
 * Používá Google Maps JavaScript API nebo Mapbox
 * Pro MVP můžeme použít statickou mapu s markery
 */
const MapView = ({ 
  places = [],
  center = { lat: 50.0755, lng: 14.4378 }, // Praha default
  zoom = 13,
  onPlaceSelect,
  selectedPlaceId = null,
}) => {
  const [viewMode, setViewMode] = useState('map'); // 'map' | 'list'
  const [activeFilters, setActiveFilters] = useState([]);
  const mapRef = useRef(null);
  
  // Filtrované místa
  const filteredPlaces = activeFilters.length > 0
    ? places.filter(place => 
        place.vibeTags?.some(tag => activeFilters.includes(tag.slug))
      )
    : places;
  
  // Unikátní tagy pro filtrování
  const availableTags = [...new Set(
    places.flatMap(p => p.vibeTags?.map(t => ({ slug: t.slug, name: t.name })) || [])
  )].reduce((acc, tag) => {
    if (!acc.find(t => t.slug === tag.slug)) acc.push(tag);
    return acc;
  }, []);
  
  const toggleFilter = (slug) => {
    setActiveFilters(prev => 
      prev.includes(slug) 
        ? prev.filter(s => s !== slug)
        : [...prev, slug]
    );
  };
  
  return (
    <div className="h-full flex flex-col bg-viadorer-cream">
      {/* Header */}
      <div className="flex items-center justify-between p-4 bg-white border-b border-gray-100">
        <div className="flex items-center gap-2">
          <h2 className="font-serif text-xl">
            {filteredPlaces.length} míst
          </h2>
          {activeFilters.length > 0 && (
            <button 
              onClick={() => setActiveFilters([])}
              className="font-sans text-xs text-viadorer-gray hover:text-viadorer-bordo"
            >
              (zrušit filtry)
            </button>
          )}
        </div>
        
        {/* View toggle */}
        <div className="flex bg-viadorer-cream rounded-sm p-1">
          <button
            onClick={() => setViewMode('map')}
            className={`p-2 rounded-sm transition-colors ${
              viewMode === 'map' 
                ? 'bg-white text-viadorer-bordo shadow-sm' 
                : 'text-viadorer-gray hover:text-viadorer-black'
            }`}
          >
            <MapPin className="w-4 h-4" />
          </button>
          <button
            onClick={() => setViewMode('list')}
            className={`p-2 rounded-sm transition-colors ${
              viewMode === 'list' 
                ? 'bg-white text-viadorer-bordo shadow-sm' 
                : 'text-viadorer-gray hover:text-viadorer-black'
            }`}
          >
            <List className="w-4 h-4" />
          </button>
        </div>
      </div>
      
      {/* Filters */}
      {availableTags.length > 0 && (
        <div className="flex gap-2 p-4 overflow-x-auto bg-white border-b border-gray-100">
          <Filter className="w-4 h-4 text-viadorer-gray flex-shrink-0 mt-1" />
          {availableTags.slice(0, 8).map(tag => (
            <button
              key={tag.slug}
              onClick={() => toggleFilter(tag.slug)}
              className={`font-sans text-xs px-3 py-1.5 rounded-sm whitespace-nowrap transition-colors ${
                activeFilters.includes(tag.slug)
                  ? 'bg-viadorer-bordo text-white'
                  : 'bg-viadorer-cream text-viadorer-gray hover:text-viadorer-bordo'
              }`}
            >
              {tag.name}
            </button>
          ))}
        </div>
      )}
      
      {/* Content */}
      <div className="flex-1 relative">
        {viewMode === 'map' ? (
          <MapContainer 
            ref={mapRef}
            places={filteredPlaces}
            center={center}
            zoom={zoom}
            selectedPlaceId={selectedPlaceId}
            onPlaceSelect={onPlaceSelect}
          />
        ) : (
          <ListView 
            places={filteredPlaces}
            selectedPlaceId={selectedPlaceId}
            onPlaceSelect={onPlaceSelect}
          />
        )}
      </div>
    </div>
  );
};

/**
 * MapContainer - Samotná mapa
 * 
 * Pro produkci použij:
 * - @react-google-maps/api
 * - nebo react-map-gl (Mapbox)
 */
const MapContainer = ({ places, center, zoom, selectedPlaceId, onPlaceSelect }) => {
  // Placeholder pro mapu - v produkci nahradit skutečnou mapou
  return (
    <div className="w-full h-full bg-viadorer-cream-dark relative">
      {/* Placeholder background */}
      <div 
        className="absolute inset-0 opacity-20"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%237B2D3A' fill-opacity='0.1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
        }}
      />
      
      {/* Center marker */}
      <div className="absolute inset-0 flex items-center justify-center">
        <div className="text-center">
          <MapPin className="w-12 h-12 text-viadorer-bordo mx-auto mb-2" />
          <p className="font-sans text-sm text-viadorer-gray">
            Mapa se načítá...
          </p>
          <p className="font-sans text-xs text-viadorer-gray-light mt-1">
            Pro zobrazení mapy přidej Google Maps API key
          </p>
        </div>
      </div>
      
      {/* Place markers (simplified) */}
      <div className="absolute bottom-4 left-4 right-4 flex gap-2 overflow-x-auto pb-2">
        {places.slice(0, 5).map(place => (
          <button
            key={place.id}
            onClick={() => onPlaceSelect?.(place)}
            className={`flex-shrink-0 px-4 py-3 rounded-sm shadow-lg transition-all ${
              selectedPlaceId === place.id
                ? 'bg-viadorer-bordo text-white'
                : 'bg-white text-viadorer-black hover:shadow-xl'
            }`}
          >
            <p className="font-serif text-sm whitespace-nowrap">
              {place.cachedName || 'Místo'}
            </p>
            <p className="font-sans text-xs opacity-70">
              {place.overallScore?.toFixed(1)} ★
            </p>
          </button>
        ))}
      </div>
    </div>
  );
};

/**
 * ListView - Seznam míst
 */
const ListView = ({ places, selectedPlaceId, onPlaceSelect }) => {
  return (
    <div className="h-full overflow-y-auto p-4 space-y-3">
      {places.length === 0 ? (
        <div className="text-center py-12">
          <p className="font-sans text-viadorer-gray">
            Žádná místa neodpovídají filtrům
          </p>
        </div>
      ) : (
        places.map(place => (
          <button
            key={place.id}
            onClick={() => onPlaceSelect?.(place)}
            className={`w-full text-left p-4 rounded-sm transition-all ${
              selectedPlaceId === place.id
                ? 'bg-viadorer-bordo text-white shadow-lg'
                : 'bg-white hover:shadow-md'
            }`}
          >
            <div className="flex items-start justify-between gap-4">
              <div className="flex-1 min-w-0">
                <h3 className="font-serif text-lg truncate">
                  {place.cachedName || 'Načítám...'}
                </h3>
                <p className={`font-sans text-sm mt-1 line-clamp-2 ${
                  selectedPlaceId === place.id ? 'opacity-80' : 'text-viadorer-gray'
                }`}>
                  {place.whyItsHere}
                </p>
                
                {/* Tags */}
                <div className="flex gap-1 mt-2 flex-wrap">
                  {place.vibeTags?.slice(0, 3).map(tag => (
                    <span 
                      key={tag.slug}
                      className={`font-sans text-xs px-2 py-0.5 rounded-sm ${
                        selectedPlaceId === place.id
                          ? 'bg-white/20 text-white'
                          : 'bg-viadorer-cream text-viadorer-bordo'
                      }`}
                    >
                      {tag.name}
                    </span>
                  ))}
                </div>
              </div>
              
              {/* Score */}
              <div className={`flex-shrink-0 w-12 h-12 rounded-full flex flex-col items-center justify-center ${
                selectedPlaceId === place.id
                  ? 'bg-white/20'
                  : 'bg-viadorer-cream'
              }`}>
                <span className={`font-serif text-lg font-medium leading-none ${
                  selectedPlaceId === place.id ? 'text-white' : 'text-viadorer-bordo'
                }`}>
                  {place.overallScore?.toFixed(1) || '—'}
                </span>
              </div>
            </div>
          </button>
        ))
      )}
    </div>
  );
};

export default MapView;
