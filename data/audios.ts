import type { AudioTrack } from "@/types";

// Sample tracks. src is null: no unlicensed audio is bundled.
export const audioTracks: AudioTrack[] = [
  { id: "t1", series: "Sample series: lessons", title: "Sample track 1", durationSec: 600, src: null, isSample: true },
  { id: "t2", series: "Sample series: lessons", title: "Sample track 2", durationSec: 840, src: null, isSample: true },
  { id: "t3", series: "Sample series: reminders", title: "Sample track 3", durationSec: 300, src: null, isSample: true },
];
