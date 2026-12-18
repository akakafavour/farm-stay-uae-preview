import type { Metadata } from "next";
import { GENERIC_WA } from "@/lib/farms";

export const metadata: Metadata = {
  title: "Contact — Farm Stay UAE",
  description: "Message Farm Stay UAE on WhatsApp: +971 50 454 6725.",
};

export default function ContactPage() {
  return (
    <main className="dark pad" style={{ minHeight: "72svh" }}>
      <h1 style={{ fontSize: "clamp(48px,7vw,90px)", maxWidth: "12ch" }}>
        One tap, and you are talking to us.
      </h1>
      <div className="contact-grid">
        <div>
          <p className="label">WhatsApp</p>
          <p className="serif">+971 50 454 6725</p>
          <a
            className="wa"
            href={GENERIC_WA}
            target="_blank"
            rel="noopener noreferrer"
          >
            Message now
          </a>
        </div>
        <div>
          <p className="label">Areas</p>
          <p style={{ fontSize: 20, marginTop: 12, lineHeight: 1.8 }}>
            Al Khatim الخاتم
            <br />
            Ajban عجبان
            <br />
            Al Bahyah الباهية
          </p>
          <p style={{ opacity: 0.8, marginTop: 10 }}>
            Exact location on confirmation.
          </p>
        </div>
        <div>
          <p className="label">Social</p>
          <p style={{ fontSize: 20, marginTop: 12, lineHeight: 1.8 }}>
            Instagram @farm_stay_uae_
            <br />
            Facebook: Farm Stay UAE
          </p>
        </div>
      </div>
    </main>
  );
}
