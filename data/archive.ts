import type { ArchiveItem } from "@/types";

export const archive: ArchiveItem[] = [
  { id: "a1", title: "Sample archived lesson", category: "lessons", type: "video", date: "2026-01-10", description: "Sample entry.", isSample: true },
  { id: "a2", title: "Sample archived audio", category: "reminders", type: "audio", date: "2026-02-14", description: "Sample entry.", isSample: true },
  { id: "a3", title: "Sample archived document", category: "general", type: "document", date: "2026-03-02", description: "Sample entry.", isSample: true },
  { id: "a4", title: "Sample archived gathering", category: "gatherings", type: "video", date: "2025-11-20", description: "Sample entry.", isSample: true },
  { id: "a5", title: "Sample archived recitation", category: "recitation", type: "audio", date: "2025-09-05", description: "Sample entry.", isSample: true },
];
