import Link from "next/link";

export const metadata = {
  title: "Kinesiology in Perth | Synergistic Kinesiology",
  description:
    "Kinesiology sessions in Wembley Downs, Perth. Muscle monitoring, goal setting, pranic healing and behavioural profiling.",
};

const tools = [
  {
    title: "How kinesiology works",
    body: "Access to your subconscious is via the subconscious responses from your muscles. Each muscle tells a story, and you witness your own reactions to the stressors. Once that story becomes conscious, you can move past it and write a new one.",
  },
  {
    title: "Goal setting — identifying and removing blockages",
    body: "When you can't seem to get over, go under, or go around a blockage in your life, techniques from neuroscience — evidenced by brain scans — are brought to bear, using gentle touch points on the body alongside guided visualisation.",
  },
  {
    title: "Pranic healing",
    body: "Occasionally this works where more scientific tools are less effective, drawing on energy-healing techniques developed over decades of practice.",
  },
  {
    title: "Brain mapping for behavioural profiling",
    body: "Understanding which parts of the brain are more or less developed helps explain tendencies toward certainty, connectedness, autonomy, and status — and gives you tools to \"borrow\" behaviours you don't naturally default to.",
  },
];

export default function KinesiologyPage() {
  return (
    <div className="mx-auto max-w-4xl px-6 py-16">
      <p className="text-xs uppercase tracking-[0.2em] text-ochre-500">Modality one</p>
      <h1 className="mt-2 font-display text-4xl text-forest-900">Kinesiology</h1>
      <p className="mt-6 text-forest-800">
        With 35 years of experience in complementary medicine — alongside a
        background as a professional engineer — sessions draw on Kinesiology,
        Touch For Health, PRISM Behavioural Profiling, Pranic Healing, classical
        homoeopathy, naturopathy, Reiki, and meditation. Together, the combined
        approach becomes greater than the sum of its parts.
      </p>

      <div className="mt-12 grid gap-6 md:grid-cols-2">
        {tools.map((t) => (
          <div key={t.title} className="rounded-2xl bg-forest-100/40 p-6">
            <h2 className="font-display text-lg text-forest-900">{t.title}</h2>
            <p className="mt-2 text-sm text-forest-800">{t.body}</p>
          </div>
        ))}
      </div>

      <div className="mt-12 rounded-2xl border border-forest-100 p-6">
        <h2 className="font-display text-lg text-forest-900">Mobile service available</h2>
        <p className="mt-2 text-sm text-forest-800">
          On occasions it isn't possible to travel to obtain the assistance you
          need — home visits can be arranged with a bit of notice. Get in touch to
          discuss the options.
        </p>
      </div>

      <div className="mt-8"><Link href="/suitability" className="underline text-forest-600">Is kinesiology right for me? — optional enquiry guide</Link></div>
      <div className="mt-12 flex flex-wrap gap-4">
        <Link href="/book-appointment" className="rounded-full bg-forest-800 px-6 py-3 text-sm text-sand-50 hover:bg-forest-600">
          Book a kinesiology session
        </Link>
        <Link href="/prices" className="rounded-full border border-forest-800 px-6 py-3 text-sm text-forest-900 hover:bg-forest-100">
          See pricing
        </Link>
      </div>
    </div>
  );
}
