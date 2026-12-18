import type { Metadata } from "next";
import { BookingConfigurator } from "@/components/Configurator";

export const metadata: Metadata = {
  title: "Check a date — Farm Stay UAE",
  description:
    "Build your stay: area, date, guests, day or night. See matching farms and from-price, then confirm on WhatsApp.",
};

export default function BookingPage() {
  return <BookingConfigurator />;
}
