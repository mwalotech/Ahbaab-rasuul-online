import type { Locale } from "@/types";
import en, { type Dictionary } from "./en";
import sw from "./sw";
import ar from "./ar";

export const dictionaries: Record<Locale, Dictionary> = { en, sw, ar };
export const LOCALES: { code: Locale; label: string; dir: "ltr" | "rtl" }[] = [
  { code: "en", label: "English", dir: "ltr" },
  { code: "ar", label: "العربية", dir: "rtl" },
  { code: "sw", label: "Kiswahili", dir: "ltr" },
];
export const isLocale = (v: unknown): v is Locale => v === "en" || v === "ar" || v === "sw";
export type { Dictionary };
