export const INTERESTS = ["Lectures", "Seerah", "Burdah", "Qur'an", "Duas", "Live Sessions"] as const;
export const BOOKS = ["Burdah", "Al-Hikam", "Twayibal Asmaa", "Balagha"] as const;

// "Qur’an", "quran" and "Qur'an" all match; so do "Duas"/"dua" and "Burdah"/"burda".
const norm = (s: string) => s.toLowerCase().replace(/[^a-z0-9 ]/g, "").replace(/(s|h)\b/g, "");
export const matches = (wanted: string[], ...fields: (string | undefined)[]) => {
  const hay = norm(fields.filter(Boolean).join(" "));
  return wanted.some((w) => hay.includes(norm(w)));
};
