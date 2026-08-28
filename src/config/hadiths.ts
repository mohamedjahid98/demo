export interface Hadith {
  id: string;
  arabic: string;
  english: string;
  source: string;
}

export const marriageHadiths: Hadith[] = [
  {
    id: "marriage-sunnah",
    arabic: "النِّكَاحُ مِنْ سُنَّتِي، فَمَنْ لَمْ يَعْمَلْ بِسُنَّتِي فَلَيْسَ مِنِّي",
    english:
      "Marriage is part of my Sunnah, and whoever does not follow my Sunnah has nothing to do with me.",
    source: "Sunan Ibn Majah",
  },
  {
    id: "righteous-spouse",
    arabic: "الدُّنْيَا مَتَاعٌ، وَخَيْرُ مَتَاعِ الدُّنْيَا الْمَرْأَةُ الصَّالِحَةُ",
    english:
      "The world is but goods, and the best of the goods of this world is a righteous wife.",
    source: "Sahih Muslim",
  },
  {
    id: "best-to-family",
    arabic: "خَيْرُكُمْ خَيْرُكُمْ لِأَهْلِهِ، وَأَنَا خَيْرُكُمْ لِأَهْلِي",
    english:
      "The best of you are those who are best to their families, and I am the best of you to my family.",
    source: "Sunan at-Tirmidhi",
  },
  {
    id: "love-and-mercy",
    arabic:
      "وَمِنْ آيَاتِهِ أَنْ خَلَقَ لَكُمْ مِنْ أَنْفُسِكُمْ أَزْوَاجًا لِتَسْكُنُوا إِلَيْهَا وَجَعَلَ بَيْنَكُمْ مَوَدَّةً وَرَحْمَةً",
    english:
      "And among His signs is that He created for you mates from among yourselves, that you may dwell in tranquility with them, and He has put love and mercy between you.",
    source: "Qur'an 30:21",
  },
  {
    id: "young-men-marry",
    arabic:
      "يَا مَعْشَرَ الشَّبَابِ مَنِ اسْتَطَاعَ مِنْكُمُ الْبَاءَةَ فَلْيَتَزَوَّجْ، فَإِنَّهُ أَغَضُّ لِلْبَصَرِ وَأَحْصَنُ لِلْفَرْجِ",
    english:
      "O young men, whoever among you can afford it, let him marry, for it is more effective in lowering the gaze and guarding chastity.",
    source: "Sunan Ibn Majah",
  },
];
