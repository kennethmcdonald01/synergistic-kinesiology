import Link from "next/link";
import Image from "next/image";
import BreathRings from "@/components/BreathRings";
import Blobs from "@/components/Blobs";
import Testimonials from "@/components/Testimonials";

export default function Home() {
  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden">
        <Blobs className="pointer-events-none absolute -top-40 right-0 h-[700px] w-[700px]" />
        <div className="relative mx-auto grid max-w-6xl items-center gap-12 px-6 py-20 md:grid-cols-2 md:py-28">
          <div>
            <p className="mb-4 inline-block rounded-full bg-ochre-400/15 px-4 py-1 text-sm font-medium uppercase tracking-[0.15em] text-ochre-600">
              Kinesiology &amp; Hyperbaric Oxygen — Perth
            </p>
            <h1 className="font-display text-4xl leading-tight text-forest-900 md:text-5xl">
              Heal your body via your mind,
              <br />
              <span className="italic text-forest-600">and your mind via your body.</span>
            </h1>
            <p className="mt-6 max-w-md text-forest-800">
              35 years working with the body's own intelligence — through kinesiology,
              muscle monitoring, and evidence-informed neuroscience — plus hyperbaric
              oxygen therapy to support recovery and vitality.
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <Link
                href="/book-appointment"
                className="rounded-full bg-forest-800 px-6 py-3 text-sm text-sand-50 shadow-lg shadow-forest-800/20 transition hover:-translate-y-0.5 hover:bg-forest-600"
              >
                Arrange an appointment
              </Link>
              <Link
                href="/kinesiology"
                className="rounded-full border border-forest-800 px-6 py-3 text-sm text-forest-900 transition hover:bg-forest-100"
              >
                Explore kinesiology
              </Link>
              <Link href="/onboarding/adaptive" className="rounded-full border border-forest-800 px-6 py-3 text-sm text-forest-900 transition hover:bg-forest-100">
                Personal patterns questionnaire
              </Link>
              <Link href="/onboarding/preferences" className="rounded-full border border-forest-800 px-6 py-3 text-sm text-forest-900 transition hover:bg-forest-100">Behavioural preferences questionnaire</Link>
            </div>
            <p className="mt-4 text-sm text-ochre-600">
              ✦ First 15-minute consultation is free — no pressure, just a conversation.
            </p>
          </div>
          <div className="flex justify-center">
            <BreathRings className="h-72 w-72 md:h-96 md:w-96" />
          </div>
        </div>
      </section>

      {/* Stats strip */}
      <section className="border-y border-forest-100 bg-forest-800 py-8">
        <div className="mx-auto grid max-w-6xl grid-cols-2 gap-6 px-6 text-center text-sand-50 md:grid-cols-4">
          {[
            ["35+", "years in practice"],
            ["2", "modalities under one roof"],
            ["$0", "for your first 15-minute chat"],
            ["100%", "judgement-free"],
          ].map(([stat, label]) => (
            <div key={label}>
              <p className="font-display text-3xl text-ochre-400">{stat}</p>
              <p className="mt-1 text-xs uppercase tracking-wide text-sage-300">{label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Two services */}
      <section className="bg-forest-100/40 py-20">
        <div className="mx-auto grid max-w-6xl gap-8 px-6 md:grid-cols-2">
          <div className="rounded-2xl bg-sand-50 p-8 shadow-sm transition hover:shadow-md">
            <p className="text-xs uppercase tracking-[0.2em] text-ochre-500">Modality one</p>
            <h2 className="mt-2 font-display text-2xl text-forest-900">Kinesiology</h2>
            <p className="mt-3 text-sm text-forest-800">
              Muscle monitoring gives direct access to what your subconscious is
              carrying — stress, old patterns, blocked goals — so it can be seen,
              understood, and released.
            </p>
            <Link href="/kinesiology" className="mt-4 inline-block text-sm font-medium text-forest-600 hover:text-ochre-500">
              Learn more →
            </Link>
          </div>
          <div className="rounded-2xl bg-sand-50 p-8 shadow-sm transition hover:shadow-md">
            <p className="text-xs uppercase tracking-[0.2em] text-ochre-500">Modality two</p>
            <h2 className="mt-2 font-display text-2xl text-forest-900">Hyperbaric Oxygen Therapy</h2>
            <p className="mt-3 text-sm text-forest-800">
              Breathing concentrated oxygen in a pressurised chamber to support
              recovery, energy, and healing at a cellular level.
            </p>
            <Link href="/hyperbaric-oxygen-therapy" className="mt-4 inline-block text-sm font-medium text-forest-600 hover:text-ochre-500">
              Learn more →
            </Link>
          </div>
        </div>
      </section>

      {/* Emotional Digestion */}
      <section className="mx-auto max-w-5xl px-6 py-16">
        <div className="rounded-2xl bg-forest-100/40 p-8 md:p-12">
          <p className="text-xs uppercase tracking-widest text-ochre-600">My approach to kinesiology</p>
          <h2 className="mt-3 font-display text-3xl text-forest-900">Emotional Digestion</h2>
          <p className="mt-4 text-lg text-forest-800">What happens when the mind knows the past is over, but the body still responds as though it were present?</p>
          <p className="mt-4 text-forest-800">I use the term Emotional Digestion as my own metaphor for the way difficult emotional experiences may gradually become integrated. Just as digestion transforms food, emotional processing may change our relationship with experiences that once overwhelmed us.</p>
          <p className="mt-4 text-forest-800">The nervous system learns to protect us. Sometimes those learned responses — muscular tension, restricted breathing, fear or withdrawal — persist for years or decades. Neuroscience suggests that emotional memories and learned responses can sometimes change when revisited in a different, supportive context.</p>
          <p className="mt-4 text-forest-800">The aim is not to force an emotional release or forget the past, but to explore the possibility of greater freedom in the present. Feeling an emotion again may be part of that process, but is not sufficient on its own.</p>
          <p className="mt-4 text-forest-800">Several mechanisms may contribute to the changes people experience. I welcome scientific investigation into these processes while keeping the focus on supporting people and acknowledging their own experiences, without claiming certainty about the cause of improvement.</p><p className="mt-4 italic text-forest-800">— Kenneth McDonald</p>
          <Link href="/emotional-digestion" className="mt-6 inline-block rounded-full bg-forest-800 px-6 py-3 text-sm text-sand-50">Explore the science and research →</Link><Link href="/onboarding/emotional-processing" className="ml-2 mt-4 inline-block rounded-full border border-forest-800 px-6 py-3 text-sm text-forest-900">Explore your emotional processing capacity</Link>
          <p className="mt-4 text-xs text-forest-800">Emotional Digestion is a metaphor, not a proven kinesiology treatment mechanism. Kinesiology does not replace qualified medical or mental health care.</p>
        </div>
      </section>

      {/* Meet your practitioner */}
      <section className="mx-auto max-w-6xl px-6 py-20">
        <div className="grid items-center gap-10 md:grid-cols-[minmax(0,320px)_1fr]">
          <div className="relative aspect-[4/5] w-full overflow-hidden rounded-2xl shadow-lg shadow-forest-900/10">
            <Image
              src="/kenneth-mcdonald.jpeg"
              alt="Kenneth McDonald, practitioner at Synergistic Kinesiology"
              fill
              sizes="(min-width: 768px) 320px, 90vw"
              className="object-cover"
              priority
            />
          </div>
          <div>
            <p className="text-xs uppercase tracking-[0.2em] text-ochre-500">Meet your practitioner</p>
            <h2 className="mt-2 font-display text-3xl text-forest-900">Kenneth McDonald, MSc</h2>
            <p className="mt-4 text-forest-800">
              My professional background is in electrical and electronics
              engineering, with a Master of Science in Industrial Robotics from
              Cranfield University. This informs my thoughtful, systematic
              approach to client care, combining personal attention with
              complementary observations to increase situational awareness.
            </p>
            <p className="mt-4 text-forest-800">
              What started as a hobby alongside a career as a professional engineer
              became 35 years of hands-on practice in kinesiology, pranic healing,
              Touch For Health, behavioural profiling, yoga, homoeopathy, naturopathy,
              Reiki, and meditation. Every session draws on whichever of these tools
              actually serves you — not a fixed script.
            </p>
            <p className="mt-4 text-forest-800 italic">
              "First aid may be all you need — but my commitment is to your long-term,
              comprehensive care as life's challenges present."
            </p>
          </div>
        </div>
      </section>

      <Testimonials />

      {/* Approach / CTA */}
      <section className="relative overflow-hidden bg-forest-900 py-20 text-center">
        <Blobs className="pointer-events-none absolute -bottom-32 -left-32 h-[500px] w-[500px] opacity-40" />
        <div className="relative mx-auto max-w-2xl px-6">
          <h2 className="font-display text-3xl text-sand-50">Ready to feel more like yourself?</h2>
          <p className="mt-4 text-sage-300">
            Book a session, or start with a free 15-minute conversation — no
            obligation, just a chance to talk it through.
          </p>
          <Link
            href="/book-appointment"
            className="mt-8 inline-block rounded-full bg-ochre-400 px-8 py-3 text-sm font-medium text-forest-900 transition hover:bg-ochre-500"
          >
            Book an appointment
          </Link>
        </div>
      </section>
    </>
  );
}
