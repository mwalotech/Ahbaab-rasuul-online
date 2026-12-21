import { describe, it, expect } from "vitest";
import { formatTime, matchesQuery } from "@/lib/utils";
import { contactSchema } from "@/lib/validation/schemas";
import { dictionaries } from "@/data/translations";

describe("utils", () => {
  it("formats time", () => { expect(formatTime(65)).toBe("1:05"); expect(formatTime(NaN)).toBe("0:00"); });
  it("matches queries", () => { expect(matchesQuery("les", "Lesson")).toBe(true); expect(matchesQuery("zzz", "Lesson")).toBe(false); });
  it("validates contact", () => {
    expect(contactSchema.safeParse({ name: "A", email: "bad", subject: "S", message: "short" }).success).toBe(false);
    expect(contactSchema.safeParse({ name: "A", email: "a@b.co", subject: "S", message: "long enough message" }).success).toBe(true);
  });
  it("has same keys in all dictionaries", () => {
    const keys = (o: object): string[] => Object.entries(o).flatMap(([k, v]) => typeof v === "object" ? keys(v).map((s) => `${k}.${s}`) : [k]);
    const en = keys(dictionaries.en).sort();
    expect(keys(dictionaries.ar).sort()).toEqual(en);
    expect(keys(dictionaries.sw).sort()).toEqual(en);
  });
});
