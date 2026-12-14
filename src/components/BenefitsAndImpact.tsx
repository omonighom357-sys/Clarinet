import { Award, RefreshCw, ShieldCheck, Truck } from 'lucide-react';

const BENEFITS = [
  {
    icon: Truck,
    title: 'Fast Nationwide Delivery',
    description:
      'Prompt dispatch from Claret Plaza, Ojodu Berger across Lagos and all 36 states for retail and wholesale cartons.',
  },
  {
    icon: ShieldCheck,
    title: 'Secure Payment & COD',
    description:
      'Order effortlessly with Pay on Delivery in Lagos, direct bank transfer, or verified WhatsApp order confirmation.',
  },
  {
    icon: Award,
    title: 'Quality Products',
    description:
      'NAFDAC-conscious formulations and hand-finished Candela Claret devotional candles crafted with uncompromising care.',
  },
  {
    icon: RefreshCw,
    title: 'Easy Returns & Support',
    description:
      'Transparent wholesale pricing and direct human support from CMF Clotet Ventures whenever your home or parish needs restocking.',
  },
];

const IMPACT_STATS = [
  { figure: '2023', label: 'Project begun, 20 October' },
  { figure: '2', label: 'Brands: Clotet & Candela Claret' },
  { figure: '8+', label: 'Products in the daily range' },
  { figure: '1849', label: 'Claretian family since' },
];

export function BenefitsAndImpact() {
  return (
    <>
      {/* Why Shop With Us */}
      <section
        id="why-us"
        data-reveal-section
        className="bg-white py-12 sm:py-20"
      >
        <div className="mx-auto max-w-[1380px] px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#8C6B32]">
              Why Shop With Us
            </p>
            <h2 className="mt-2 font-editorial text-3xl font-semibold tracking-tight text-[#0A0A0A] sm:text-5xl text-balance">
              Crafted for Every Household.{' '}
              <span className="italic text-[#8C6B32]">Built for Trust.</span>
            </h2>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {BENEFITS.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="group rounded-[24px] border border-black/6 bg-[#F7F4ED] p-6 sm:p-7 transition-all duration-300 hover:-translate-y-1.5 hover:shadow-[0_20px_44px_-14px_rgba(10,10,10,0.12)]"
                >
                  <div className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-[#0A0A0A] text-[#C9A86A] transition-transform duration-300 group-hover:rotate-6">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <h3 className="mt-5 font-display text-lg font-bold text-[#0A0A0A]">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-[1.6] text-neutral-600">
                    {item.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Deep Black Impact Section */}
      <section
        data-reveal-section
        className="bg-[#0A0A0A] py-12 sm:py-20 text-[#F7F4ED]"
      >
        <div className="mx-auto max-w-[1380px] px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#C9A86A]">
                Our Impact
              </p>
              <h2 className="mt-3 font-editorial text-3xl font-semibold tracking-tight text-white sm:text-5xl text-balance">
                When you buy, you support.{' '}
                <span className="italic text-[#C9A86A]">When we earn, we serve more.</span>
              </h2>
              <p className="mt-5 max-w-xl text-base leading-[1.6] text-neutral-300">
                Clotet–Candela was created to make the CMF West Nigeria Delegation self-sustaining.
                Your order helps fund seminary formation, parish outreach, and the daily missionary
                work of the Claretian Missionaries across Nigeria.
              </p>
            </div>

            <dl className="grid grid-cols-2 gap-4 sm:gap-6 lg:col-span-6">
              {IMPACT_STATS.map((stat) => (
                <div
                  key={stat.label}
                  className="rounded-[24px] border border-white/10 bg-white/[0.04] p-6"
                >
                  <dd className="font-display text-3xl font-extrabold tabular-nums text-[#C9A86A] sm:text-4xl">
                    {stat.figure}
                  </dd>
                  <dt className="mt-2 text-xs sm:text-sm leading-snug text-neutral-300">
                    {stat.label}
                  </dt>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </section>
    </>
  );
}
