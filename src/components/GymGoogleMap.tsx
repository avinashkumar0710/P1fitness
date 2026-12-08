import { useCallback, useEffect, useRef, useState } from 'react';
import {
  APILoadingStatus,
  APIProvider,
  AdvancedMarker,
  InfoWindow,
  Map as GoogleMap,
  Pin,
  useAdvancedMarkerRef,
  useApiLoadingStatus,
  useMap,
  useMapsLibrary,
} from '@vis.gl/react-google-maps';
import { ExternalLink, MapPin, RefreshCw } from 'lucide-react';
import { GYM_PROFILE } from '../data/gymData';

const MAPS_API_KEY = import.meta.env.VITE_GOOGLE_MAPS_API_KEY as string | undefined;
const PLACE_SEARCH_QUERY =
  'P1 Fitness Medishine Hospital Road Amlihdih New Rajendra Nagar Raipur Chhattisgarh 492001';
const REQUEST_KEY = 'p1-fitness-raipur-location';

// Exact place coordinates taken from the official Google Maps listing link
const INITIAL_VIEWPORT_CENTER: google.maps.LatLngLiteral = GYM_PROFILE.coordinates;

interface ResolvedPlace {
  name: string;
  address: string;
  location: google.maps.LatLngLiteral;
  mapsUri: string;
}

function isQuotaError(err: unknown): boolean {
  const text = err instanceof Error ? `${err.name} ${err.message}` : String(err);
  return (
    text.includes('RESOURCE_EXHAUSTED') ||
    text.includes('OVER_QUERY_LIMIT') ||
    text.includes('OverQuotaMapError') ||
    text.includes('QuotaExceededError') ||
    text.includes('429')
  );
}

// Key-less embed of the official listing, used when the Maps JavaScript API cannot load
const MAP_EMBED_SRC = `https://maps.google.com/maps?q=${GYM_PROFILE.coordinates.lat},${GYM_PROFILE.coordinates.lng}&z=17&output=embed`;

