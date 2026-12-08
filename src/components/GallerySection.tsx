import { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, ExternalLink, Maximize2, X } from 'lucide-react';
import { DIRECTORY_LISTINGS, GALLERY_PHOTOS } from '../data/gymData';
import { ResilientImage } from './ResilientImage';

export function GallerySection() {
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);

  useEffect(() => {
    if (selectedIndex === null) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setSelectedIndex(null);
      } else if (event.key === 'ArrowRight') {
        setSelectedIndex((prev) =>
          prev === null ? null : (prev + 1) % GALLERY_PHOTOS.length
        );
      } else if (event.key === 'ArrowLeft') {
        setSelectedIndex((prev) =>
          prev === null
            ? null
            : (prev - 1 + GALLERY_PHOTOS.length) % GALLERY_PHOTOS.length
        );
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedIndex]);

  const activePhoto = selectedIndex !== null ? GALLERY_PHOTOS[selectedIndex] : null;

  return (
    <section id="gallery" className="py-16 lg:py-24 bg-[#eef2f6] border-b border-[#dce3ec]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="max-w-2xl space-y-3">
            <p className="eyebrow">Facility Spaces &amp; Public Photo Directories</p>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-[2.75rem] font-bold leading-[1.08] text-[#0f172a]">
              Inside the Amlihdih / New Rajendra Nagar Floor.
            </h2>
          </div>
          <p className="text-sm text-[#64748b] max-w-md">
            Select any photograph below for full-screen inspection, or browse user-uploaded photos
            directly on Google Maps and Justdial (21+ branch photos).
          </p>
        </div>

        {/* Asymmetric editorial photo gallery */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
          {GALLERY_PHOTOS.map((photo, index) => {
            const spanClass = 'aspect-[4/3]';

            return (
              <button
                key={photo.id}
                type="button"
                onClick={() => setSelectedIndex(index)}
                className={`${spanClass} group relative overflow-hidden rounded-md border border-[#dce3ec] bg-white text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#e84e1b]`}
              >
                <ResilientImage
                  src={photo.src}
                  alt={photo.alt}
                  fallbackTitle={photo.title}
                  className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                />
                <div
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/85 via-black/25 to-transparent"
                  aria-hidden="true"
                />
                <div className="absolute top-3.5 right-3.5 p-2 rounded-md bg-white/90 text-[#0f172a] opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100 transition-opacity duration-150">
                  <Maximize2 className="w-4 h-4" aria-hidden="true" />
                </div>
                <div className="absolute bottom-0 inset-x-0 p-4 sm:p-5">
                  <p className="text-xs text-[#FDBA74] font-medium">{photo.area}</p>
                  <h3 className="text-base font-semibold text-white mt-0.5">
                    {photo.title}
                  </h3>
                </div>
              </button>
            );
          })}
        </div>

        {/* Public Directory Listings Reference */}
        <div className="pt-8 border-t border-[#dce3ec] space-y-5">
          <div className="space-y-1">
            <h3 className="text-base font-semibold text-[#0f172a]">
              Public Photo Galleries &amp; Online Listings
            </h3>
            <p className="text-sm text-[#475569]">
              View user-uploaded branch photos, cover banners, and live directory profiles for the
              Medishine Hospital Road location.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {DIRECTORY_LISTINGS.map((listing) => (
              <a
                key={listing.name}
                href={listing.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group p-5 bg-white hover:bg-[#ffffff] border border-[#dce3ec] hover:border-[#e84e1b] rounded-md flex flex-col justify-between gap-4 transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-[#e84e1b]"
              >
                <div className="space-y-1.5">
                  <div className="flex items-center justify-between gap-2">
                    <h4 className="text-sm font-semibold text-[#0f172a] group-hover:text-[#e84e1b] transition-colors duration-150">
                      {listing.name}
                    </h4>
                    <ExternalLink
                      className="w-4 h-4 text-[#64748b] group-hover:text-[#e84e1b] shrink-0"
                      aria-hidden="true"
                    />
                  </div>
                  <p className="text-sm text-[#475569] leading-relaxed">{listing.detail}</p>
                </div>
                <span className="text-xs font-semibold text-[#e84e1b] group-hover:text-[#cf3f10] transition-colors duration-150">
                  Open directory listing
                </span>
              </a>
            ))}
          </div>
        </div>
      </div>

      {/* Accessible Lightbox Modal */}
      {activePhoto && selectedIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activePhoto.title}
          className="fixed inset-0 z-50 bg-black/75 backdrop-blur-sm flex items-center justify-center p-4 sm:p-6"
          onClick={() => setSelectedIndex(null)}
        >
          <div
            className="relative w-full max-w-5xl bg-white border border-[#dce3ec] rounded-md overflow-hidden shadow-2xl"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="flex items-center justify-between gap-4 px-5 py-3.5 border-b border-[#dce3ec]">
              <div className="min-w-0">
                <p className="text-xs text-[#e84e1b] font-semibold">
                  {activePhoto.area} · {selectedIndex + 1} / {GALLERY_PHOTOS.length}
                </p>
                <h3 className="text-base font-semibold text-[#0f172a] truncate">
                  {activePhoto.title}
                </h3>
              </div>

              <button
                type="button"
                onClick={() => setSelectedIndex(null)}
                aria-label="Close photo preview"
                className="inline-flex items-center justify-center w-10 h-10 rounded-md border border-[#dce3ec] text-[#0f172a] hover:bg-[#eef2f6] transition-colors duration-150 shrink-0 focus-visible:outline-2 focus-visible:outline-[#e84e1b]"
              >
                <X className="w-5 h-5" aria-hidden="true" />
              </button>
            </div>

            <div className="relative bg-[#eef2f6] aspect-[16/10] max-h-[70vh] flex items-center justify-center">
              <ResilientImage
                src={activePhoto.src}
                alt={activePhoto.alt}
                fallbackTitle={activePhoto.title}
                className="w-full h-full object-contain"
              />

              <button
                type="button"
                onClick={() =>
                  setSelectedIndex(
                    (selectedIndex - 1 + GALLERY_PHOTOS.length) % GALLERY_PHOTOS.length
                  )
                }
                aria-label="Previous photo"
                className="absolute left-3 top-1/2 -translate-y-1/2 w-11 h-11 rounded-md bg-white/95 border border-[#dce3ec] text-[#0f172a] hover:border-[#e84e1b] flex items-center justify-center transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-[#e84e1b]"
              >
                <ChevronLeft className="w-5 h-5" aria-hidden="true" />
              </button>

              <button
                type="button"
                onClick={() =>
                  setSelectedIndex((selectedIndex + 1) % GALLERY_PHOTOS.length)
                }
                aria-label="Next photo"
                className="absolute right-3 top-1/2 -translate-y-1/2 w-11 h-11 rounded-md bg-white/95 border border-[#dce3ec] text-[#0f172a] hover:border-[#e84e1b] flex items-center justify-center transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-[#e84e1b]"
              >
                <ChevronRight className="w-5 h-5" aria-hidden="true" />
              </button>
            </div>

            <div className="px-5 py-4 border-t border-[#dce3ec] text-sm text-[#475569]">
              {activePhoto.caption}
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
