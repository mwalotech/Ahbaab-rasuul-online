import type { UpdateItem } from "@/types";

export const updates: UpdateItem[] = [
  { id: "u1", title: "Sample featured update", category: "announcements", date: "2026-01-01", excerpt: "Sample excerpt. Replace with a real announcement.", body: "Sample content. This is not a real announcement.", featured: true, isSample: true },
  { id: "u2", title: "Sample update two", category: "general", date: "2026-01-02", excerpt: "Sample excerpt.", body: "Sample content. This is not a real announcement.", isSample: true },
  { id: "u3", title: "Sample update three", category: "general", date: "2026-01-03", excerpt: "Sample excerpt.", body: "Sample content. This is not a real announcement.", isSample: true },
];
