import { Fraunces, IBM_Plex_Sans } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import NewsletterPopup from "@/components/NewsletterPopup";
import ChatWidget from "@/components/ChatWidget";

const fraunces = Fraunces({
  subsets: ["latin"],
  variable: "--font-fraunces",
  weight: ["400", "500", "600"],
  style: ["normal", "italic"],
});

const plex = IBM_Plex_Sans({
  subsets: ["latin"],
  variable: "--font-plex",
  weight: ["400", "500", "600"],
});

export const metadata = {
  title: "Synergistic Kinesiology | Kinesiology & Hyperbaric Oxygen Therapy, Perth",
  description:
    "Kinesiology and hyperbaric oxygen therapy in Wembley Downs, Perth WA. Heal your body via your mind, and your mind via your body.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en-AU" className={`${fraunces.variable} ${plex.variable}`}>
      <body className="font-body">
        <Header />
        <main>{children}</main>
        <Footer />
        <NewsletterPopup />
        <ChatWidget />
      </body>
    </html>
  );
}
