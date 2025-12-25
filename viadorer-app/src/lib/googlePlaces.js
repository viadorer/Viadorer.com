/**
 * Google Places API Integration
 * 
 * Princip: Neukládáme Google data, jen referenci (place_id).
 * Data načítáme live při zobrazení.
 * 
 * Potřebuješ:
 * 1. Google Cloud Console projekt
 * 2. Places API enabled
 * 3. API key s omezením na tvou doménu
 */

const GOOGLE_API_KEY = import.meta.env.VITE_GOOGLE_PLACES_API_KEY;

/**
 * Extrahuje place_id z různých formátů Google Maps URL
 * 
 * Podporované formáty:
 * - https://maps.google.com/?cid=12345
 * - https://www.google.com/maps/place/.../@lat,lng,zoom/data=...!1s0x...!2s...
 * - https://goo.gl/maps/...
 * - Přímé place_id: ChIJN1t_tDeuEmsRUsoyG83frY4
 */
export function extractPlaceId(input) {
  if (!input) return null;
  
  // Už je to place_id (začíná ChIJ)
  if (input.startsWith('ChIJ')) {
    return input;
  }
  
  // Zkus najít place_id v URL
  const placeIdMatch = input.match(/place_id[=:]([^&/]+)/i);
  if (placeIdMatch) {
    return placeIdMatch[1];
  }
  
  // Zkus najít v data parametru (formát !1s0x...!2s...)
  const dataMatch = input.match(/!1s(0x[a-f0-9]+:[a-f0-9]+)/i);
  if (dataMatch) {
    // Toto je encoded place reference, ne place_id
    // Potřebujeme Places API pro konverzi
    return null;
  }
  
  // CID formát
  const cidMatch = input.match(/cid[=:](\d+)/i);
  if (cidMatch) {
    // CID vyžaduje konverzi přes API
    return null;
  }
  
  return null;
}

/**
 * Načte detaily místa z Google Places API
 * 
 * @param {string} placeId - Google Place ID
 * @returns {Promise<PlaceDetails>}
 */
export async function fetchPlaceDetails(placeId) {
  if (!GOOGLE_API_KEY) {
    console.warn('Google Places API key not configured');
    return null;
  }
  
  const fields = [
    'place_id',
    'name',
    'formatted_address',
    'geometry',
    'opening_hours',
    'rating',
    'user_ratings_total',
    'price_level',
    'photos',
    'website',
    'formatted_phone_number',
    'types',
  ].join(',');
  
  try {
    const response = await fetch(
      `https://maps.googleapis.com/maps/api/place/details/json?place_id=${placeId}&fields=${fields}&key=${GOOGLE_API_KEY}`
    );
    
    const data = await response.json();
    
    if (data.status !== 'OK') {
      console.error('Google Places API error:', data.status);
      return null;
    }
    
    return transformPlaceDetails(data.result);
  } catch (error) {
    console.error('Failed to fetch place details:', error);
    return null;
  }
}

/**
 * Transformuje Google API response do našeho formátu
 */
function transformPlaceDetails(result) {
  return {
    placeId: result.place_id,
    name: result.name,
    address: result.formatted_address,
    location: result.geometry?.location ? {
      lat: result.geometry.location.lat,
      lng: result.geometry.location.lng,
    } : null,
    openingHours: result.opening_hours?.weekday_text || null,
    isOpenNow: result.opening_hours?.open_now ?? null,
    googleRating: result.rating || null,
    googleReviewCount: result.user_ratings_total || null,
    priceLevel: result.price_level || null,
    website: result.website || null,
    phone: result.formatted_phone_number || null,
    types: result.types || [],
    // Fotky - vrátíme jen reference, ne URL (vyžadují API call)
    photoReferences: result.photos?.map(p => p.photo_reference) || [],
  };
}

/**
 * Generuje URL pro Google Maps embed nebo odkaz
 */
export function getGoogleMapsUrl(placeId) {
  return `https://www.google.com/maps/place/?q=place_id:${placeId}`;
}

/**
 * Generuje URL pro navigaci (otevře v Google Maps app)
 */
export function getDirectionsUrl(placeId) {
  return `https://www.google.com/maps/dir/?api=1&destination_place_id=${placeId}`;
}

/**
 * Generuje URL pro fotku z Google Places
 * 
 * @param {string} photoReference - Reference z Places API
 * @param {number} maxWidth - Max šířka (100-1600)
 */
export function getPhotoUrl(photoReference, maxWidth = 400) {
  if (!GOOGLE_API_KEY || !photoReference) return null;
  
  return `https://maps.googleapis.com/maps/api/place/photo?maxwidth=${maxWidth}&photo_reference=${photoReference}&key=${GOOGLE_API_KEY}`;
}

/**
 * Vyhledá místa podle textu (pro přidávání nových míst)
 * 
 * @param {string} query - Hledaný text
 * @param {Object} location - { lat, lng } pro bias
 */
export async function searchPlaces(query, location = null) {
  if (!GOOGLE_API_KEY) {
    console.warn('Google Places API key not configured');
    return [];
  }
  
  let url = `https://maps.googleapis.com/maps/api/place/textsearch/json?query=${encodeURIComponent(query)}&key=${GOOGLE_API_KEY}`;
  
  if (location) {
    url += `&location=${location.lat},${location.lng}&radius=50000`;
  }
  
  try {
    const response = await fetch(url);
    const data = await response.json();
    
    if (data.status !== 'OK' && data.status !== 'ZERO_RESULTS') {
      console.error('Google Places search error:', data.status);
      return [];
    }
    
    return data.results.map(result => ({
      placeId: result.place_id,
      name: result.name,
      address: result.formatted_address,
      location: result.geometry?.location,
      types: result.types,
    }));
  } catch (error) {
    console.error('Failed to search places:', error);
    return [];
  }
}

/**
 * Hook pro použití v React komponentách
 * Načte detaily místa a cachuje je
 */
export function usePlaceDetails(placeId) {
  // Toto by mělo být implementováno s React Query nebo SWR
  // Pro teď jen placeholder
  return {
    data: null,
    isLoading: false,
    error: null,
  };
}
