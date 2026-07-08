import Link from "next/link";

export const metadata = {
  title: "Hyperbaric Oxygen Therapy in Perth | Synergistic Kinesiology",
  description:
    "Mild hyperbaric oxygen therapy sessions in Wembley Downs, Perth WA. Support recovery, energy and healing. Book online.",
};

const faqs = [
  {
    q: "What is hyperbaric oxygen therapy?",
    a: "You breathe a higher concentration of oxygen while resting inside a pressurised chamber. The increased pressure allows more oxygen to dissolve into your blood plasma, which can support the body's natural recovery and repair processes.",
  },
  {
    q: "What is it used for?",
    a: "People use sessions to support recovery from fatigue and injury, general energy and vitality, and as a complement to other therapies such as kinesiology. It is not a substitute for emergency or medical treatment.",
  },
  {
    q: "How long is a session?",
    a: "Sessions are typically booked in one-hour blocks — see the Prices page for current rates and bulk-session packages.",
  },
  {
    q: "Do I need a referral?",
    a: "No referral is required for mild hyperbaric oxygen sessions here. If you have a pre-existing medical condition, please mention it when booking so it can be discussed before your first session.",
  },
];

export default function HyperbaricPage() {
  return (
    <div className="mx-auto max-w-4xl px-6 py-16">
      <p className="text-xs uppercase tracking-[0.2em] text-ochre-500">Modality two</p>
      <h1 className="mt-2 font-display text-4xl text-forest-900">Hyperbaric Oxygen Therapy</h1>
      <p className="mt-6 text-forest-800">
        Breathing concentrated oxygen under increased atmospheric pressure can help
        the body do what it already knows how to do — repair, recover and restore
        energy. Sessions take place in Wembley Downs and can be booked alongside,
        or independently of, kinesiology.
      </p>

      <div className="mt-12 space-y-6">
        {faqs.map((f) => (
          <div key={f.q} className="border-b border-forest-100 pb-6">
            <h2 className="font-display text-lg text-forest-900">{f.q}</h2>
            <p className="mt-2 text-sm text-forest-800">{f.a}</p>
          </div>
        ))}
      </div>

      <div className="mt-12 rounded-2xl bg-ochre-400/10 p-6 text-sm text-forest-800">
        This information is general in nature and does not replace medical advice.
        Please let us know about any medical conditions, pregnancy, or implanted
        devices before your first session.
      </div>

      <div className="mt-12 flex flex-wrap gap-4">
        <Link href="/book-appointment" className="rounded-full bg-forest-800 px-6 py-3 text-sm text-sand-50 hover:bg-forest-600">
          Book a hyperbaric session
        </Link>
        <Link href="/prices" className="rounded-full border border-forest-800 px-6 py-3 text-sm text-forest-900 hover:bg-forest-100">
          See pricing
        </Link>
      </div>
    </div>
  );
}
