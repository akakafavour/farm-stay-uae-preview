"use client";

import { useEffect, useMemo, useState } from "react";
import Image from "next/image";
import { AREAS, fmt, waLink, type Area } from "@/lib/farms";

type Stay = "Day visit" | "Overnight";

interface ConfigState {
  area: Area;
  stay: Stay;
  date: string;
  guests: string;
  message: string;
  preview: string;
}

function defaultDate(): string {
  const d = new Date();
  d.setDate(d.getDate() + 7);
  return d.toISOString().slice(0, 10);
}

function niceDate(v: string): string {
  if (!v) return "a date to confirm";
  const d = new Date(v + "T12:00:00");
  return d.toLocaleDateString("en-GB", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}

function useConfigurator() {
  const [area, setArea] = useState<Area>("Al Khatim");
  const [stay, setStay] = useState<Stay>("Overnight");
  const [date, setDate] = useState("");
  const [guests, setGuests] = useState("12");

  useEffect(() => {
    setDate((current) => current || defaultDate());
  }, []);

  const state: ConfigState = useMemo(() => {
    const g = guests || "to confirm";
    const message = `Hello Farm Stay UAE, I would like to check availability. Area: ${area}. Date: ${niceDate(date)}. Guests: ${g}. Stay: ${stay}. Which farms are free, and what is the price?`;
    const preview = `Hello Farm Stay UAE, I would like to check availability.\nArea: ${area}. Date: ${niceDate(date)}.\nGuests: ${g}. Stay: ${stay}.\nWhich farms are free, and what is the price?`;
    return { area, stay, date, guests, message, preview };
  }, [area, stay, date, guests]);

  const notes: string[] = [];
  const guestCount = parseInt(guests, 10) || 0;
  if (area === "Al Bahyah" && guestCount > 12)
    notes.push("Al Bahyah farms price up to 12 guests, extra guests AED 100 each.");
  if (guestCount > 30) notes.push("Events over 30 guests are priced on WhatsApp.");
  if (stay === "Day visit")
    notes.push("10 of our 12 farms take day visits, we confirm which.");

  return {
    state,
    notes,
    setArea,
    setStay,
    setDate,
    setGuests,
  };
}

function ConfiguratorBox({
  hook,
}: {
  hook: ReturnType<typeof useConfigurator>;
}) {
  const { state, notes, setArea, setStay, setDate, setGuests } = hook;
  const areaInfo = AREAS[state.area];

  return (
    <div className="config">
      <fieldset>
        <legend>1. Choose your area</legend>
        <div className="choice">
          {(Object.keys(AREAS) as Area[]).map((a) => (
            <button
              key={a}
              type="button"
              aria-pressed={state.area === a}
              onClick={() => setArea(a)}
            >
              {a}
            </button>
          ))}
        </div>
      </fieldset>
      <div className="row2">
        <label>
          Date
          <input
            type="date"
            value={state.date}
            onChange={(e) => setDate(e.target.value)}
          />
        </label>
        <label>
          Guests
          <input
            type="number"
            min={1}
            max={200}
            inputMode="numeric"
            value={state.guests}
            onChange={(e) => setGuests(e.target.value)}
          />
        </label>
      </div>
      <fieldset>
        <legend>2. Day or night</legend>
        <div className="choice two">
          {(["Day visit", "Overnight"] as Stay[]).map((s) => (
            <button
              key={s}
              type="button"
              aria-pressed={state.stay === s}
              onClick={() => setStay(s)}
            >
              {s}
            </button>
          ))}
        </div>
      </fieldset>
      <div className="config-result">
        <div>
          <p className="muted">
            {areaInfo.count} {areaInfo.count === 1 ? "farm" : "farms"} in{" "}
            {state.area}, from
          </p>
          <p className="serif">{fmt(areaInfo.from)}</p>
        </div>
        <p className="side">
          whole farm
          <br />
          not per person
        </p>
      </div>
      <p className="note" aria-live="polite">
        {notes.join(" ")}
      </p>
      <a
        className="wa"
        href={waLink(state.message)}
        target="_blank"
        rel="noopener noreferrer"
      >
        Check these farms on WhatsApp
      </a>
      <p className="note">Nothing is booked until we confirm your date.</p>
    </div>
  );
}

export function Configurator() {
  const hook = useConfigurator();
  return <ConfiguratorBox hook={hook} />;
}

export function BookingConfigurator() {
  const hook = useConfigurator();
  return (
    <main className="pad split">
      <div className="page-head">
        <h1>Build your stay. See the price move.</h1>
        <p className="sub" style={{ marginBottom: 26 }}>
          Area, date, guests, day or night. The matching farms and from-price
          update as you choose, then WhatsApp carries the exact details.
        </p>
        <ConfiguratorBox hook={hook} />
      </div>
      <div>
        <div className="ph">
          <Image
            src="/images/night.jpg"
            alt="Farm pool at night"
            width={1200}
            height={900}
          />
        </div>
        <div className="msg-preview">
          <p className="label">Message preview</p>
          <p className="body">{hook.state.preview}</p>
          <p style={{ opacity: 0.8, marginTop: 16 }}>
            Nothing is booked until we confirm.
          </p>
        </div>
      </div>
    </main>
  );
}
