import { useState } from 'react';
import {
  Building2,
  CheckCircle2,
  Mail,
  MessageCircle,
  Package,
  Store,
  Truck,
} from 'lucide-react';
import {
  EMAIL_ADDRESS,
  OUTLET_ADDRESS,
  PRODUCTS,
  Product,
  ProductVariant,
  WHATSAPP_NUMBER,
} from '../data/catalog';
import { CartItem } from '../utils/cart';
import { PriceListSection } from '../components/PriceListSection';

interface WholesalePageProps {
  cart: CartItem[];
  onAddToCart: (
    product: Product,
    variant: ProductVariant,
    quantity: number,
    sourceEl?: HTMLElement | null
  ) => void;
  onUpdateQuantity: (key: string, delta: number) => void;
}

const SUPPLY_PILLARS = [
  {
    icon: Store,
    title: 'Retail & Walk-In Outlet',
    description: `Single packs and family sets ready daily at ${OUTLET_ADDRESS}.`,
  },
  {
    icon: Building2,
    title: 'Parishes & Institutions',
    description:
      'Monthly carton replenishment of Candela Claret candles, detergents, and liquid soaps for parishes, schools, and chaplaincies.',
  },
  {
    icon: Package,
    title: 'Supermarkets & Stockists',
    description:
      'Factory-direct carton rates with prompt nationwide dispatch from Ojodu Berger to stockists across Lagos and beyond.',
  },
];

