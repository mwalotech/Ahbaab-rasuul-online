export type Quote = { ar: string; en: string; ref: string };
export const AYAT: Quote[] = [
  { ar: "فَإِنَّ مَعَ الْعُسْرِ يُسْرًا", en: "So truly, with hardship comes ease.", ref: "Qur'an 94:5" },
  { ar: "أَلَا بِذِكْرِ اللَّهِ تَطْمَئِنُّ الْقُلُوبُ", en: "Surely in the remembrance of Allah do hearts find rest.", ref: "Qur'an 13:28" },
  { ar: "فَاذْكُرُونِي أَذْكُرْكُمْ", en: "Remember Me, and I will remember you.", ref: "Qur'an 2:152" },
  { ar: "لَا يُكَلِّفُ اللَّهُ نَفْسًا إِلَّا وُسْعَهَا", en: "Allah does not burden a soul beyond what it can bear.", ref: "Qur'an 2:286" },
  { ar: "لَا تَقْنَطُوا مِن رَّحْمَةِ اللَّهِ", en: "Do not despair of the mercy of Allah.", ref: "Qur'an 39:53" },
  { ar: "وَقُل رَّبِّ زِدْنِي عِلْمًا", en: "And say: My Lord, increase me in knowledge.", ref: "Qur'an 20:114" },
  { ar: "إِنَّ اللَّهَ مَعَ الصَّابِرِينَ", en: "Truly, Allah is with the patient.", ref: "Qur'an 2:153" },
];
export const HADITH: Quote[] = [
  { ar: "إِنَّمَا الْأَعْمَالُ بِالنِّيَّاتِ", en: "Actions are judged by intentions.", ref: "Bukhari 1, Muslim 1907" },
  { ar: "لَا يُؤْمِنُ أَحَدُكُمْ حَتَّى يُحِبَّ لِأَخِيهِ مَا يُحِبُّ لِنَفْسِهِ", en: "None of you truly believes until he loves for his brother what he loves for himself.", ref: "Bukhari 13, Muslim 45" },
  { ar: "خَيْرُكُمْ مَنْ تَعَلَّمَ الْقُرْآنَ وَعَلَّمَهُ", en: "The best of you are those who learn the Qur'an and teach it.", ref: "Bukhari 5027" },
  { ar: "الطُّهُورُ شَطْرُ الْإِيمَانِ", en: "Purity is half of faith.", ref: "Muslim 223" },
  { ar: "الْكَلِمَةُ الطَّيِّبَةُ صَدَقَةٌ", en: "A good word is charity.", ref: "Bukhari 2989, Muslim 1009" },
  { ar: "مَنْ سَلَكَ طَرِيقًا يَلْتَمِسُ فِيهِ عِلْمًا سَهَّلَ اللَّهُ لَهُ بِهِ طَرِيقًا إِلَى الْجَنَّةِ", en: "Whoever takes a path seeking knowledge, Allah makes easy for him a path to Paradise.", ref: "Muslim 2699" },
  { ar: "مَنْ صَلَّى عَلَيَّ وَاحِدَةً صَلَّى اللَّهُ عَلَيْهِ عَشْرًا", en: "Whoever sends one blessing on me, Allah blesses him ten times.", ref: "Muslim 408" },
];
export const DUAS: Quote[] = [
  { ar: "رَبَّنَا آتِنَا فِي الدُّنْيَا حَسَنَةً وَفِي الْآخِرَةِ حَسَنَةً وَقِنَا عَذَابَ النَّارِ", en: "Our Lord, give us good in this world and good in the Hereafter, and protect us from the punishment of the Fire.", ref: "Qur'an 2:201" },
  { ar: "رَّبِّ ارْحَمْهُمَا كَمَا رَبَّيَانِي صَغِيرًا", en: "My Lord, have mercy on them both as they raised me when I was small.", ref: "Qur'an 17:24" },
  { ar: "رَبَّنَا لَا تُزِغْ قُلُوبَنَا بَعْدَ إِذْ هَدَيْتَنَا", en: "Our Lord, do not let our hearts stray after You have guided us.", ref: "Qur'an 3:8" },
];
/** Changes at midnight, East Africa Time. */
export const ofTheDay = (list: Quote[], now = Date.now()) => list[Math.floor((now + 3 * 3600e3) / 86400e3) % list.length];
