import type { FaqItem } from "@/types";

// Editable. Replace with client-approved answers or load from a CMS.
export const faqs: FaqItem[] = [
  { id: "f1", category: "general", question: "What is this platform?", answer: "Sample answer. The client will supply the approved description." },
  { id: "f2", category: "account", question: "How do I log in?", answer: "Use the Log in page. Demo accounts are listed in the README until real authentication is connected." },
  { id: "f3", category: "media", question: "Why can't I play some videos or audios?", answer: "Sample media has no files attached yet. Authorized files will be added by the client." },
  { id: "f4", category: "general", question: "How can I contact the team?", answer: "Use the Contact page. Contact details are placeholders until the client supplies them." },
];
