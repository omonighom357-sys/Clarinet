import { useEffect, useState } from 'react';
import { ArrowRight, ChevronLeft, ChevronRight, X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { GALLERY_PHOTOS, JOURNEY_MILESTONES } from '../data/catalog';
import { AppRoute } from '../utils/router';

interface StoryAndGalleryProps {
  onNavigate?: (route: AppRoute) => void;
}

export function StoryAndGallery({ onNavigate }: StoryAndGalleryProps) {
  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null);

  useEffect(() => {
    if (lightboxIdx === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightboxIdx(null);
      if (e.key === 'ArrowRight') {
        setLightboxIdx((i) => (i === null ? null : (i + 1) % GALLERY_PHOTOS.length));
      }
      if (e.key === 'ArrowLeft') {
        setLightboxIdx((i) =>
          i === null ? null : (i - 1 + GALLERY_PHOTOS.length) % GALLERY_PHOTOS.length
        );
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [lightboxIdx]);

  return (
    <>
      {/* About CMF + Our Journey */}
      <section
        id="story"
        data-reveal-section
        className="bg-[#F7F4ED] py-12 sm:py-20"
      >
        <div className="mx-auto max-w-[1380px] px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-14">
            <div className="lg:col-span-5">
              <div className="overflow-hidden rounded-[24px] border border-black/6 bg-white p-3 shadow-[0_18px_48px_-14px_rgba(10,10,10,0.12)]">
                <div className="overflow-hidden rounded-[18px]">
                  <img
                    data-parallax-img
                    src="/images/story-staff-storefront.jpg"
                    alt="The pioneer Clotet Ventures staff outside the Claret Plaza retail outlet"
                    referrerPolicy="no-referrer"
                    loading="lazy"
                    className="aspect-[4/3] w-full object-cover"
                  />
                </div>
                <div className="flex items-center justify-between px-3 pt-4 pb-2">
                  <div>
                    <p className="font-display text-sm font-bold text-[#0A0A0A]">
                      Claret Plaza Outlet
                    </p>
                    <p className="text-xs text-neutral-500">Ojodu Berger, Lagos</p>
                  </div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#8C6B32]">
                    Since 1849
                  </p>
                </div>
              </div>
            </div>

            <div className="lg:col-span-7">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#8C6B32]">
                About CMF
              </p>
              <h2 className="mt-2 font-editorial text-3xl font-semibold tracking-tight text-[#0A0A0A] sm:text-5xl text-balance">
                The Claretian Missionaries{' '}
                <span className="italic text-[#8C6B32]">
                  Sons of the Immaculate Heart of Mary
                </span>
              </h2>
              <p className="mt-5 text-base leading-[1.6] text-neutral-700">
                We are a Catholic missionary congregation serving families across Nigeria through
                worship, formation, and practical care. On 20 October 2023, the CMF West Nigeria
                Delegation began the Clotet–Candela project: a self-sustaining enterprise designed
                to fund our mission while serving everyday homes.
              </p>
              <p className="mt-4 text-base leading-[1.6] text-neutral-700">
                Pioneered by Bro. Pam Weng James, CMF, and commissioned by the Major Superior, VRF
                Augustine Mabsegun Medaiyedu-Ambrose, CMF, the venture produces Clotet home care
                products and Candela Claret candles — crafted with love and integrity.
              </p>
              {onNavigate && (
                <div className="mt-6">
                  <button
                    type="button"
                    onClick={() => onNavigate({ page: 'story' })}
                    className="inline-flex h-11 items-center gap-2 rounded-full bg-[#0A0A0A] px-6 text-xs font-bold text-white transition-all hover:bg-[#C9A86A] hover:text-[#0A0A0A] cursor-pointer"
                  >
                    <span>Explore Full Story &amp; 14-Photo Archive</span>
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                </div>
              )}
            </div>
          </div>

          {/* Journey Timeline */}
          <div className="mt-16 sm:mt-20">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#8C6B32]">
                Our Journey
              </p>
              <h3 className="mt-2 font-editorial text-2xl font-semibold tracking-tight text-[#0A0A0A] sm:text-4xl">
                From an Idea to a Factory Floor
              </h3>
            </div>

            <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {JOURNEY_MILESTONES.slice(0, 4).map((milestone) => (
                <article
                  key={milestone.id}
                  className="group overflow-hidden rounded-[24px] bg-white shadow-[0_6px_24px_-10px_rgba(10,10,10,0.08)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_20px_44px_-14px_rgba(10,10,10,0.14)]"
                >
                  <div className="aspect-[4/3] overflow-hidden bg-neutral-100">
                    <img
                      src={milestone.image}
                      alt={milestone.alt}
                      referrerPolicy="no-referrer"
                      loading="lazy"
                      className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                  </div>
                  <div className="p-5">
                    <p className="text-xs font-semibold uppercase tracking-wider text-[#A68344]">
                      {milestone.era}
                    </p>
                    <h4 className="mt-1 font-display text-base font-bold text-[#0A0A0A]">
                      {milestone.title}
                    </h4>
                    <p className="mt-2 text-xs leading-relaxed text-neutral-600">
                      {milestone.description}
                    </p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Gallery Section */}
      <section
        id="gallery"
        data-reveal-section
        className="bg-white py-12 sm:py-20"
      >
        <div className="mx-auto max-w-[1380px] px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#A68344]">
                Gallery
              </p>
              <h2 className="mt-2 font-display text-3xl font-extrabold tracking-[-0.02em] text-[#0A0A0A] sm:text-5xl">
                Life, Faith &amp; Service
              </h2>
            </div>
            <p className="text-sm text-neutral-600">
              Tap any photograph from our production floor and retail outlet to view closer.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4 sm:gap-5">
            {GALLERY_PHOTOS.slice(0, 8).map((photo, idx) => (
              <button
                key={photo.id}
                type="button"
                onClick={() => setLightboxIdx(idx)}
                aria-label={`Open image: ${photo.caption}`}
                className="group relative aspect-square overflow-hidden rounded-[24px] bg-[#F8F6F1] text-left cursor-pointer"
              >
                <img
                  src={photo.image}
                  alt={photo.caption}
                  referrerPolicy="no-referrer"
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.08]"
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
                <p className="pointer-events-none absolute inset-x-3 bottom-3 text-xs font-medium text-white opacity-0 transition-opacity duration-300 group-hover:opacity-100 line-clamp-2">
                  {photo.caption}
                </p>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Gallery Lightbox Modal */}
      <AnimatePresence>
        {lightboxIdx !== null && (
          <div
            data-lenis-prevent
            className="fixed inset-0 z-[90] flex items-center justify-center bg-black/85 p-4 backdrop-blur-sm"
            role="dialog"
            aria-modal="true"
            aria-label="Gallery photo viewer"
          >
            <button
              type="button"
              onClick={() => setLightboxIdx(null)}
              aria-label="Close gallery viewer"
              className="absolute right-4 top-4 inline-flex h-10 w-10 items-center justify-center rounded-full bg-white/15 text-white hover:bg-[#C9A86A] hover:text-[#0A0A0A] transition-colors cursor-pointer"
            >
              <X className="h-5 w-5" aria-hidden="true" />
            </button>

            <button
              type="button"
              onClick={() =>
                setLightboxIdx(
                  (lightboxIdx - 1 + GALLERY_PHOTOS.length) % GALLERY_PHOTOS.length
                )
              }
              aria-label="Previous gallery photo"
              className="absolute left-3 sm:left-6 inline-flex h-11 w-11 items-center justify-center rounded-full bg-white/15 text-white hover:bg-[#C9A86A] hover:text-[#0A0A0A] transition-colors cursor-pointer"
            >
              <ChevronLeft className="h-5 w-5" aria-hidden="true" />
            </button>

            <motion.div
              key={GALLERY_PHOTOS[lightboxIdx].id}
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              className="max-w-3xl text-center"
            >
              <img
                src={GALLERY_PHOTOS[lightboxIdx].image}
                alt={GALLERY_PHOTOS[lightboxIdx].caption}
                referrerPolicy="no-referrer"
                className="max-h-[75vh] w-auto mx-auto rounded-[24px] object-contain shadow-2xl"
              />
              <p className="mt-4 text-sm font-medium text-white/90">
                {GALLERY_PHOTOS[lightboxIdx].caption}
              </p>
            </motion.div>

            <button
              type="button"
              onClick={() => setLightboxIdx((lightboxIdx + 1) % GALLERY_PHOTOS.length)}
              aria-label="Next gallery photo"
              className="absolute right-3 sm:right-6 inline-flex h-11 w-11 items-center justify-center rounded-full bg-white/15 text-white hover:bg-[#C9A86A] hover:text-[#0A0A0A] transition-colors cursor-pointer"
            >
              <ChevronRight className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}
