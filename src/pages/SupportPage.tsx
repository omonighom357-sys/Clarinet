import { useState } from 'react';
import {
  CheckCircle2,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  RefreshCw,
  ShieldCheck,
  Truck,
} from 'lucide-react';
import {
  DEFAULT_WHATSAPP_URL,
  EMAIL_ADDRESS,
  OUTLET_ADDRESS,
  PHONE_PRIMARY,
  PHONE_PRIMARY_HREF,
  PHONE_SECONDARY,
  PHONE_SECONDARY_HREF,
  WHATSAPP_DISPLAY,
  WHATSAPP_NUMBER,
} from '../data/catalog';
import { AppRoute } from '../utils/router';

interface SupportPageProps {
  onNavigate: (route: AppRoute) => void;
}

const POLICIES = [
  {
    icon: Truck,
    title: 'Lagos & Nationwide Delivery',
    detail:
      'Orders placed for Lagos addresses above ₦20,000 qualify for FREE Lagos delivery. Orders under ₦20,000 within Lagos attract a modest dispatch fee confirmed prior to dispatch. Deliveries across all 36 Nigerian states typically arrive within 2–5 business days via verified logistics partners.',
  },
  {
    icon: ShieldCheck,
    title: 'Pay on Delivery & Bank Transfer',
    detail:
      'Customers within Lagos may select Pay on Delivery or Bank Transfer at checkout. Interstate and bulk wholesale dispatches are confirmed via verified Bank Transfer before waybill dispatch from Claret Plaza.',
  },
  {
    icon: RefreshCw,
    title: 'Damaged Item & Replacement Guarantee',
    detail:
      'Every bottle, detergent pack, and Candela Claret candle carton is inspected before leaving Claret Plaza. If an item arrives damaged or leaks in transit, notify our support desk within 48 hours with a quick photo and our team will arrange prompt replacement.',
  },
];

