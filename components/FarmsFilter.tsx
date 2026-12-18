"use client";

import { useState } from "react";
import { AREAS, FARMS, type Area } from "@/lib/farms";
import { Lineup } from "./Lineup";

type Filter = "All" | Area;

const FILTERS: { value: Filter; label: string }[] = [
  { value: "All", label: "All 12" },
  { value: "Al Khatim", label: "Al Khatim الخاتم, 6" },
  { value: "Al Bahyah", label: "Al Bahyah الباهية, 5" },
  { value: "Ajban", label: "Ajban عجبان, 1" },
];

export function FarmsFilter() {
  const [filter, setFilter] = useState<Filter>("All");
  const areas = Object.keys(AREAS) as Area[];

  return (
    <>
      <div className="filter-row" role="group" aria-label="Filter by area">
        {FILTERS.map((f) => (
          <button
            key={f.value}
            type="button"
            aria-pressed={filter === f.value}
            onClick={() => setFilter(f.value)}
          >
            {f.label}
          </button>
        ))}
      </div>
      {areas
        .filter((area) => filter === "All" || filter === area)
        .map((area) => (
          <section key={area}>
            <h2 className="area-head">
              {area} {AREAS[area].ar}
            </h2>
            <Lineup farms={FARMS.filter((farm) => farm.area === area)} />
          </section>
        ))}
    </>
  );
}
