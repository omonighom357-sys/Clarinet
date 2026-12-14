import { Globe, Mail, MapPin, MessageCircle, Phone, Truck } from 'lucide-react';
import {
  CATEGORIES,
  DEFAULT_WHATSAPP_URL,
  EMAIL_ADDRESS,
  OUTLET_ADDRESS,
  PHONE_PRIMARY,
  PHONE_PRIMARY_HREF,
  PHONE_SECONDARY,
  PHONE_SECONDARY_HREF,
  ProductCategory,
  WEBSITE_URL,
  WHATSAPP_DISPLAY,
} from '../data/catalog';

import { AppRoute } from '../utils/router';

interface FinalCTAAndFooterProps {
  onNavigate: (route: AppRoute) => void;
  onSelectCategory: (cat: ProductCategory) => void;
  hasMobileCartBar: boolean;
}

export function FinalCTAAndFooter({
  onNavigate,
  onSelectCategory,
  hasMobileCartBar,
}: FinalCTAAndFooterProps) {
  return (
    <>
      {/* Big Black Final CTA & Contact Section */}
      <section
        id="contact"
        data-reveal-section
        className="bg-[#0A0A0A] py-14 sm:py-24 text-white"
      >
        <div className="mx-auto max-w-[1380px] px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#C9A86A]">
                Place Your Order Today
              </p>
              <h2 className="mt-3 font-editorial text-4xl font-semibold tracking-tight text-white sm:text-6xl text-balance">
                Ready to <span className="italic text-[#C9A86A]">Shop?</span>
              </h2>
              <p className="mt-5 max-w-lg text-base leading-[1.6] text-neutral-300">
                Order directly online or speak with CMF Clotet Ventures on WhatsApp. Retail packs,
                parish supplies, and wholesale cartons delivered nationwide.
              </p>

              <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
                <a
                  href="#/shop"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate({ page: 'shop' });
                  }}
                  className="inline-flex h-12 sm:h-13 w-full items-center justify-center rounded-full bg-white px-8 text-sm font-bold text-[#0A0A0A] transition-all duration-200 hover:scale-[1.03] hover:bg-[#C9A86A] sm:w-auto"
                >
                  Shop Now
                </a>
                <a
                  href={DEFAULT_WHATSAPP_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-12 sm:h-13 w-full items-center justify-center gap-2 rounded-full bg-[#25D366] px-8 text-sm font-extrabold text-[#042F17] transition-all duration-200 hover:scale-[1.03] hover:bg-[#20BD5A] sm:w-auto"
                >
                  <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  <span>Place Order on WhatsApp</span>
                </a>
              </div>
            </div>

            {/* Complete Contact Cards */}
            <ul className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:col-span-6">
              <li>
                <a
                  href={PHONE_PRIMARY_HREF}
                  className="flex items-center gap-4 rounded-[20px] border border-white/10 bg-white/[0.04] p-4 transition-colors hover:border-[#C9A86A]/50 hover:bg-white/[0.08]"
                >
                  <Phone className="h-5 w-5 text-[#C9A86A] shrink-0" aria-hidden="true" />
                  <div>
                    <p className="text-xs text-neutral-400">Phone</p>
                    <p className="font-display text-sm font-bold text-white tabular-nums">
                      {PHONE_PRIMARY}
                    </p>
                  </div>
                </a>
              </li>

              <li>
                <a
                  href={PHONE_SECONDARY_HREF}
                  className="flex items-center gap-4 rounded-[20px] border border-white/10 bg-white/[0.04] p-4 transition-colors hover:border-[#C9A86A]/50 hover:bg-white/[0.08]"
                >
                  <Phone className="h-5 w-5 text-[#C9A86A] shrink-0" aria-hidden="true" />
                  <div>
                    <p className="text-xs text-neutral-400">Phone</p>
                    <p className="font-display text-sm font-bold text-white tabular-nums">
                      {PHONE_SECONDARY}
                    </p>
                  </div>
                </a>
              </li>

              <li>
                <a
                  href={DEFAULT_WHATSAPP_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-4 rounded-[20px] border border-[#25D366]/40 bg-[#25D366]/10 p-4 transition-colors hover:bg-[#25D366]/20"
                >
                  <MessageCircle className="h-5 w-5 text-[#25D366] shrink-0" aria-hidden="true" />
                  <div>
                    <p className="text-xs text-neutral-300">WhatsApp</p>
                    <p className="font-display text-sm font-bold text-white tabular-nums">
                      {WHATSAPP_DISPLAY}
                    </p>
                  </div>
                </a>
              </li>

              <li>
                <a
                  href={`mailto:${EMAIL_ADDRESS}`}
                  className="flex items-center gap-4 rounded-[20px] border border-white/10 bg-white/[0.04] p-4 transition-colors hover:border-[#C9A86A]/50 hover:bg-white/[0.08]"
                >
                  <Mail className="h-5 w-5 text-[#C9A86A] shrink-0" aria-hidden="true" />
                  <div className="min-w-0">
                    <p className="text-xs text-neutral-400">Email</p>
                    <p className="font-display text-sm font-bold text-white truncate">
                      {EMAIL_ADDRESS}
                    </p>
                  </div>
                </a>
              </li>

              <li>
                <a
                  href={WEBSITE_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-4 rounded-[20px] border border-white/10 bg-white/[0.04] p-4 transition-colors hover:border-[#C9A86A]/50 hover:bg-white/[0.08]"
                >
                  <Globe className="h-5 w-5 text-[#C9A86A] shrink-0" aria-hidden="true" />
                  <div className="min-w-0">
                    <p className="text-xs text-neutral-400">Website</p>
                    <p className="font-display text-sm font-bold text-white truncate">
                      cmfclotetventures.com.ng
                    </p>
                  </div>
                </a>
              </li>

              <li>
                <div className="flex items-center gap-4 rounded-[20px] border border-white/10 bg-white/[0.04] p-4">
                  <Truck className="h-5 w-5 text-[#C9A86A] shrink-0" aria-hidden="true" />
                  <div>
                    <p className="text-xs text-neutral-400">Delivery</p>
                    <p className="font-display text-sm font-bold text-white">
                      Nationwide · Wholesale &amp; Retail
                    </p>
                  </div>
                </div>
              </li>

              <li className="sm:col-span-2">
                <div className="flex items-start gap-4 rounded-[20px] border border-white/10 bg-white/[0.04] p-4">
                  <MapPin className="mt-0.5 h-5 w-5 text-[#C9A86A] shrink-0" aria-hidden="true" />
                  <div>
                    <p className="text-xs text-neutral-400">Retail Outlet</p>
                    <p className="font-display text-sm font-bold text-white">{OUTLET_ADDRESS}</p>
                  </div>
                </div>
              </li>
            </ul>
          </div>
        </div>
      </section>

      {/* Complete Luxury Footer */}
      <footer
        className={`border-t border-white/10 bg-[#0A0A0A] pt-14 text-neutral-300 ${
          hasMobileCartBar ? 'pb-28 md:pb-10' : 'pb-10'
        }`}
      >
        <div className="mx-auto max-w-[1380px] px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-10 pb-12 sm:grid-cols-2 lg:grid-cols-4 border-b border-white/10">
            <div>
              <div className="flex items-center gap-3">
                <img
                  src="/images/cmf-logo.png"
                  alt="The Claretian Missionaries (CMF) emblem"
                  referrerPolicy="no-referrer"
                  className="h-10 w-10 rounded-full bg-white p-0.5 object-contain"
                />
                <div>
                  <p className="font-display text-base font-bold text-white">CMF Clotet Ventures</p>
                  <p className="text-xs text-[#C9A86A]">West Nigeria Delegation</p>
                </div>
              </div>
              <p className="mt-4 text-xs leading-relaxed text-neutral-400">
                Clotet home care products and Candela Claret candles, produced and packaged by the
                Claretian Missionaries. {OUTLET_ADDRESS}
              </p>
            </div>

            <div>
              <h3 className="font-display text-sm font-bold text-white">Explore</h3>
              <ul className="mt-4 space-y-2.5 text-sm">
                <li>
                  <a
                    href="#/"
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate({ page: 'home' });
                    }}
                    className="hover:text-[#C9A86A] transition-colors"
                  >
                    Home
                  </a>
                </li>
                <li>
                  <a
                    href="#/shop"
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate({ page: 'shop' });
                    }}
                    className="hover:text-[#C9A86A] transition-colors"
                  >
                    Shop Collection
                  </a>
                </li>
                <li>
                  <a
                    href="#/wholesale"
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate({ page: 'wholesale' });
                    }}
                    className="hover:text-[#C9A86A] transition-colors"
                  >
                    Wholesale &amp; Price List
                  </a>
                </li>
                <li>
                  <a
                    href="#/story"
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate({ page: 'story' });
                    }}
                    className="hover:text-[#C9A86A] transition-colors"
                  >
                    Our Story &amp; Gallery
                  </a>
                </li>
                <li>
                  <a
                    href="#/support"
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate({ page: 'support' });
                    }}
                    className="hover:text-[#C9A86A] transition-colors"
                  >
                    Support &amp; Delivery
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="font-display text-sm font-bold text-white">Categories</h3>
              <ul className="mt-4 space-y-2.5 text-sm">
                {CATEGORIES.filter((c) => c.id !== 'All').map((cat) => (
                  <li key={cat.id}>
                    <a
                      href="#/shop"
                      onClick={(e) => {
                        e.preventDefault();
                        onSelectCategory(cat.id);
                        onNavigate({ page: 'shop' });
                      }}
                      className="hover:text-[#C9A86A] transition-colors"
                    >
                      {cat.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="font-display text-sm font-bold text-white">Order &amp; Payment</h3>
              <ul className="mt-4 space-y-2.5 text-sm">
                <li>
                  <a href={PHONE_PRIMARY_HREF} className="hover:text-[#C9A86A] transition-colors">
                    Call {PHONE_PRIMARY}
                  </a>
                </li>
                <li>
                  <a href={PHONE_SECONDARY_HREF} className="hover:text-[#C9A86A] transition-colors">
                    Call {PHONE_SECONDARY}
                  </a>
                </li>
                <li>
                  <a
                    href={`mailto:${EMAIL_ADDRESS}`}
                    className="hover:text-[#C9A86A] transition-colors"
                  >
                    {EMAIL_ADDRESS}
                  </a>
                </li>
                <li>
                  <a
                    href={WEBSITE_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-[#C9A86A] transition-colors"
                  >
                    cmfclotetventures.com.ng
                  </a>
                </li>
              </ul>
              <div className="mt-5 flex flex-wrap gap-2 text-[11px] font-semibold text-neutral-300">
                <span className="rounded-md border border-white/15 px-2.5 py-1">Bank Transfer</span>
                <span className="rounded-md border border-white/15 px-2.5 py-1">Pay on Delivery</span>
                <span className="rounded-md border border-white/15 px-2.5 py-1">WhatsApp Order</span>
              </div>
            </div>
          </div>

          <div className="mt-8 flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
            <blockquote className="text-xs italic text-[#C9A86A]">
              “Let all that you do be done in love.” — 1 Corinthians 16:14
            </blockquote>
            <p className="text-xs text-neutral-500">
              © 2026 The Claretian Missionaries (CMF) · CMF Clotet Ventures. All rights reserved.
            </p>
          </div>
        </div>
      </footer>

      {/* Always-visible Green #25D366 WhatsApp Floating Button (lifts cleanly above mobile sticky View Cart bar when cart has items) */}
      <a
        href={DEFAULT_WHATSAPP_URL}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat with The Claretian Missionaries on WhatsApp"
        className={`fixed right-4 sm:right-5 z-40 inline-flex h-12 w-12 sm:h-13 sm:w-auto items-center justify-center gap-2 rounded-full bg-[#25D366] sm:px-5 text-sm font-extrabold text-[#042F17] shadow-[0_12px_32px_rgba(37,211,102,0.42)] transition-all duration-200 hover:scale-[1.03] hover:bg-[#20BD5A] ${
          hasMobileCartBar ? 'bottom-20 md:bottom-5' : 'bottom-4 sm:bottom-5'
        }`}
      >
        <MessageCircle className="h-5 w-5" aria-hidden="true" />
        <span className="hidden sm:inline">Chat on WhatsApp</span>
      </a>
    </>
  );
}
