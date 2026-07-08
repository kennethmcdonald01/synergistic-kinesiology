const testimonials = [
  {
    quote: "REPLACE ME — a short quote from a real client, e.g. 'I came in for chronic shoulder pain and left understanding why it was really there.'",
    name: "Client name",
  },
  {
    quote: "REPLACE ME — another real quote, ideally about a specific result, e.g. 'Three sessions in and my sleep has completely turned around.'",
    name: "Client name",
  },
  {
    quote: "REPLACE ME — a hyperbaric-specific quote, e.g. 'The chamber sessions became part of my weekly recovery routine.'",
    name: "Client name",
  },
];

export default function Testimonials() {
  return (
    <section className="mx-auto max-w-6xl px-6 py-20">
      <p className="text-center text-xs uppercase tracking-[0.2em] text-ochre-500">In their words</p>
      <h2 className="mt-2 text-center font-display text-3xl text-forest-900">What clients say</h2>
      <div className="mt-10 grid gap-6 md:grid-cols-3">
        {testimonials.map((t, i) => (
          <figure key={i} className="rounded-2xl bg-sand-100 p-6">
            <blockquote className="font-display text-lg italic text-forest-800">
              "{t.quote}"
            </blockquote>
            <figcaption className="mt-4 text-sm font-medium text-forest-600">— {t.name}</figcaption>
          </figure>
        ))}
      </div>
      <p className="mt-6 text-center text-xs text-sage-400">
        Swap these three quotes for real client feedback — ask Claude, "replace the testimonials
        in components/Testimonials.js with these three quotes."
      </p>
    </section>
  );
}
