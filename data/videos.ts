import type { VideoItem } from "@/types";

// Sample entries only. src is null until authorized media is supplied.
export const videos: VideoItem[] = [
  { id: "v1", title: "Sample lesson 1", category: "lessons", durationMin: 24, description: "Placeholder description for a lesson.", thumbnail: null, src: null, featured: true, isSample: true },
  { id: "v2", title: "Sample gathering recording", category: "gatherings", durationMin: 58, description: "Placeholder description for a gathering.", thumbnail: null, src: null, isSample: true },
  { id: "v3", title: "Sample recitation", category: "recitation", durationMin: 12, description: "Placeholder description for a recitation video.", thumbnail: null, src: null, isSample: true },
  { id: "v4", title: "Sample reminder", category: "reminders", durationMin: 6, description: "Placeholder description for a short reminder.", thumbnail: null, src: null, isSample: true },
  { id: "v5", title: "Sample lesson 2", category: "lessons", durationMin: 31, description: "Placeholder description for a second lesson.", thumbnail: null, src: null, isSample: true },
];
