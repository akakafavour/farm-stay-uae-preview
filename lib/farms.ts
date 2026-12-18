export type Area = "Al Khatim" | "Al Bahyah" | "Ajban";

export interface Farm {
  num: string;
  name: string;
  area: Area;
  areaAr: string;
  from: number;
  hot?: boolean;
}

export const WHATSAPP = "971504546725";

export const AREAS: Record<Area, { count: number; from: number; ar: string }> = {
  "Al Khatim": { count: 6, from: 1500, ar: "الخاتم" },
  "Al Bahyah": { count: 5, from: 1000, ar: "الباهية" },
  Ajban: { count: 1, from: 1500, ar: "عجبان" },
};

export const FARMS: Farm[] = [
  { num: "01", name: "Farmhouse 1", area: "Al Khatim", areaAr: "الخاتم", from: 1500 },
  { num: "02", name: "Farmhouse 2, with horses", area: "Al Khatim", areaAr: "الخاتم", from: 1500 },
  { num: "03", name: "Farmhouse 3, game days", area: "Al Khatim", areaAr: "الخاتم", from: 1500 },
  { num: "05", name: "Farmhouse 5, majlis lawn", area: "Al Khatim", areaAr: "الخاتم", from: 1500 },
  { num: "06", name: "Farmhouse 6, pool slide", area: "Al Khatim", areaAr: "الخاتم", from: 2000 },
  { num: "07", name: "Farmhouse 7, heated long pool", area: "Al Khatim", areaAr: "الخاتم", from: 2000, hot: true },
  { num: "01", name: "Farmhouse 1, modern villa", area: "Al Bahyah", areaAr: "الباهية", from: 1500 },
  { num: "02", name: "Farmhouse 2, family villa", area: "Al Bahyah", areaAr: "الباهية", from: 1500 },
  { num: "03", name: "Farmhouse 3, timber chalet", area: "Al Bahyah", areaAr: "الباهية", from: 1000 },
  { num: "04", name: "Farmhouse 4, A-frame cabin", area: "Al Bahyah", areaAr: "الباهية", from: 1000 },
  { num: "05", name: "Farmhouse 5, wooden cabin", area: "Al Bahyah", areaAr: "الباهية", from: 1500 },
  { num: "—", name: "Ajban farm, ask for photos", area: "Ajban", areaAr: "عجبان", from: 1500 },
];

export const HOME_LINEUP: Farm[] = [
  FARMS[0],
  FARMS[1],
  FARMS[5],
  FARMS[9],
  FARMS[8],
  FARMS[11],
];

export function fmt(n: number): string {
  return "AED " + n.toLocaleString("en-US");
}

export function waLink(message: string): string {
  return `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(message)}`;
}

export function farmWaLink(farm: Farm): string {
  const base = farm.name.split(",")[0];
  return waLink(
    `Hello Farm Stay UAE, is ${base} in ${farm.area} free on my date?`
  );
}

export const GENERIC_WA = waLink(
  "Hello Farm Stay UAE, I would like to check a date."
);