export function SupportPage({ onNavigate }: SupportPageProps) {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [topic, setTopic] = useState('Order Status / Delivery');
  const [orderRef, setOrderRef] = useState('');
  const [message, setMessage] = useState('');
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [preparedSupport, setPreparedSupport] = useState<string | null>(null);

  const handleSupportSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || phone.trim().length < 7 || !message.trim()) {
      setErrorMsg('Please enter your name, phone number, and how our team can assist you.');
      return;
    }
    setErrorMsg(null);
    const body = [
      'Hello CMF Clotet Ventures Support,',
      `Customer Name: ${name.trim()}`,
      `Phone / WhatsApp: ${phone.trim()}`,
      `Topic: ${topic}`,
      ...(orderRef.trim() ? [`Order Reference: ${orderRef.trim()}`] : []),
      `Message: ${message.trim()}`,
    ].join('\n');
    setPreparedSupport(body);
  };

  return (
    <div className="bg-[#F7F4ED]">
      {/* Dark Architectural Header */}
      <section className="bg-[#0A0A0A] py-14 sm:py-20 text-[#F7F4ED]">
        <div className="mx-auto max-w-[1380px] px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#C9A86A]">
            Customer Care &amp; Policies
          </p>
          <h1 className="mt-3 font-editorial text-4xl font-semibold tracking-tight text-white sm:text-6xl leading-[1.06] text-balance max-w-3xl">
            Direct Care from{' '}
            <span className="italic text-[#C9A86A]">Claret Plaza, Ojodu Berger</span>
          </h1>
          <p className="mt-5 max-w-2xl text-base leading-[1.7] text-neutral-300">
            Whether you are tracking a Lagos delivery, arranging parish restocks, or resolving a
            damaged carton, speak directly with our CMF Clotet Ventures team — no automated hoops.
          </p>
        </div>
      </section>

      {/* Delivery, Payment & Returns Policies */}
      <section className="py-14 sm:py-20">
        <div className="mx-auto max-w-[1380px] px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
            {POLICIES.map((policy) => {
              const Icon = policy.icon;
              return (
                <article
                  key={policy.title}
                  className="rounded-[26px] border border-black/8 bg-white p-7 shadow-[0_12px_36px_-16px_rgba(10,10,10,0.08)]"
                >
                  <div className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-[#0A0A0A] text-[#C9A86A]">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <h2 className="mt-5 font-editorial text-2xl font-semibold text-[#0A0A0A]">
                    {policy.title}
                  </h2>
                  <p className="mt-3 text-sm leading-[1.7] text-neutral-600">{policy.detail}</p>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* Direct Outlet Contact & Support Request Builder */}
      <section className="bg-white py-14 sm:py-20 border-t border-black/8">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start">
            <div className="lg:col-span-5 space-y-5">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#8C6B32]">
                  Visit or Reach Us
                </p>
                <h2 className="mt-2 font-editorial text-3xl sm:text-4xl font-semibold text-[#0A0A0A]">
                  CMF Clotet Ventures Desk
                </h2>
              </div>

              <div className="rounded-[24px] border border-black/8 bg-[#FAF8F4] p-6 space-y-4 text-sm">
                <div className="flex items-start gap-3">
                  <MapPin className="h-5 w-5 text-[#8C6B32] shrink-0 mt-0.5" aria-hidden="true" />
                  <div>
                    <p className="text-xs font-bold uppercase tracking-wider text-neutral-500">
                      Retail &amp; Dispatch Outlet
                    </p>
                    <p className="mt-0.5 font-semibold text-[#0A0A0A]">{OUTLET_ADDRESS}</p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Phone className="h-5 w-5 text-[#8C6B32] shrink-0 mt-0.5" aria-hidden="true" />
                  <div>
                    <p className="text-xs font-bold uppercase tracking-wider text-neutral-500">
                      Telephone Lines
                    </p>
                    <div className="mt-1 flex flex-wrap gap-x-4 gap-y-1 font-display font-bold tabular-nums text-[#0A0A0A]">
                      <a href={PHONE_PRIMARY_HREF} className="hover:text-[#8C6B32]">
                        {PHONE_PRIMARY}
                      </a>
                      <a href={PHONE_SECONDARY_HREF} className="hover:text-[#8C6B32]">
                        {PHONE_SECONDARY}
                      </a>
                    </div>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <MessageCircle
                    className="h-5 w-5 text-[#25D366] shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <div>
                    <p className="text-xs font-bold uppercase tracking-wider text-neutral-500">
                      WhatsApp Customer Care
                    </p>
                    <a
                      href={DEFAULT_WHATSAPP_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-0.5 inline-block font-display font-bold tabular-nums text-[#0A0A0A] underline decoration-[#25D366] underline-offset-4 hover:text-[#15803D]"
                    >
                      {WHATSAPP_DISPLAY}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Mail className="h-5 w-5 text-[#8C6B32] shrink-0 mt-0.5" aria-hidden="true" />
                  <div>
                    <p className="text-xs font-bold uppercase tracking-wider text-neutral-500">
                      Email Address
                    </p>
                    <a
                      href={`mailto:${EMAIL_ADDRESS}`}
                      className="mt-0.5 inline-block font-semibold text-[#0A0A0A] hover:text-[#8C6B32]"
                    >
                      {EMAIL_ADDRESS}
                    </a>
                  </div>
                </div>
              </div>

              <button
                type="button"
                onClick={() => onNavigate({ page: 'shop' })}
                className="text-xs font-bold uppercase tracking-wider text-[#8C6B32] underline underline-offset-4 hover:text-[#0A0A0A] cursor-pointer"
              >
                Return to Shopping Catalogue
              </button>
            </div>

            <div className="lg:col-span-7">
              {preparedSupport ? (
                <div className="rounded-[24px] border border-[#C9A86A]/50 bg-[#F7F4ED] p-6 sm:p-8 space-y-5">
                  <div className="flex items-center gap-3">
                    <CheckCircle2 className="h-7 w-7 text-[#15803D] shrink-0" aria-hidden="true" />
                    <div>
                      <h3 className="font-display text-lg font-extrabold text-[#0A0A0A]">
                        Support Message Ready
                      </h3>
                      <p className="text-xs text-neutral-600">
                        Send this message via WhatsApp or Email for direct follow-up from our desk.
                      </p>
                    </div>
                  </div>

                  <pre className="whitespace-pre-wrap rounded-2xl border border-black/10 bg-white p-4 font-sans text-xs leading-relaxed text-neutral-700">
                    {preparedSupport}
                  </pre>

                  <div className="flex flex-col gap-3 sm:flex-row">
                    <a
                      href={`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
                        preparedSupport
                      )}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex h-12 flex-1 items-center justify-center gap-2 rounded-full bg-[#25D366] px-6 text-sm font-extrabold text-[#042F17] hover:bg-[#20BD5A] transition-colors"
                    >
                      <MessageCircle className="h-4 w-4" aria-hidden="true" />
                      <span>Send via WhatsApp</span>
                    </a>

                    <a
                      href={`mailto:${EMAIL_ADDRESS}?subject=${encodeURIComponent(
                        `Customer Support: ${topic}`
                      )}&body=${encodeURIComponent(preparedSupport)}`}
                      className="inline-flex h-12 flex-1 items-center justify-center gap-2 rounded-full bg-[#0A0A0A] px-6 text-sm font-bold text-white hover:bg-[#C9A86A] hover:text-[#0A0A0A] transition-colors"
                    >
                      <Mail className="h-4 w-4" aria-hidden="true" />
                      <span>Send via Email</span>
                    </a>
                  </div>

                  <button
                    type="button"
                    onClick={() => setPreparedSupport(null)}
                    className="text-xs font-semibold text-neutral-600 underline underline-offset-4 hover:text-[#0A0A0A] cursor-pointer"
                  >
                    Edit support note
                  </button>
                </div>
              ) : (
                <form
                  onSubmit={handleSupportSubmit}
                  className="rounded-[24px] border border-black/10 bg-[#FAF8F4] p-6 sm:p-8 space-y-4"
                >
                  <h3 className="font-editorial text-2xl font-semibold text-[#0A0A0A]">
                    Send a Support or Return Request
                  </h3>

                  {errorMsg && (
                    <p
                      role="alert"
                      className="rounded-xl border border-red-200 bg-red-50 px-4 py-2.5 text-xs font-semibold text-red-700"
                    >
                      {errorMsg}
                    </p>
                  )}

                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="sup-name"
                        className="block text-xs font-bold uppercase tracking-wider text-neutral-600"
                      >
                        Your Name *
                      </label>
                      <input
                        id="sup-name"
                        type="text"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="e.g. Chinyere Okafor"
                        className="mt-1.5 w-full rounded-xl border border-black/15 bg-white px-3.5 py-2.5 text-sm focus:border-[#C9A86A] focus:outline-none"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="sup-phone"
                        className="block text-xs font-bold uppercase tracking-wider text-neutral-600"
                      >
                        Phone / WhatsApp *
                      </label>
                      <input
                        id="sup-phone"
                        type="tel"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="e.g. 08068781383"
                        className="mt-1.5 w-full rounded-xl border border-black/15 bg-white px-3.5 py-2.5 text-sm focus:border-[#C9A86A] focus:outline-none"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="sup-topic"
                        className="block text-xs font-bold uppercase tracking-wider text-neutral-600"
                      >
                        Topic
                      </label>
                      <select
                        id="sup-topic"
                        value={topic}
                        onChange={(e) => setTopic(e.target.value)}
                        className="mt-1.5 w-full rounded-xl border border-black/15 bg-white px-3 py-2.5 text-sm focus:border-[#C9A86A] focus:outline-none"
                      >
                        <option value="Order Status / Delivery">Order Status / Delivery</option>
                        <option value="Return / Transit Replacement">
                          Return / Transit Replacement
                        </option>
                        <option value="Candela Claret Custom / Parish Inquiry">
                          Candela Claret Custom / Parish Inquiry
                        </option>
                        <option value="General Product Question">General Product Question</option>
                      </select>
                    </div>

                    <div>
                      <label
                        htmlFor="sup-ref"
                        className="block text-xs font-bold uppercase tracking-wider text-neutral-600"
                      >
                        Order Reference (Optional)
                      </label>
                      <input
                        id="sup-ref"
                        type="text"
                        value={orderRef}
                        onChange={(e) => setOrderRef(e.target.value)}
                        placeholder="e.g. CMF-123456"
                        className="mt-1.5 w-full rounded-xl border border-black/15 bg-white px-3.5 py-2.5 text-sm focus:border-[#C9A86A] focus:outline-none"
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="sup-message"
                      className="block text-xs font-bold uppercase tracking-wider text-neutral-600"
                    >
                      How Can We Help? *
                    </label>
                    <textarea
                      id="sup-message"
                      rows={3}
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="Describe your order, delivery location, or question"
                      className="mt-1.5 w-full rounded-xl border border-black/15 bg-white px-3.5 py-2.5 text-sm focus:border-[#C9A86A] focus:outline-none"
                    />
                  </div>

                  <button
                    type="submit"
                    className="inline-flex h-12 w-full items-center justify-center rounded-full bg-[#0A0A0A] px-7 text-sm font-bold text-white transition-all hover:bg-[#C9A86A] hover:text-[#0A0A0A] cursor-pointer"
                  >
                    Prepare Support Request
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