export function WholesalePage({
  cart,
  onAddToCart,
  onUpdateQuantity,
}: WholesalePageProps) {
  const [orgName, setOrgName] = useState('');
  const [contactName, setContactName] = useState('');
  const [phone, setPhone] = useState('');
  const [cityState, setCityState] = useState('');
  const [productInterest, setProductInterest] = useState(PRODUCTS[0]?.name ?? 'Toilet Cleaner');
  const [estimatedCartons, setEstimatedCartons] = useState('5–15 cartons');
  const [notes, setNotes] = useState('');
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [preparedDispatch, setPreparedDispatch] = useState<string | null>(null);

  const buildBulkMessage = () => {
    const lines = [
      'Hello CMF Clotet Ventures! Wholesale / Bulk Supply Inquiry:',
      `Organization / Parish / Store: ${orgName.trim()}`,
      `Contact Name: ${contactName.trim()}`,
      `Phone / WhatsApp: ${phone.trim()}`,
      `Location: ${cityState.trim()}`,
      `Primary Product Interest: ${productInterest}`,
      `Estimated Volume: ${estimatedCartons}`,
      ...(notes.trim() ? [`Notes: ${notes.trim()}`] : []),
    ];
    return lines.join('\n');
  };

  const handleBulkSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!orgName.trim() || !contactName.trim() || phone.trim().length < 7 || !cityState.trim()) {
      setErrorMsg('Please fill in your organization/parish name, contact person, phone, and city.');
      return;
    }
    setErrorMsg(null);
    const msg = buildBulkMessage();
    setPreparedDispatch(msg);
  };

  const whatsappBulkUrl = preparedDispatch
    ? `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(preparedDispatch)}`
    : `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
        'Hello CMF Clotet Ventures! I would like to inquire about wholesale / carton rates.'
      )}`;

  const mailtoBulkUrl = preparedDispatch
    ? `mailto:${EMAIL_ADDRESS}?subject=${encodeURIComponent(
        `Wholesale Inquiry — ${orgName.trim()}`
      )}&body=${encodeURIComponent(preparedDispatch)}`
    : `mailto:${EMAIL_ADDRESS}?subject=${encodeURIComponent('Wholesale Inquiry — CMF Clotet')}`;

  return (
    <div className="bg-[#F7F4ED]">
      {/* Dark Architectural Wholesale Header */}
      <section className="bg-[#0A0A0A] py-14 sm:py-20 text-[#F7F4ED]">
        <div className="mx-auto max-w-[1380px] px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#C9A86A]">
              Wholesale &amp; Published Price List
            </p>
            <h1 className="mt-3 font-editorial text-4xl font-semibold tracking-tight text-white sm:text-6xl leading-[1.06] text-balance">
              Transparent Rates for{' '}
              <span className="italic text-[#C9A86A]">Homes, Parishes &amp; Stockists</span>
            </h1>
            <p className="mt-5 text-base leading-[1.7] text-neutral-300">
              Add individual items straight from our official price list below, or prepare a
              wholesale carton inquiry for supermarkets, parishes, schools, and institutional
              buyers across Nigeria.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-3">
            {SUPPLY_PILLARS.map((pillar) => {
              const Icon = pillar.icon;
              return (
                <div
                  key={pillar.title}
                  className="rounded-[24px] border border-white/10 bg-white/[0.04] p-6"
                >
                  <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-[#C9A86A]/15 text-[#C9A86A]">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <h2 className="mt-4 font-display text-base font-bold text-white">
                    {pillar.title}
                  </h2>
                  <p className="mt-2 text-xs leading-relaxed text-neutral-300">
                    {pillar.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Live Official Published Price List */}
      <PriceListSection
        cart={cart}
        onAddToCart={onAddToCart}
        onUpdateQuantity={onUpdateQuantity}
      />

      {/* Wholesale & Parish Bulk Inquiry Form */}
      <section className="bg-white py-14 sm:py-20 border-t border-black/8">
        <div className="mx-auto max-w-[1160px] px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start">
            <div className="lg:col-span-5">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#8C6B32]">
                Bulk &amp; Carton Orders
              </p>
              <h2 className="mt-2 font-editorial text-3xl sm:text-4xl font-semibold text-[#0A0A0A]">
                Request Wholesale or Parish Supply
              </h2>
              <p className="mt-4 text-sm leading-[1.7] text-neutral-600">
                Need carton pricing on Candela Claret devotional candles, Clotet Multipurpose Soap
                sachets, Detergent 850g packs, or Home Care liquids? Prepare your brief below to
                send straight to our Claret Plaza team via WhatsApp or Email.
              </p>

              <div className="mt-6 rounded-[22px] border border-black/8 bg-[#F7F4ED] p-5 space-y-3 text-xs text-neutral-700">
                <div className="flex items-start gap-2.5">
                  <Truck className="h-4 w-4 text-[#8C6B32] shrink-0 mt-0.5" aria-hidden="true" />
                  <p>
                    <strong className="text-[#0A0A0A]">Free Lagos Delivery</strong> on confirmed
                    orders above ₦20,000, with coordinated waybill dispatch nationwide.
                  </p>
                </div>
              </div>
            </div>

            <div className="lg:col-span-7">
              {preparedDispatch ? (
                <div className="rounded-[24px] border border-[#C9A86A]/50 bg-[#F7F4ED] p-6 sm:p-8 space-y-5">
                  <div className="flex items-center gap-3">
                    <CheckCircle2 className="h-7 w-7 text-[#15803D] shrink-0" aria-hidden="true" />
                    <div>
                      <h3 className="font-display text-lg font-extrabold text-[#0A0A0A]">
                        Wholesale Inquiry Prepared
                      </h3>
                      <p className="text-xs text-neutral-600">
                        Send your brief directly via WhatsApp or Email to receive our carton sheet.
                      </p>
                    </div>
                  </div>

                  <pre className="whitespace-pre-wrap rounded-2xl border border-black/10 bg-white p-4 font-sans text-xs leading-relaxed text-neutral-700">
                    {preparedDispatch}
                  </pre>

                  <div className="flex flex-col gap-3 sm:flex-row">
                    <a
                      href={whatsappBulkUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex h-12 flex-1 items-center justify-center gap-2 rounded-full bg-[#25D366] px-6 text-sm font-extrabold text-[#042F17] hover:bg-[#20BD5A] transition-colors"
                    >
                      <MessageCircle className="h-4 w-4" aria-hidden="true" />
                      <span>Send via WhatsApp</span>
                    </a>

                    <a
                      href={mailtoBulkUrl}
                      className="inline-flex h-12 flex-1 items-center justify-center gap-2 rounded-full bg-[#0A0A0A] px-6 text-sm font-bold text-white hover:bg-[#C9A86A] hover:text-[#0A0A0A] transition-colors"
                    >
                      <Mail className="h-4 w-4" aria-hidden="true" />
                      <span>Send via Email</span>
                    </a>
                  </div>

                  <button
                    type="button"
                    onClick={() => setPreparedDispatch(null)}
                    className="text-xs font-semibold text-neutral-600 underline underline-offset-4 hover:text-[#0A0A0A] cursor-pointer"
                  >
                    Edit inquiry details
                  </button>
                </div>
              ) : (
                <form
                  onSubmit={handleBulkSubmit}
                  className="rounded-[24px] border border-black/10 bg-[#FAF8F4] p-6 sm:p-8 space-y-4"
                >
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
                        htmlFor="ws-org"
                        className="block text-xs font-bold uppercase tracking-wider text-neutral-600"
                      >
                        Store / Parish / Organization *
                      </label>
                      <input
                        id="ws-org"
                        type="text"
                        value={orgName}
                        onChange={(e) => setOrgName(e.target.value)}
                        placeholder="e.g. St. Jude Parish or Grace Mart"
                        className="mt-1.5 w-full rounded-xl border border-black/15 bg-white px-3.5 py-2.5 text-sm focus:border-[#C9A86A] focus:outline-none"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="ws-contact"
                        className="block text-xs font-bold uppercase tracking-wider text-neutral-600"
                      >
                        Contact Person *
                      </label>
                      <input
                        id="ws-contact"
                        type="text"
                        value={contactName}
                        onChange={(e) => setContactName(e.target.value)}
                        placeholder="Your full name"
                        className="mt-1.5 w-full rounded-xl border border-black/15 bg-white px-3.5 py-2.5 text-sm focus:border-[#C9A86A] focus:outline-none"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="ws-phone"
                        className="block text-xs font-bold uppercase tracking-wider text-neutral-600"
                      >
                        Phone / WhatsApp *
                      </label>
                      <input
                        id="ws-phone"
                        type="tel"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="e.g. 08068781383"
                        className="mt-1.5 w-full rounded-xl border border-black/15 bg-white px-3.5 py-2.5 text-sm focus:border-[#C9A86A] focus:outline-none"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="ws-city"
                        className="block text-xs font-bold uppercase tracking-wider text-neutral-600"
                      >
                        City &amp; State *
                      </label>
                      <input
                        id="ws-city"
                        type="text"
                        value={cityState}
                        onChange={(e) => setCityState(e.target.value)}
                        placeholder="e.g. Ikeja, Lagos"
                        className="mt-1.5 w-full rounded-xl border border-black/15 bg-white px-3.5 py-2.5 text-sm focus:border-[#C9A86A] focus:outline-none"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="ws-product"
                        className="block text-xs font-bold uppercase tracking-wider text-neutral-600"
                      >
                        Primary Line
                      </label>
                      <select
                        id="ws-product"
                        value={productInterest}
                        onChange={(e) => setProductInterest(e.target.value)}
                        className="mt-1.5 w-full rounded-xl border border-black/15 bg-white px-3 py-2.5 text-sm focus:border-[#C9A86A] focus:outline-none"
                      >
                        {PRODUCTS.map((p) => (
                          <option key={p.id} value={p.name}>
                            {p.name}
                          </option>
                        ))}
                        <option value="Mixed Wholesale Assortment">
                          Mixed Wholesale Assortment
                        </option>
                      </select>
                    </div>

                    <div>
                      <label
                        htmlFor="ws-volume"
                        className="block text-xs font-bold uppercase tracking-wider text-neutral-600"
                      >
                        Estimated Cartons
                      </label>
                      <select
                        id="ws-volume"
                        value={estimatedCartons}
                        onChange={(e) => setEstimatedCartons(e.target.value)}
                        className="mt-1.5 w-full rounded-xl border border-black/15 bg-white px-3 py-2.5 text-sm focus:border-[#C9A86A] focus:outline-none"
                      >
                        <option value="5–15 cartons">5–15 cartons</option>
                        <option value="16–50 cartons">16–50 cartons</option>
                        <option value="50+ cartons / Distributor">
                          50+ cartons / Distributor
                        </option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="ws-notes"
                      className="block text-xs font-bold uppercase tracking-wider text-neutral-600"
                    >
                      Additional Details (Optional)
                    </label>
                    <textarea
                      id="ws-notes"
                      rows={3}
                      value={notes}
                      onChange={(e) => setNotes(e.target.value)}
                      placeholder="List specific sizes (e.g. 850g detergent plastic, 1L dishwash, Candela Claret packs) or preferred delivery schedule"
                      className="mt-1.5 w-full rounded-xl border border-black/15 bg-white px-3.5 py-2.5 text-sm focus:border-[#C9A86A] focus:outline-none"
                    />
                  </div>

                  <button
                    type="submit"
                    className="inline-flex h-12 w-full items-center justify-center rounded-full bg-[#0A0A0A] px-7 text-sm font-bold text-white transition-all hover:bg-[#C9A86A] hover:text-[#0A0A0A] cursor-pointer"
                  >
                    Prepare Bulk Dispatch Inquiry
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
