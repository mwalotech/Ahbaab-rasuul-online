// Prayer times for Dar es Salaam, calculated from the sun's position.
// Fajr 18°, Isha 17° (Muslim World League), Asr with shadow factor 1. Estimates only.
const LAT = -6.7924, LNG = 39.2083, TZ = 3;
const rad = (d: number) => (d * Math.PI) / 180, deg = (r: number) => (r * 180) / Math.PI;
export const PRAYERS = ["Fajr", "Dhuhr", "Asr", "Maghrib", "Isha"] as const;

/** Hours after midnight (East Africa Time) for the calendar day y-m-d. */
export function prayerHours(y: number, m: number, d: number): number[] {
  const n = Date.UTC(y, m - 1, d, 12 - TZ) / 86400000 - 10957.5; // days since J2000
  const g = rad((357.529 + 0.98560028 * n) % 360);
  const q = (280.459 + 0.98564736 * n) % 360;
  const L = rad((q + 1.915 * Math.sin(g) + 0.02 * Math.sin(2 * g)) % 360);
  const e = rad(23.439 - 0.00000036 * n);
  const dec = Math.asin(Math.sin(e) * Math.sin(L));
  const ra = (deg(Math.atan2(Math.cos(e) * Math.sin(L), Math.cos(L))) / 15 + 24) % 24;
  let eqt = ((q + 360) % 360) / 15 - ra;
  if (eqt > 12) eqt -= 24;
  if (eqt < -12) eqt += 24;
  const noon = 12 + TZ - LNG / 15 - eqt;
  const lat = rad(LAT);
  const span = (alt: number) => deg(Math.acos((Math.sin(alt) - Math.sin(lat) * Math.sin(dec)) / (Math.cos(lat) * Math.cos(dec)))) / 15;
  const asr = Math.atan(1 / (1 + Math.tan(Math.abs(lat - dec))));
  return [noon - span(rad(-18)), noon + 1 / 60, noon + span(asr), noon + span(rad(-0.833)), noon + span(rad(-17))];
}
export const clock = (h: number) => { const t = Math.round(h * 60); return `${String(Math.floor(t / 60) % 24).padStart(2, "0")}:${String(t % 60).padStart(2, "0")}`; };
