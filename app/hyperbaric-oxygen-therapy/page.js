import Link from "next/link";

export const metadata = {
  title: "Hyperbaric Oxygen Therapy in Perth | Synergistic Kinesiology",
  description:
    "Mild hyperbaric oxygen sessions in Wembley Downs, Perth WA. 1.5 ATA chamber pressure with 95% oxygen delivered by nasal cannula. Enquire by text or email.",
};

const faqs = [
  {
    q: "What pressure and oxygen concentration are used?",
    a: "Sessions are conducted at 1.5 ATA (approximately 7 psi above normal atmospheric pressure). Oxygen is delivered to the nose at a concentration of 95%.",
  },
  {
    q: "What is hyperbaric oxygen therapy?",
    a: "Hyperbaric oxygen therapy involves breathing oxygen while in a pressurised environment. The pressure and oxygen concentration used vary between facilities and treatment protocols.",
  },
  {
    q: "How long is a session?",
    a: "Sessions are arranged in one-hour blocks. Please contact Kenneth to discuss availability and the most suitable session arrangement.",
  },
  {
    q: "Do I need a referral?",
    a: "Please discuss your health circumstances with Kenneth before your first session. Hyperbaric oxygen therapy may not be suitable for everyone and is not a substitute for medical assessment or treatment.",
  },
];

export default function HyperbaricPage() {
  return (
    <div className="mx-auto max-w-4xl px-6 py-16">
      <p className="text-xs uppercase tracking-[0.2em] text-ochre-500">Modality two</p>
      <h1 className="mt-2 font-display text-4xl text-forest-900">Hyperbaric Oxygen Therapy</h1>
      <p className="mt-6 text-forest-800">
        Sessions take place in a mild hyperbaric chamber at 1.5 ATA — approximately
        7 psi above normal atmospheric pressure — with 95% oxygen delivered to the
        nose. You can enquire about sessions directly by text or email.
      </p>

      <div className="mt-8 rounded-2xl bg-sand-100 p-7">
        <p className="text-xs uppercase tracking-[0.2em] text-ochre-500">Session environment</p>
        <div className="mt-4 grid gap-6 sm:grid-cols-2">
          <div>
            <p className="font-display text-3xl text-forest-900">1.5 ATA</p>
            <p className="mt-1 text-sm text-forest-700">Approximately 7 psi above atmospheric pressure</p>
          </div>
          <div>
            <p className="font-display text-3xl text-forest-900">95% O₂</p>
            <p className="mt-1 text-sm text-forest-700">Oxygen delivered by nasal cannula</p>
          </div>
        </div>
      </div>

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
        Please discuss relevant medical conditions, medicines, pregnancy, or implanted
        devices before arranging a session. Suitability should be considered individually.
      </div>

      <div className="mt-12 flex flex-wrap gap-4">
        <Link href="/book-appointment" className="rounded-full bg-forest-800 px-6 py-3 text-sm text-sand-50 hover:bg-forest-600">
          Enquire about a session
        </Link>
        <Link href="/prices" className="rounded-full border border-forest-800 px-6 py-3 text-sm text-forest-900 hover:bg-forest-100">
          See pricing
        </Link>
      </div>
    </div>
  );
}
