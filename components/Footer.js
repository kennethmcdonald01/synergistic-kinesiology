import ContactPhoneLink from "@/components/ContactPhoneLink";

export default function Footer() {
  return (
    <footer className="border-t border-forest-100 bg-forest-900 py-12 text-sand-100">
      <div className="mx-auto grid max-w-6xl gap-8 px-6 md:grid-cols-3">
        <div>
          <p className="font-display text-lg text-sand-50">Synergistic Kinesiology</p>
          <p className="mt-2 text-sm text-sage-300">
            Heal your body via your mind, and your mind via your body.
          </p>
        </div>
        <div className="text-sm">
          <p className="mb-2 font-body text-sand-50">Contact</p>
          <p>
            <ContactPhoneLink className="hover:text-ochre-400" />
          </p>
          <p>
            <a href="mailto:kenneth.mcdonald@hotmail.com" className="hover:text-ochre-400">
              kenneth.mcdonald@hotmail.com
            </a>
          </p>
          <p className="mt-2 text-sage-300">Wembley Downs, Perth WA — address supplied when arranging an appointment</p>
        </div>
        <div className="text-sm">
          <p className="mb-2 font-body text-sand-50">Site</p>
          <ul className="space-y-1 text-sage-300">
            <li><a href="/prices" className="hover:text-ochre-400">Prices &amp; special offers</a></li>
            <li><a href="/privacy-policy" className="hover:text-ochre-400">Privacy policy</a></li>
          </ul>
        </div>
      </div>
      <p className="mt-10 text-center text-xs text-sage-300">
        © {new Date().getFullYear()} Synergistic Kinesiology. All rights reserved.
      </p>
    </footer>
  );
}
