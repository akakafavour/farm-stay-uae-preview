import type { Metadata } from "next";
import Image from "next/image";
import { Configurator } from "@/components/Configurator";

export const metadata: Metadata = {
  title: "Farmhouse 7, Al Khatim — Farm Stay UAE",
  description:
    "Five bedrooms, five bathrooms and a heated long pool in Al Khatim. Whole farm from AED 2,000.",
};

export default function Farmhouse7Page() {
  return (
    <main>
      <section className="detail">
        <div className="detail-media">
          <Image
            src="/images/hero.jpg"
            alt="Farmhouse 7 private pool and garden"
            fill
            priority
            sizes="(max-width: 900px) 100vw, 55vw"
            style={{ objectFit: "cover" }}
          />
        </div>
        <div className="detail-copy">
          <p className="label">07 · Al Khatim الخاتم</p>
          <h1>Farmhouse 7. The long pool, heated.</h1>
          <p className="muted" style={{ fontSize: 20 }}>
            Five bedrooms, five bathrooms. Our roomiest farm for big families
            staying the night, warm enough to swim all winter.
          </p>
          <div className="price-line">
            <div>
              <p className="muted">whole farm from</p>
              <p className="serif">AED 2,000</p>
            </div>
            <p className="muted" style={{ textAlign: "right" }}>
              day or overnight,
              <br />
              price by date
            </p>
          </div>
          <div style={{ marginTop: 24 }}>
            <Configurator />
          </div>
        </div>
      </section>
      <section className="pad split">
        <div>
          <details open>
            <summary>What is here</summary>
            <p>
              5 bedrooms, 5 bathrooms, private heated long pool, majlis
              seating, garden.
            </p>
          </details>
          <details>
            <summary>Location</summary>
            <p>
              Al Khatim, about 45 minutes from Abu Dhabi city. Exact location
              shared once booking is confirmed.
            </p>
          </details>
          <details>
            <summary>Rules for this farm</summary>
            <p>
              Events up to 30 guests at normal price. Holiday and event
              bookings need a 50% reservation amount.
            </p>
          </details>
          <details>
            <summary>Privacy</summary>
            <p>
              The whole farm is yours: pool, garden and house, only your
              group.
            </p>
          </details>
        </div>
        <div className="ph">
          <Image
            src="/images/majlis.jpg"
            alt="Majlis seating at the farm"
            width={1200}
            height={900}
          />
        </div>
      </section>
    </main>
  );
}
