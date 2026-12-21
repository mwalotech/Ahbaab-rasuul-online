export type Locale = "en" | "ar" | "sw";
export type Role = "user" | "admin";

export interface User { id: string; name: string; email: string; role: Role }

export interface Sourced { isSample: boolean }

export interface VideoItem extends Sourced {
  id: string; title: string; category: string; durationMin: number;
  description: string; thumbnail: string | null; src: string | null; featured?: boolean;
}
export interface ArchiveItem extends Sourced {
  id: string; title: string; category: string; type: "video" | "audio" | "document";
  date: string; description: string;
}
export type LibrarySection = "quran" | "burda" | "dua" | "seerah" | "fiqh" | "other";
export interface LibraryResource extends Sourced {
  id: string; section: LibrarySection; title: string; author: string | null;
  description: string; format: "PDF" | "Text"; cover?: string; pages?: number; pdfUrl: string | null; body?: string;
}
export interface AudioTrack extends Sourced {
  id: string; series: string; title: string; durationSec: number; src: string | null;
}
export interface UpdateItem extends Sourced {
  id: string; title: string; category: string; date: string; image?: string; excerpt: string; body: string; featured?: boolean;
}
export interface FaqItem { id: string; category: string; question: string; answer: string }
export interface LiveComment { id: string; author: string; text: string }
export type LiveStatus = "offline" | "connecting" | "live" | "ended";

export type ContentKind = "videos" | "archive" | "library" | "audioTracks" | "updates" | "faqs";
export interface ContentState {
  videos: VideoItem[]; archive: ArchiveItem[]; library: LibraryResource[];
  audioTracks: AudioTrack[]; updates: UpdateItem[]; faqs: FaqItem[];
}
