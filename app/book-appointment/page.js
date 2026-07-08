export const metadata = {
  title: "Book an Appointment | Synergistic Kinesiology",
  description: "Book a kinesiology or hyperbaric oxygen therapy session online.",
};

// Booking uses Cal.com's free plan. Once you've created your two event types
// in Cal.com (see DEPLOYMENT.md), replace YOUR-USERNAME below with your actual
// Cal.com username and event slugs.

export default function BookAppointmentPage() {
  const calUsername = "YOUR-USERNAME";

  return (
    <div className="mx-auto max-w-4xl px-6 py-16">
      <h1 className="font-display text-4xl text-forest-900">Book an Appointment</h1>
      <p className="mt-4 text-forest-800">
        Choose the type of session you'd like — you'll see live availability and
        get an instant confirmation.
      </p>

      <div className="mt-10 grid gap-10 md:grid-cols-2">
        <div>
          <h2 className="mb-3 font-display text-xl text-forest-900">Kinesiology</h2>
          <div className="overflow-hidden rounded-2xl border border-forest-100 bg-white">
            <iframe
              title="Book a kinesiology session"
              src={`https://cal.com/${calUsername}/kinesiology`}
              className="h-[600px] w-full"
              loading="lazy"
            />
          </div>
        </div>

        <div>
          <h2 className="mb-3 font-display text-xl text-forest-900">Hyperbaric Oxygen Therapy</h2>
          <div className="overflow-hidden rounded-2xl border border-forest-100 bg-white">
            <iframe
              title="Book a hyperbaric oxygen session"
              src={`https://cal.com/${calUsername}/hyperbaric-oxygen`}
              className="h-[600px] w-full"
              loading="lazy"
            />
          </div>
        </div>
      </div>

      <p className="mt-10 text-sm text-forest-800">
        Prefer to talk it through first?{" "}
        <a href="tel:0488823762" className="font-medium text-forest-600 hover:text-ochre-500">
          Call 0488 823 762
        </a>{" "}
        or{" "}
        <a href="mailto:kenneth.mcdonald@hotmail.com" className="font-medium text-forest-600 hover:text-ochre-500">
          send an email
        </a>.
      </p>
    </div>
  );
}