function MapEmbedFallback({ message }: { message: string }) {
  return (
    <div className="space-y-2.5">
      <div className="h-[340px] sm:h-[380px] w-full rounded-md overflow-hidden border border-[#dce3ec] bg-[#eef2f6]">
        <iframe
          title="P1 Fitness - Best Gym in Raipur on Google Maps"
          src={MAP_EMBED_SRC}
          width="100%"
          height="100%"
          style={{ border: 0 }}
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          allowFullScreen
        />
      </div>
      <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[#64748b]">
        <span className="flex items-center gap-1.5">
          <MapPin className="w-3.5 h-3.5 text-[#e84e1b]" aria-hidden="true" />
          <span>{message}</span>
        </span>
        <a
          href={GYM_PROFILE.googleMapsUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 font-semibold text-[#e84e1b] hover:text-[#cf3f10] transition-colors whitespace-nowrap"
        >
          <span>Open in Google Maps</span>
          <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
        </a>
      </div>
    </div>
  );
}

function GymMapCanvas() {
  const map = useMap();
  const placesLib = useMapsLibrary('places');
  const apiStatus = useApiLoadingStatus();
  const [markerRef, marker] = useAdvancedMarkerRef();

  // Seed with the official listing so the marker and info window render even before
  // (or without) a Places API lookup.
  const [resolvedPlace, setResolvedPlace] = useState<ResolvedPlace>({
    name: GYM_PROFILE.fullTitle,
    address: GYM_PROFILE.address,
    location: GYM_PROFILE.coordinates,
    mapsUri: GYM_PROFILE.googleMapsUrl,
  });
  const [infoOpen, setInfoOpen] = useState(true);
  const [isSearching, setIsSearching] = useState(true);
  const [lookupError, setLookupError] = useState<string | null>(null);

  const lastFetchedKeyRef = useRef<string | null>(null);
  const inFlightRef = useRef<{
    key: string;
    promise: Promise<ResolvedPlace | null>;
  } | null>(null);

  const runPlaceLookup = useCallback(
    async (forceRetry = false) => {
      if (!placesLib) return;
      if (!forceRetry && lastFetchedKeyRef.current === REQUEST_KEY) return;

      setIsSearching(true);
      setLookupError(null);

      let requestPromise: Promise<ResolvedPlace | null>;
      if (!forceRetry && inFlightRef.current?.key === REQUEST_KEY) {
        requestPromise = inFlightRef.current.promise;
      } else {
        // Modern Places API (New): Place.searchByText via useMapsLibrary('places')
        // Ref: https://developers.google.com/maps/documentation/javascript/place-search?utm_campaign=gmp_mcp_codeassist_v1_aistudio
        requestPromise = placesLib.Place.searchByText({
          textQuery: PLACE_SEARCH_QUERY,
          fields: ['displayName', 'formattedAddress', 'location', 'googleMapsURI'],
          maxResultCount: 1,
          region: 'IN',
          language: 'en',
        }).then(({ places }) => {
          const match = places?.[0];
          if (!match || !match.location) {
            return null;
          }
          return {
            name: match.displayName || GYM_PROFILE.fullTitle,
            address: match.formattedAddress || GYM_PROFILE.address,
            location: {
              lat: match.location.lat(),
              lng: match.location.lng(),
            },
            mapsUri: match.googleMapsURI || GYM_PROFILE.googleMapsUrl,
          };
        });

        inFlightRef.current = { key: REQUEST_KEY, promise: requestPromise };
      }

      try {
        const result = await requestPromise;
        lastFetchedKeyRef.current = REQUEST_KEY;
        inFlightRef.current = null;

        if (result) {
          setResolvedPlace(result);
          setInfoOpen(true);
        } else {
          setLookupError(
            'Could not pinpoint the gym marker automatically. You can still pan the map or open directions in Google Maps.'
          );
        }
      } catch (err: unknown) {
        lastFetchedKeyRef.current = REQUEST_KEY;
        inFlightRef.current = null;

        if (isQuotaError(err)) {
          window.dispatchEvent(new CustomEvent('gmp-quota-exceeded'));
          setLookupError('Google Maps lookup limit reached. Please try again later.');
        } else {
          setLookupError(
            'Unable to fetch live place coordinates right now. Open Google Maps directly for turn-by-turn directions.'
          );
        }
      } finally {
        setIsSearching(false);
      }
    },
    [placesLib]
  );

  useEffect(() => {
    if (!placesLib) return;
    void runPlaceLookup(false);
  }, [placesLib, runPlaceLookup]);

  useEffect(() => {
    if (map) {
      map.panTo(resolvedPlace.location);
      map.setZoom(17);
    }
  }, [map, resolvedPlace]);

  useEffect(() => {
    if (apiStatus === APILoadingStatus.AUTH_FAILURE) {
      window.dispatchEvent(new CustomEvent('gmp-quota-exceeded'));
    }
  }, [apiStatus]);

  if (
    apiStatus === APILoadingStatus.FAILED ||
    apiStatus === APILoadingStatus.AUTH_FAILURE
  ) {
    return (
      <MapEmbedFallback message={`Interactive map unavailable — showing the Google Maps listing for P1 Fitness (${GYM_PROFILE.plusCode}).`} />
    );
  }

  return (
    <div className="space-y-2.5">
      <div className="relative h-[340px] sm:h-[380px] w-full rounded-md overflow-hidden border border-[#dce3ec] bg-[#eef2f6]">
        <GoogleMap
          mapId="DEMO_MAP_ID"
          defaultCenter={INITIAL_VIEWPORT_CENTER}
          defaultZoom={17}
          gestureHandling="cooperative"
          mapTypeControl={false}
          streetViewControl={true}
          fullscreenControl={true}
          internalUsageAttributionIds={['gmp_mcp_codeassist_v1_aistudio']}
          style={{ width: '100%', height: '100%' }}
        >
          <AdvancedMarker
            ref={markerRef}
            position={resolvedPlace.location}
            title={resolvedPlace.name}
            onClick={() => setInfoOpen((prev) => !prev)}
          >
            <Pin
              background="#e84e1b"
              borderColor="#cf3f10"
              glyphColor="#FFFFFF"
              scale={1.15}
            />
          </AdvancedMarker>

              {infoOpen && marker && (
                <InfoWindow
                  anchor={marker}
                  maxWidth={260}
                  onCloseClick={() => setInfoOpen(false)}
                >
                  <div className="p-1 space-y-1.5 text-[#0f172a] font-sans">
                    <p className="text-sm font-bold leading-snug">{resolvedPlace.name}</p>
                    <p className="text-xs text-[#475569] leading-relaxed">
                      {resolvedPlace.address}
                    </p>
                    <div className="pt-1 flex items-center justify-between gap-3">
                      <span className="text-[11px] font-mono text-[#64748b]">
                        {GYM_PROFILE.plusCode}
                      </span>
                      <a
                        href={GYM_PROFILE.directionsUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-xs font-semibold text-[#e84e1b] hover:underline whitespace-nowrap"
                      >
                        Directions
                      </a>
                    </div>
                  </div>
                </InfoWindow>
          )}
        </GoogleMap>

        {isSearching && (
          <div className="pointer-events-none absolute top-3 left-3 bg-white/95 border border-[#dce3ec] rounded-md px-3 py-1.5 text-xs font-medium text-[#0f172a] shadow-sm">
            Locating P1 Fitness on Google Maps...
          </div>
        )}
      </div>

      {lookupError && (
        <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[#64748b]">
          <span>{lookupError}</span>
          <button
            type="button"
            onClick={() => void runPlaceLookup(true)}
            className="inline-flex items-center gap-1 font-semibold text-[#e84e1b] hover:text-[#cf3f10]"
          >
            <RefreshCw className="w-3 h-3" aria-hidden="true" />
            <span>Retry lookup</span>
          </button>
        </div>
      )}
    </div>
  );
}

export function GymGoogleMap() {
  if (!MAPS_API_KEY) {
    return (
      <MapEmbedFallback message="Showing the Google Maps listing — open it for photos, reviews and turn-by-turn directions." />
    );
  }

  return (
    <APIProvider
      apiKey={MAPS_API_KEY}
      libraries={['places', 'marker']}
      language="en"
      region="IN"
    >
      <GymMapCanvas />
    </APIProvider>
  );
}
