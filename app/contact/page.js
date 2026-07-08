export const metadata = {
  title: "Contact Us | Synergistic Kinesiology",
};

export default function ContactPage() {
  return (
    <div className="mx-auto max-w-3xl px-6 py-16">
      <h1 className="font-display text-4xl text-forest-900">Let's Talk</h1>
      <p className="mt-4 text-forest-800">
        Make an enquiry, tell me your story, or just say hello.
      </p>

      <div className="mt-10 space-y-4 text-forest-800">
        <p>
          <span className="font-medium text-forest-900">Phone (all messages replied to within 24 hours): </span>
          <a href="tel:0488823762" className="text-forest-600 hover:text-ochre-500">0488 823 762</a>
        </p>
        <p>
          <span className="font-medium text-forest-900">Email: </span>
          <a href="mailto:kenneth.mcdonald@hotmail.com" className="text-forest-600 hover:text-ochre-500">
            kenneth.mcdonald@hotmail.com
          </a>
        </p>
        <p>
          <span className="font-medium text-forest-900">Location: </span>
          Wembley Downs, Perth WA — exact address supplied with booking confirmation
        </p>
      </div>
    </div>
  );
}
