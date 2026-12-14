import { useState } from 'react';
import { ArrowRight, ArrowUpRight, MessageCircle } from 'lucide-react';
import { motion } from 'motion/react';
import { DEFAULT_WHATSAPP_URL, HERO_SLIDES } from '../data/catalog';
import { AppRoute } from '../utils/router';
import { MagneticButton } from './MagneticButton';

interface HeroProps {
  onNavigate: (route: AppRoute) => void;
}

const LINE_ONE = ['Cleanliness', 'is'];
const LINE_TWO = ['Close', 'to', 'Godliness'];

export function Hero({ onNavigate }: HeroProps) {
  const [activeSlideIndex, setActiveSlideIndex] = useState(0);
  const currentSlide = HERO_SLIDES[activeSlideIndex];

  return (
    <section
      id="home"
      className="relative overflow-hidden bg-[#F7F4ED] pt-8 pb-14 sm:pt-12 sm:pb-20 lg:pt-16 lg:pb-24"
    >
      <div className="mx-auto max-w-[1380px] px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left: Masked Editorial Typography + Magnetic CTAs + Spec Bar */}
          <div className="lg:col-span-6">
            <motion.p
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45 }}
              className="mb-3 text-xs font-semibold tracking-[0.2em] uppercase text-[#8C6B32]"
            >
              Claretian Missionaries · CMF West Nigeria Delegation
            </motion.p>

            <h1 className="text-[44px] leading-[1.01] tracking-[-0.025em] text-[#0A0A0A] sm:text-6xl lg:text-[72px] xl:text-[80px] text-balance">
              <span className="block font-display font-extrabold">
                {LINE_ONE.map((word, index) => (
                  <span key={word} className="inline-block overflow-hidden align-bottom mr-[0.22em]">
                    <motion.span
                      initial={{ y: '105%', opacity: 0 }}
                      animate={{ y: 0, opacity: 1 }}
                      transition={{
                        duration: 0.65,
                        delay: 0.05 + index * 0.08,
                        ease: [0.16, 1, 0.3, 1],
                      }}
                      className="inline-block"
                    >
                      {word}
                    </motion.span>
                  </span>
                ))}
              </span>
              <span className="block font-editorial italic font-semibold text-[#8C6B32] mt-1">
                {LINE_TWO.map((word, index) => (
                  <span key={word} className="inline-block overflow-hidden align-bottom mr-[0.2em]">
                    <motion.span
                      initial={{ y: '105%', opacity: 0 }}
                      animate={{ y: 0, opacity: 1 }}
                      transition={{
                        duration: 0.7,
                        delay: 0.22 + index * 0.08,
                        ease: [0.16, 1, 0.3, 1],
                      }}
                      className="inline-block"
                    >
                      {word}
                    </motion.span>
                  </span>
                ))}
              </span>
            </h1>

            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.45, ease: [0.16, 1, 0.3, 1] }}
              className="mt-5 max-w-xl text-base leading-[1.65] text-neutral-700 sm:text-lg"
            >
              Clotet &amp; Candela Claret — premium home care formulations and devotional candles
              crafted in Lagos by the Claretian Missionaries. Every purchase sustains ministry,
              formation, and community outreach across Nigeria.
            </motion.p>

            {/* Primary Magnetic CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.55, ease: [0.16, 1, 0.3, 1] }}
              className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center"
            >
              <MagneticButton className="w-full sm:w-auto">
                <a
                  href="#/shop"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate({ page: 'shop' });
                  }}
                  className="group inline-flex h-12 sm:h-13 w-full items-center justify-center gap-2 rounded-full bg-[#0A0A0A] px-8 text-sm font-bold text-white shadow-[0_14px_30px_-10px_rgba(10,10,10,0.4)] transition-all duration-200 hover:bg-[#C9A86A] hover:text-[#0A0A0A] sm:w-auto whitespace-nowrap"
                >
                  <span>Shop Collection</span>
                  <ArrowRight
                    className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
                    aria-hidden="true"
                  />
                </a>
              </MagneticButton>

              <MagneticButton className="w-full sm:w-auto">
                <a
                  href={DEFAULT_WHATSAPP_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-12 sm:h-13 w-full items-center justify-center gap-2 rounded-full bg-[#25D366] px-7 text-sm font-extrabold text-[#042F17] shadow-sm transition-all duration-200 hover:bg-[#20BD5A] sm:w-auto whitespace-nowrap"
                >
                  <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  <span>Order on WhatsApp</span>
                </a>
              </MagneticButton>
            </motion.div>

            {/* Trust Line + Unboxed Architectural Spec Grid */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.65, delay: 0.68 }}
              className="mt-8 border-t border-black/10 pt-5 pr-12 sm:pr-0 max-w-lg"
            >
              <p className="text-xs sm:text-sm font-semibold text-neutral-700">
                Since 2023
                <span className="mx-2 text-[#8C6B32]" aria-hidden="true">
                  •
                </span>
                NAFDAC-Conscious
                <span className="mx-2 text-[#8C6B32]" aria-hidden="true">
                  •
                </span>
                Pay on Delivery
              </p>

              <dl className="mt-4 grid grid-cols-3 gap-3 sm:gap-6">
                <div>
                  <dt className="text-[11px] font-medium uppercase tracking-wider text-neutral-500">
                    Range
                  </dt>
                  <dd className="mt-0.5 font-display text-sm font-bold text-[#0A0A0A] sm:text-base">
                    Clotet–Candela
                  </dd>
                </div>
                <div>
                  <dt className="text-[11px] font-medium uppercase tracking-wider text-neutral-500">
                    Supply
                  </dt>
                  <dd className="mt-0.5 font-display text-sm font-bold text-[#0A0A0A] sm:text-base">
                    Wholesale &amp; Retail
                  </dd>
                </div>
                <div>
                  <dt className="text-[11px] font-medium uppercase tracking-wider text-neutral-500">
                    Logistics
                  </dt>
                  <dd className="mt-0.5 font-display text-sm font-bold text-[#0A0A0A] sm:text-base">
                    Nationwide
                  </dd>
                </div>
              </dl>
            </motion.div>
          </div>

          {/* Right: Architectural 28px Studio Showcase + Direct PDP Link */}
          <div className="lg:col-span-6">
            <motion.div
              initial={{ opacity: 0, scale: 1.03 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1] }}
              data-cursor={currentSlide.productId ? 'view' : undefined}
              className="relative overflow-hidden rounded-[28px] bg-white shadow-[0_32px_72px_-20px_rgba(10,10,10,0.2)] ring-1 ring-black/6"
            >
              <div
                data-parallax-img
                className="relative aspect-[4/3] w-full overflow-hidden bg-white"
              >
                <motion.img
                  key={currentSlide.id}
                  src={currentSlide.image}
                  alt={currentSlide.alt}
                  referrerPolicy="no-referrer"
                  initial={{ scale: 1.07, opacity: 0.85 }}
                  animate={{ scale: 1, opacity: 1 }}
                  transition={{ duration: 1.35, ease: [0.16, 1, 0.3, 1] }}
                  className="h-full w-full object-cover animate-ken-burns"
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/82 via-black/22 to-transparent" />

                <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 p-6 sm:p-8 text-white">
                  <div className="min-w-0">
                    <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#C9A86A]">
                      Featured Showcase
                    </p>
                    <p className="mt-1 font-editorial text-2xl font-semibold sm:text-3xl leading-tight">
                      {currentSlide.title}
                    </p>
                    <p className="mt-1 text-xs sm:text-sm text-white/85 truncate">
                      {currentSlide.subtitle}
                    </p>
                  </div>

                  {currentSlide.productId && (
                    <button
                      type="button"
                      onClick={() =>
                        onNavigate({ page: 'product', productId: currentSlide.productId! })
                      }
                      aria-label={`Inspect ${currentSlide.title}`}
                      className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-white/15 text-white backdrop-blur-md ring-1 ring-white/25 transition-all hover:scale-105 hover:bg-[#C9A86A] hover:text-[#0A0A0A] cursor-pointer"
                    >
                      <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                    </button>
                  )}
                </div>
              </div>
            </motion.div>

            {/* Interactive Showcase Switcher */}
            <div
              className="mt-4 grid grid-cols-6 gap-2"
              role="tablist"
              aria-label="Hero showcase products"
            >
              {HERO_SLIDES.map((slide, idx) => {
                const isActive = idx === activeSlideIndex;
                return (
                  <button
                    key={slide.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    aria-label={slide.alt}
                    onClick={() => setActiveSlideIndex(idx)}
                    className={`group relative overflow-hidden rounded-xl border-2 bg-white transition-all duration-200 cursor-pointer ${
                      isActive
                        ? 'border-[#C9A86A] shadow-md scale-[1.03]'
                        : 'border-transparent opacity-70 hover:opacity-100'
                    }`}
                  >
                    <img
                      src={slide.image}
                      alt=""
                      referrerPolicy="no-referrer"
                      className="aspect-square w-full object-cover"
                    />
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
