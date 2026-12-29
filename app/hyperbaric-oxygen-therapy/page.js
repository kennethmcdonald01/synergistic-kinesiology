import Link from "next/link";

export const metadata = {
  title: "Hyperbaric Oxygen Therapy in Perth | Synergistic Kinesiology",
  description:
    "Mild hyperbaric oxygen sessions in Wembley Downs, Perth WA. 1.5 ATA chamber pressure, concentrated oxygen by nasal cannula and individual wellbeing monitoring. Enquire by text or email.",
};

const faqs = [
  {
    q: "What pressure and oxygen concentration are used?",
    a: "Sessions are conducted at 1.5 ATA (approximately 7 psi above normal atmospheric pressure). The oxygen supply has a nominal concentration of 95% and is delivered by nasal cannula. The actual inhaled concentration varies with breathing and oxygen flow.",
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
        7 psi above normal atmospheric pressure — with a nominal 95% oxygen supply
        delivered through a nasal cannula. Enquire directly by text or email.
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
            <p className="mt-1 text-sm text-forest-700">Nominal oxygen supply via nasal cannula; inhaled concentration varies</p>
          </div>
        </div>
      </div>

      <section className="mt-12">
        <h2 className="font-display text-2xl text-forest-900">Increased situational awareness — an engineering-led approach to client care</h2>
        <p className="mt-4 text-forest-800">
          My background in electrical and electronics engineering, together with
          an MSc in Industrial Robotics from Cranfield University, informs my
          approach to client care. I take a belt-and-braces approach: making
          reasonable use of complementary observations to increase situational
          awareness and reduce reliance on any single source of information.
        </p>
        <p className="mt-3 text-forest-800">
          An important engineering principle is to avoid a single point of
          failure. In this context, that means not relying on one instrument or
          reading to establish your wellbeing. Instrumentation supports, rather
          than replaces, personal attention, observation and communication. It
          cannot guarantee safety or detect every problem.
        </p>
        <p className="mt-3 text-forest-800">
          Throughout each session, we observe blood oxygen saturation (SpO₂),
          heart rate and peripheral perfusion index (PI), alongside your comfort
          and communication with the operator.
        </p>
        <p className="mt-3 text-forest-800">
          For clients with a history of trauma, anxiety or panic attacks, these
          observations can provide additional information that prompts us to
          check in, pay closer attention to your wellbeing and respond to any
          emerging discomfort. No individual measurement can reliably predict a
          panic attack, and we take what you tell us seriously regardless of the
          readings. You can ask to end a session at any time, with safe
          decompression managed according to the chamber's operating procedures.
        </p>

        <h3 className="mt-8 font-display text-xl text-forest-900">ECG and heart rate variability (HRV)</h3>
        <p className="mt-3 text-forest-800">
          With your consent, an ECG may be recorded on selected occasions,
          including to establish a baseline or gather beat-to-beat heart rate
          variability (HRV) data. HRV describes the natural variation in the
          intervals between heartbeats. It provides information about the
          autonomic regulation of the heart and may change with stress,
          breathing, relaxation and exposure to oxygen under pressure.
        </p>
        <p className="mt-3 text-forest-800">
          Where ECG-derived HRV is observed during a session, changes can serve as
          an additional prompt to check your comfort and increase observation.
          HRV is not a diagnostic test for distress, and it cannot reliably
          predict panic attacks or exclude a medical problem.
        </p>
        <p className="mt-3 text-forest-800">
          A further recording may be made after a series of sessions for
          observational comparison. You can bring your earlier recording if you
          would like to compare it. These measurements are provided for personal
          information, not medical diagnosis, and changes do not establish the
          effectiveness of hyperbaric sessions. You are welcome to share your
          recordings with your medical practitioner.
        </p>

        <div className="mt-6 rounded-2xl border border-forest-100 bg-sand-50 p-6">
          <h3 className="font-display text-lg text-forest-900">Your monitoring data</h3>
          <p className="mt-2 text-sm text-forest-800">
            Raw ECG, HRV and device monitoring recordings are not routinely
            retained by the practice after the appointment. If you would like a
            copy, please ask during your session so the available data can be
            provided to you before deletion. Any information that needs to be
            retained to meet applicable record-keeping or safety obligations is
            handled separately and securely.
          </p>
        </div>

        <details className="mt-6 rounded-2xl border border-forest-100 p-6">
          <summary className="cursor-pointer font-display text-lg text-forest-900">
            Further reading: the science of physiological monitoring
          </summary>
          <p className="mt-3 text-sm text-forest-800">
            Research has explored how changes in autonomic and respiratory
            activity can precede some panic attacks. However, these findings do
            not validate HRV or our monitoring arrangements as a predictive
            alarm. Research also indicates that hyperbaric oxygen exposure can
            affect HRV itself, so readings must be considered in context.
          </p>
          <ul className="mt-4 list-disc space-y-2 pl-5 text-sm text-forest-800">
            <li><a className="underline" href="https://pubmed.ncbi.nlm.nih.gov/21783179/" target="_blank" rel="noopener noreferrer">Meuret et al. (2011): Do unexpected panic attacks occur spontaneously?</a></li>
            <li><a className="underline" href="https://pmc.ncbi.nlm.nih.gov/articles/PMC10614455/" target="_blank" rel="noopener noreferrer">Heart rate variability for evaluating psychological stress changes in healthy adults (scoping review)</a></li>
            <li><a className="underline" href="https://pubmed.ncbi.nlm.nih.gov/10519974/" target="_blank" rel="noopener noreferrer">Lund et al. (1999): Heart rate variability during normobaric and hyperbaric hyperoxia</a></li>
          </ul>
        </details>
      </section>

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
