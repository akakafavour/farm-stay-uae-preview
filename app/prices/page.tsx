import type { Metadata } from "next";
import { PriceLineup } from "@/components/Lineup";
import { FARMS } from "@/lib/farms";

export const metadata: Metadata = {
  title: "Prices and rules — Farm Stay UAE",
  description: "Whole-farm prices from AED 1,000 and the booking rules, plainly.",
};

const RULES: { title: string; body: string }[] = [
  {
    title: "Day visits",
    body: "10 of our 12 farms can be booked for the day with no sleepover.",
  },
  {
    title: "Events",
    body: "Welcome. Up to 30 guests at normal price. More than 30, message us and we will confirm the price. Event bookings need a 50% reservation amount.",
  },
  {
    title: "Public holidays",
    body: "Holiday prices apply on UAE public holidays. Holiday bookings need a 50% reservation amount.",
  },
  {
    title: "Extra guests",
    body: "Only at Al Bahyah farms: AED 100 per extra guest beyond the guests included in the price.",
  },
  {
    title: "Privacy",
    body: "The whole farm is yours: pool, garden and house, only your group.",
  },
  {
    title: "Where are the farms?",
    body: "Al Khatim, Ajban and Al Bahyah in Abu Dhabi, about 45 minutes from Abu Dhabi city. Exact location is shared on WhatsApp once your booking is confirmed.",
  },
];

export default function PricesPage() {
  return (
    <main className="pad page-head">
      <h1>Whole-farm prices. No surprises.</h1>
      <p className="sub">
        Price depends on the day and on whether you stay overnight. Nothing is
        booked until we confirm your date on WhatsApp.
      </p>
      <PriceLineup farms={FARMS} />
      <h2 className="big" style={{ marginTop: 52 }}>
        The rules, plainly.
      </h2>
      {RULES.map((rule) => (
        <details key={rule.title}>
          <summary>{rule.title}</summary>
          <p>{rule.body}</p>
        </details>
      ))}
    </main>
  );
}
