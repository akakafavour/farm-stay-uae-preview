import Link from "next/link";
import { farmWaLink, fmt, type Farm } from "@/lib/farms";

export function LineupRow({ farm }: { farm: Farm }) {
  const inner = (
    <>
      <span>{farm.num}</span>
      <b>{farm.name}</b>
      <span className="area">
        {farm.area} {farm.areaAr}
      </span>
      <span>from {fmt(farm.from)}</span>
    </>
  );
  if (farm.hot) {
    return (
      <Link className="hot" href="/farmhouse-7">
        {inner}
      </Link>
    );
  }
  return (
    <a href={farmWaLink(farm)} target="_blank" rel="noopener noreferrer">
      {inner}
    </a>
  );
}

export function Lineup({ farms }: { farms: Farm[] }) {
  return (
    <div className="lineup">
      {farms.map((farm) => (
        <LineupRow key={`${farm.area}-${farm.num}-${farm.name}`} farm={farm} />
      ))}
    </div>
  );
}

export function PriceLineup({ farms }: { farms: Farm[] }) {
  return (
    <div className="lineup" style={{ marginTop: 34 }}>
      {farms.map((farm) => (
        <div
          key={`${farm.area}-${farm.num}-${farm.name}`}
          className={farm.hot ? "row hot" : "row"}
        >
          <span>{farm.num}</span>
          <b>{farm.name}</b>
          <span className="area">
            {farm.area} {farm.areaAr}
          </span>
          <span>from {fmt(farm.from)}</span>
        </div>
      ))}
    </div>
  );
}
