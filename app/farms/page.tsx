import type { Metadata } from "next";
import Image from "next/image";
import { FarmsFilter } from "@/components/FarmsFilter";

export const metadata: Metadata = {
  title: "The twelve farms — Farm Stay UAE",
  description:
    "All 12 private-pool farms in Al Khatim, Al Bahyah and Ajban with whole-farm prices from AED 1,000.",
};

export default function FarmsPage() {
  return (
    <main className="pad page-head">
      <h1>The twelve farms.</h1>
      <p className="sub">
        Prices are for the whole farm, not per person. Choose an area, the
        lineup narrows. Tap a farm to ask about it on WhatsApp.
      </p>
      <FarmsFilter />
      <div className="split" style={{ marginTop: 44 }}>
        <div className="ph">
          <Image
            src="/images/pool2.jpg"
            alt="Private farm pool"
            width={1200}
            height={900}
          />
        </div>
        <div className="ph">
          <Image
            src="/images/farm.jpg"
            alt="Farm garden"
            width={1200}
            height={900}
          />
        </div>
      </div>
      <p className="muted" style={{ marginTop: 22 }}>
        Ajban farm details and photos are shared on WhatsApp. No farm is shown
        with a photo that is not its own.
      </p>
    </main>
  );
}
