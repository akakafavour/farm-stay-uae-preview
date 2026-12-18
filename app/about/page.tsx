import type { Metadata } from "next";
import Image from "next/image";
import { GENERIC_WA } from "@/lib/farms";

export const metadata: Metadata = {
  title: "About — Farm Stay UAE",
  description:
    "Privately owned farms in Al Khatim, Ajban and Al Bahyah, booked directly. Taking bookings since October 2024.",
};

export default function AboutPage() {
  return (
    <main className="pad split">
      <div className="page-head">
        <h1>Privately owned farms, booked directly with us.</h1>
        <p className="sub">
          Farm Stay UAE handles every booking across Al Khatim, Ajban and Al
          Bahyah. Taking bookings since October 2024. Each farm is clean and
          ready before you arrive.
        </p>
        <p className="quote">All 9 Facebook reviewers recommend us.</p>
        <p className="muted" style={{ margin: "14px 0 26px" }}>
          “Mr. Adnan was very trustworthy and helpful.” Janith D., April 2026
        </p>
        <a
          className="wa"
          style={{ display: "inline-block", width: "auto" }}
          href={GENERIC_WA}
          target="_blank"
          rel="noopener noreferrer"
        >
          Talk to us on WhatsApp
        </a>
      </div>
      <div className="ph" style={{ height: 640 }}>
        <Image
          src="/images/majlis.jpg"
          alt="Majlis seating set out for guests"
          width={1200}
          height={1400}
        />
      </div>
    </main>
  );
}
