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
        Straightforward, transparent pricing. Contact Kenneth to discuss session packages
        and an arrangement that suits your needs.
      </p>

      <div className="mt-10 grid gap-6 md:grid-cols-2">
        <div className="rounded-2xl border border-forest-100 bg-sand-50 p-8">
          <p className="text-xs uppercase tracking-[0.2em] text-ochre-500">Kinesiology</p>
          <p className="mt-2 font-display text-3xl text-forest-900">$220<span className="text-base font-body text-forest-800"> / hour</span></p>
          <ul className="mt-4 space-y-2 text-sm text-forest-800">
            <li>First-time 15-minute consultation — free</li>
            <li>60-minute session — $220</li>
            <li>90-minute session — $330</li>
          </ul>
        </div>

        <div className="rounded-2xl border border-forest-100 bg-sand-50 p-8">
          <p className="text-xs uppercase tracking-[0.2em] text-ochre-500">Hyperbaric Oxygen Therapy</p>
          <p className="mt-2 font-display text-3xl text-forest-900">$120<span className="text-base font-body text-forest-800"> / hour</span></p>
          <ul className="mt-4 space-y-2 text-sm text-forest-800">
            <li>60-minute session — $120</li>
            <li>1.5 ATA (approximately 7 psi above atmospheric pressure)</li>
            <li>95% oxygen delivered to the nose</li>
          </ul>
        </div>
      </div>

      <div className="mt-8 rounded-2xl bg-forest-100/40 p-8">
        <h2 className="font-display text-xl text-forest-900">Discounts for multiple sessions</h2>
        <p className="mt-2 text-sm text-forest-800">
          Discounts are available when multiple sessions are booked and paid for upfront.
          For hyperbaric oxygen sessions, extended chamber time may also be available where appropriate. Contact Kenneth to discuss the
          package that best suits your needs before making a commitment.
        </p>
      </div>

      <div className="mt-8 rounded-2xl border border-ochre-400/40 bg-white p-8">
        <h2 className="font-display text-xl text-forest-900">A note on affordability</h2>
        <p className="mt-2 text-sm text-forest-800">
          If you are on a low income or experiencing financial hardship, please do not let cost prevent you from reaching out. Fees are open to discussion, and lower-cost options or alternative pathways can be explored during your free initial consultation.
        </p>
      </div>

      <div className="mt-12">
        <Link href="/book-appointment" className="rounded-full bg-forest-800 px-6 py-3 text-sm text-sand-50 hover:bg-forest-600">Arrange an appointment</Link>
      </div>
    </div>
  );
}
