import Link from "next/link";

const links = [
  { href: "/kinesiology", label: "Kinesiology" },
  { href: "/hyperbaric-oxygen-therapy", label: "Hyperbaric Oxygen" },
  { href: "/prices", label: "Prices" },
  { href: "/blog", label: "Blog" },
  { href: "/contact", label: "Contact" },
];

export default function Header() {
  return (
    <header className="sticky top-0 z-40 border-b border-forest-100 bg-sand-50/90 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
        <Link href="/" className="flex flex-col leading-tight">
          <span className="font-display text-xl text-forest-900">Synergistic Kinesiology</span>
          <span className="text-xs uppercase tracking-[0.2em] text-ochre-500">Perth, WA</span>
        </Link>
        <nav className="hidden gap-8 font-body text-sm text-forest-800 md:flex">
          {links.map((l) => (
            <Link key={l.href} href={l.href} className="transition hover:text-ochre-500">
              {l.label}
            </Link>
          ))}
        </nav>
        <Link
          href="/book-appointment"
          className="rounded-full bg-forest-800 px-5 py-2 text-sm font-body text-sand-50 transition hover:bg-forest-600"
        >
          Arrange an Appointment
        </Link>
      </div>
    </header>
  );
}
