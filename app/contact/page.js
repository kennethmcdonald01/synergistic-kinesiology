import ContactPhoneLink from "@/components/ContactPhoneLink";

export const metadata = {
  title: "Contact Us | Synergistic Kinesiology",
};

export default function ContactPage() {
  return (
    <div className="mx-auto max-w-3xl px-6 py-16">
      <h1 className="font-display text-4xl text-forest-900">Let's Talk</h1>
      <p className="mt-4 text-forest-800">
        Make an enquiry, tell me your story, or just say hello. Appointments are arranged
        personally by text, phone or email.
      </p>

      <div className="mt-10 space-y-5 text-forest-800">
        <p>
          <span className="font-medium text-forest-900">Text / phone: </span>
          <ContactPhoneLink className="text-forest-600 underline hover:text-ochre-500" />
          <span className="block mt-1 text-sm text-forest-600">Tap the number on a mobile to send a text; on a computer it opens an email enquiry.</span>
        </p>
        <p>
          <span className="font-medium text-forest-900">Email: </span>
          <a href="mailto:kenneth.mcdonald@hotmail.com" className="text-forest-600 underline hover:text-ochre-500">kenneth.mcdonald@hotmail.com</a>
        </p>
        <p>
          <span className="font-medium text-forest-900">Location: </span>
          Wembley Downs, Perth WA — exact address supplied when arranging an appointment
        </p>
      </div>
    </div>
  );
}
