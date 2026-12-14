import { useEffect, useRef, useState } from 'react';
import { ArrowRight, ChevronLeft, ChevronRight, X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  GALLERY_PHOTOS,
  JOURNEY_MILESTONES,
  QUOTES,
} from '../data/catalog';
import { AppRoute } from '../utils/router';

gsap.registerPlugin(ScrollTrigger);

interface StoryPageProps {
  onNavigate: (route: AppRoute) => void;
}

export function StoryPage({ onNavigate }: StoryPageProps) {
  const [activeMilestoneIdx, setActiveMilestoneIdx] = useState(0);
  const [activeQuoteIdx, setActiveQuoteIdx] = useState(0);
  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null);
  const timelineRef = useRef<HTMLDivElement>(null);

  const activeMilestone = JOURNEY_MILESTONES[activeMilestoneIdx] ?? JOURNEY_MILESTONES[0];
  const activeQuote = QUOTES[activeQuoteIdx] ?? QUOTES[0];

  // Synchronize pinned story visual with desktop scroll position using GSAP ScrollTrigger
  useEffect(() => {
    const container = timelineRef.current;
    if (!container) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      const steps = gsap.utils.toArray<HTMLElement>('[data-story-step]', container);
      steps.forEach((step, index) => {
        ScrollTrigger.create({
          trigger: step,
          start: 'top center',
          end: 'bottom center',
          onEnter: () => setActiveMilestoneIdx(index),
          onEnterBack: () => setActiveMilestoneIdx(index),
        });
      });
    }, container);

    return () => ctx.revert();
  }, []);

  // Lightbox keyboard handling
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
    <div className="bg-[#F7F4ED]">
      {/* Dark Architectural Editorial Header */}
      <section className="bg-[#0A0A0A] py-14 sm:py-20 text-[#F7F4ED]">
        <div className="mx-auto max-w-[1380px] px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-14">
            <div className="lg:col-span-7">
              <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#C9A86A]">
                Claretian Heritage · Est. 1849
              </p>
              <h1 className="mt-3 font-editorial text-4xl font-semibold tracking-tight text-white sm:text-6xl leading-[1.05] text-balance">
                The Claretian Missionaries{' '}
                <span className="italic text-[#C9A86A]">
                  Sons of the Immaculate Heart of Mary
                </span>
              </h1>
              <p className="mt-6 max-w-2xl text-base leading-[1.7] text-neutral-300">
                We are a Catholic missionary congregation serving families across Nigeria through
                worship, formation, and practical care. On 20 October 2023, the CMF West Nigeria
                Delegation began the Clotet–Candela project: a self-sustaining enterprise designed
                to fund our mission while serving everyday homes.
              </p>
              <p className="mt-4 max-w-2xl text-base leading-[1.7] text-neutral-300">
                Pioneered by <strong className="text-white">Bro. Pam Weng James, CMF</strong>, and
                commissioned by the Major Superior,{' '}
                <strong className="text-white">
                  VRF Augustine Mabsegun Medaiyedu-Ambrose, CMF
                </strong>
                , the venture produces Clotet home care products and Candela Claret candles —
                crafted with love and integrity.
              </p>
            </div>

            <div className="lg:col-span-5">
              <div className="overflow-hidden rounded-[26px] border border-white/10 bg-white/[0.04] p-3">
                <div className="overflow-hidden rounded-[20px]">
                  <img
                    src="/images/story-staff-storefront.jpg"
                    alt="Pioneer Clotet Ventures staff outside the Claret Plaza retail outlet"
                    referrerPolicy="no-referrer"
                    className="aspect-[4/3] w-full object-cover"
                  />
                </div>
                <div className="flex items-center justify-between px-3 pt-4 pb-2 text-xs">
                  <div>
                    <p className="font-display font-bold text-white">Claret Plaza Retail Outlet</p>
                    <p className="text-neutral-400">Yakoyo Bus-Stop, Ojodu Berger, Lagos</p>
                  </div>
                  <span className="font-semibold uppercase tracking-wider text-[#C9A86A]">
                    Since 20 Oct 2023
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Pinned Editorial Timeline across All 7 Milestones */}
      <section ref={timelineRef} className="py-14 sm:py-24">
        <div className="mx-auto max-w-[1380px] px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#8C6B32]">
              Chronicle of Craft
            </p>
            <h2 className="mt-2 font-editorial text-3xl font-semibold tracking-tight text-[#0A0A0A] sm:text-5xl">
              From a Prayerful Vision to a Working Factory Floor
            </h2>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start">
            {/* Pinned Desktop Visual Frame */}
            <div className="hidden lg:block lg:col-span-6 lg:sticky lg:top-28">
              <div className="overflow-hidden rounded-[28px] border border-black/8 bg-white p-4 shadow-[0_24px_60px_-20px_rgba(10,10,10,0.14)]">
                <div className="relative aspect-[4/3] overflow-hidden rounded-[20px] bg-[#FAF8F4]">
                  <AnimatePresence mode="wait">
                    <motion.img
                      key={activeMilestone.id}
                      src={activeMilestone.image}
                      alt={activeMilestone.alt}
                      referrerPolicy="no-referrer"
                      initial={{ opacity: 0.35, scale: 1.03 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0.35 }}
                      transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                      className="h-full w-full object-cover"
                    />
                  </AnimatePresence>
                </div>
                <div className="flex items-center justify-between gap-4 px-2 pt-4 pb-1">
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-widest text-[#8C6B32]">
                      {activeMilestone.era}
                    </p>
                    <p className="mt-0.5 font-editorial text-2xl font-semibold text-[#0A0A0A]">
                      {activeMilestone.title}
                    </p>
                  </div>
                  <span className="font-display text-xs font-bold tabular-nums text-neutral-400">
                    0{activeMilestoneIdx + 1} / 0{JOURNEY_MILESTONES.length}
                  </span>
                </div>
              </div>
            </div>

            {/* All 7 Narrative Chapters */}
            <div className="space-y-5 lg:col-span-6">
              {JOURNEY_MILESTONES.map((milestone, index) => {
                const isActive = index === activeMilestoneIdx;
                return (
                  <article
                    key={milestone.id}
                    data-story-step
                    onClick={() => setActiveMilestoneIdx(index)}
                    className={`group rounded-[24px] border p-5 sm:p-7 transition-all duration-300 cursor-pointer ${
                      isActive
                        ? 'border-[#C9A86A] bg-white shadow-[0_20px_46px_-18px_rgba(10,10,10,0.12)]'
                        : 'border-black/8 bg-white/75 hover:border-[#C9A86A]/60 hover:bg-white'
                    }`}
                  >
                    <div className="lg:hidden mb-4 overflow-hidden rounded-[16px] aspect-[16/10] bg-[#FAF8F4]">
                      <img
                        src={milestone.image}
                        alt={milestone.alt}
                        referrerPolicy="no-referrer"
                        loading="lazy"
                        className="h-full w-full object-cover"
                      />
                    </div>
                    <div className="flex items-center justify-between gap-3">
                      <span className="text-xs font-bold uppercase tracking-[0.18em] text-[#8C6B32]">
                        {milestone.era}
                      </span>
                      <span className="font-display text-xs font-bold tabular-nums text-neutral-400">
                        0{index + 1}
                      </span>
                    </div>
                    <h3 className="mt-2 font-editorial text-2xl sm:text-3xl font-semibold text-[#0A0A0A]">
                      {milestone.title}
                    </h3>
                    <p className="mt-2.5 text-sm leading-[1.65] text-neutral-700">
                      {milestone.description}
                    </p>
                  </article>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Mission Quotes Explorer */}
      <section className="bg-white py-14 sm:py-20 border-y border-black/6">
        <div className="mx-auto max-w-[1160px] px-4 sm:px-6 lg:px-8">
          <div className="rounded-[28px] border border-black/8 bg-[#F7F4ED] p-7 sm:p-12">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#8C6B32]">
              In Our Words — What Drives the Work
            </p>
            <blockquote className="mt-5 font-editorial text-3xl sm:text-5xl font-semibold italic leading-snug text-[#0A0A0A] text-balance">
              {activeQuote.quote}
            </blockquote>
            <p className="mt-4 text-sm font-medium text-neutral-600">
              {activeQuote.label} ·{' '}
              <span className="text-[#8C6B32] font-semibold">{activeQuote.source}</span>
            </p>
            <div className="mt-7 flex flex-wrap gap-2">
              {QUOTES.map((q, idx) => (
                <button
                  key={q.id}
                  type="button"
                  onClick={() => setActiveQuoteIdx(idx)}
                  aria-pressed={idx === activeQuoteIdx}
                  className={`rounded-full px-4 py-2 text-xs font-bold transition-all cursor-pointer ${
                    idx === activeQuoteIdx
                      ? 'bg-[#0A0A0A] text-white'
                      : 'bg-white text-[#0A0A0A] border border-black/10 hover:border-[#C9A86A]'
                  }`}
                >
                  {q.label}
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Complete 14-Photo Production & Outlet Gallery */}
      <section className="py-14 sm:py-24">
        <div className="mx-auto max-w-[1380px] px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#8C6B32]">
                Complete Photographic Archive
              </p>
              <h2 className="mt-2 font-editorial text-3xl font-semibold tracking-tight text-[#0A0A0A] sm:text-5xl">
                Life, Faith &amp; Service ({GALLERY_PHOTOS.length} Photographs)
              </h2>
            </div>

            <button
              type="button"
              onClick={() => onNavigate({ page: 'shop' })}
              className="inline-flex h-11 items-center gap-2 rounded-full bg-[#0A0A0A] px-6 text-xs font-bold text-white transition-all hover:bg-[#C9A86A] hover:text-[#0A0A0A] self-start sm:self-end cursor-pointer"
            >
              <span>Shop Our Products</span>
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          </div>

          <div
            data-reveal-stagger
            className="mt-10 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4 sm:gap-5"
          >
            {GALLERY_PHOTOS.map((photo, idx) => (
              <button
                key={photo.id}
                data-stagger-item
                type="button"
                onClick={() => setLightboxIdx(idx)}
                aria-label={`Open image: ${photo.caption}`}
                className="group relative aspect-square overflow-hidden rounded-[22px] bg-white text-left shadow-xs cursor-pointer"
              >
                <img
                  src={photo.image}
                  alt={photo.caption}
                  referrerPolicy="no-referrer"
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.08]"
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/78 via-transparent to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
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
            className="fixed inset-0 z-[90] flex items-center justify-center bg-black/88 p-4 backdrop-blur-sm"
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
                {GALLERY_PHOTOS[lightboxIdx].caption} ({lightboxIdx + 1} /{' '}
                {GALLERY_PHOTOS.length})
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
    </div>
  );
}
