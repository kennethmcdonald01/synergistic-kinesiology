import Link from "next/link";
import ContactPhoneLink from "@/components/ContactPhoneLink";

export const metadata = {
  title: "Arrange an Appointment | Synergistic Kinesiology",
  description: "Arrange a kinesiology or hyperbaric oxygen therapy appointment by text, phone or email in Perth.",
};

export default function BookAppointmentPage() {
  return (
    <div className="mx-auto max-w-3xl px-6 py-16">
      <p className="text-xs uppercase tracking-[0.2em] text-ochre-500">Appointments</p>
      <h1 className="mt-2 font-display text-4xl text-forest-900">Arrange an Appointment</h1>
      <p className="mt-5 text-forest-800 leading-7">
        Appointments are arranged personally rather than through an online booking system.
        Get in touch by text, phone or email and let Kenneth know which service you are
        interested in and when you are generally available. He will get back to you to
        arrange a suitable time.
      </p>

      <p className="mt-5">Our free initial consultation helps establish realistic expectations and whether we can work together towards your desired outcome. <Link href="/suitability" className="underline text-forest-600">Is kinesiology right for me? — optional enquiry guide</Link></p>
      <div className="mt-10 grid gap-5 sm:grid-cols-2">
        <div className="rounded-2xl bg-sand-100 p-7">
          <h2 className="font-display text-xl text-forest-900">Kinesiology</h2>
          <p className="mt-2 text-sm text-forest-700">Enquire about a kinesiology session or a free initial 15-minute conversation.</p>
        </div>
        <div className="rounded-2xl bg-sand-100 p-7">
          <h2 className="font-display text-xl text-forest-900">Hyperbaric Oxygen Therapy</h2>
          <p className="mt-2 text-sm text-forest-700">Ask about session availability, packages and suitability.</p>
        </div>
      </div>

      <div className="mt-8 rounded-2xl border border-forest-100 p-7">
        <h2 className="font-display text-xl text-forest-900">Contact Kenneth</h2>
        <p className="mt-2 text-sm text-forest-700">Tap the phone number on a mobile to send a text. On a computer, it opens an email enquiry.</p>
        <p className="mt-5 text-forest-800"><span className="font-medium text-forest-900">Text / phone: </span><ContactPhoneLink className="font-medium text-forest-600 underline hover:text-ochre-500" /></p>
        <p className="mt-3 text-forest-800"><span className="font-medium text-forest-900">Email: </span><a href="mailto:kenneth.mcdonald@hotmail.com" className="font-medium text-forest-600 underline hover:text-ochre-500">kenneth.mcdonald@hotmail.com</a></p>
      </div>
      <p className="mt-8 text-sm text-forest-700">You can also read about the services and <Link href="/prices" className="underline text-forest-600">current prices</Link> before getting in touch.</p>
    </div>
  );
}
