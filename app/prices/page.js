import Link from "next/link";

export const metadata = {
  title: "Prices | Synergistic Kinesiology",
  description: "Current pricing for kinesiology and hyperbaric oxygen therapy sessions in Perth.",
};

export default function PricesPage() {
  return (
    <div className="mx-auto max-w-4xl px-6 py-16">
      <h1 className="font-display text-4xl text-forest-900">Prices &amp; Special Offers</h1>
      <p className="mt-4 text-forest-800">
        Straightforward, transparent pricing. Get in touch if you'd like to
        discuss a package that suits your needs.
      </p>

      <div className="mt-10 grid gap-6 md:grid-cols-2">
        <div className="rounded-2xl border border-forest-100 bg-sand-50 p-8">
          <p className="text-xs uppercase tracking-[0.2em] text-ochre-500">Kinesiology</p>
          <p className="mt-2 font-display text-3xl text-forest-900">$200<span className="text-base font-body text-forest-800"> / hour</span></p>
          <ul className="mt-4 space-y-2 text-sm text-forest-800">
            <li>First-time 15-minute consultation — free</li>
            <li>60-minute session — $200</li>
            <li>90-minute session — $300</li>
          </ul>
        </div>

        <div className="rounded-2xl border border-forest-100 bg-sand-50 p-8">
          <p className="text-xs uppercase tracking-[0.2em] text-ochre-500">Hyperbaric Oxygen Therapy</p>
          <p className="mt-2 font-display text-3xl text-forest-900">$120<span className="text-base font-body text-forest-800"> / hour</span></p>
          <ul className="mt-4 space-y-2 text-sm text-forest-800">
            <li>60-minute session — $120</li>
            <li>Combine with a kinesiology session on the same visit</li>
          </ul>
        </div>
      </div>

      <div className="mt-8 rounded-2xl bg-forest-100/40 p-8">
        <h2 className="font-display text-xl text-forest-900">Bulk session packages</h2>
        <p className="mt-2 text-sm text-forest-800">
          Significant discounts are available for multi-session packages paid in
          full upfront — for both kinesiology and hyperbaric oxygen therapy. Get in
          touch to discuss a package that fits your goals and budget.
        </p>
      </div>

      <div className="mt-8 rounded-2xl border border-ochre-400/40 bg-white p-8">
        <h2 className="font-display text-xl text-forest-900">A note on affordability</h2>
        <p className="mt-2 text-sm text-forest-800">
          These rates are open to negotiation. If your financial situation is, for
          whatever reason, compromised, please don't let that stop you from
          reaching out — I can help. Enquire and we'll find a way forward together.
        </p>
      </div>

      <div className="mt-12">
        <Link href="/book-appointment" className="rounded-full bg-forest-800 px-6 py-3 text-sm text-sand-50 hover:bg-forest-600">
          Book an appointment
        </Link>
      </div>
    </div>
  );
}
