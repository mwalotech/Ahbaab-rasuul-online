import type { ContentKind } from "@/types";
import type { Dictionary } from "@/data/translations";

export type FieldType = "text" | "textarea" | "number" | "date" | "url" | "select" | "checkbox";
type FKey = keyof Dictionary["admin"]["f"];
export interface FieldDef { key: string; label: FKey | "title" | "category"; type: FieldType; required?: boolean; options?: string[]; default?: unknown }

const title: FieldDef = { key: "title", label: "title", type: "text", required: true };
const category: FieldDef = { key: "category", label: "category", type: "text", required: true, default: "general" };
const description: FieldDef = { key: "description", label: "description", type: "textarea", default: "" };

// Field definitions drive the admin form for every content kind.
export const FIELDS: Record<ContentKind, FieldDef[]> = {
  videos: [title, category, description, { key: "durationMin", label: "duration", type: "number", default: 0 }, { key: "src", label: "mediaUrl", type: "url" }, { key: "thumbnail", label: "thumbnail", type: "url" }, { key: "featured", label: "featured", type: "checkbox", default: false }],
  archive: [title, category, { key: "type", label: "type", type: "select", options: ["video", "audio", "document"], default: "document" }, { key: "date", label: "date", type: "date", required: true }, description],
  library: [title, { key: "section", label: "section", type: "select", options: ["quran", "burda", "dua", "seerah", "fiqh", "other"], default: "dua" }, { key: "cover", label: "thumbnail", type: "url" }, { key: "pages", label: "pages" as FKey, type: "number", default: 0 }, { key: "author", label: "author", type: "text" }, description, { key: "format", label: "format", type: "select", options: ["PDF", "Text"], default: "PDF" }, { key: "pdfUrl", label: "pdfUrl", type: "url" }, { key: "body", label: "body", type: "textarea", default: "" }],
  audioTracks: [title, { key: "series", label: "series", type: "text", required: true }, { key: "durationSec", label: "durationSec", type: "number", default: 0 }, { key: "src", label: "mediaUrl", type: "url" }],
  updates: [title, { key: "category", label: "category", type: "select", options: ["news", "events"], default: "news" }, { key: "image", label: "thumbnail", type: "url" }, { key: "date", label: "date", type: "date", required: true }, { key: "excerpt", label: "excerpt", type: "textarea", default: "" }, { key: "body", label: "body", type: "textarea", default: "" }, { key: "featured", label: "featured", type: "checkbox", default: false }],
  faqs: [category, { key: "question", label: "question", type: "text", required: true }, { key: "answer", label: "answer", type: "textarea", required: true }],
};

export const rowLabel = (r: Record<string, unknown>): string => String(r.title ?? r.question ?? r.id);

export function isSafeUrl(v: string): boolean {
  return v === "" || v.startsWith("/") || v.startsWith("https://");
}
