export interface TranslationKeys {
  gate: {
    invited: string;
    tapToOpen: string;
  };
  hero: {
    bismillah: string;
    blessingIntro: string;
    nikahInvite: string;
    presenceMessage: string;
    scroll: string;
  };
  welcome: {
    title: string;
    greetingArabic: string;
    titleArabic: string;
    inviteArabic: string;
    messageArabic: string;
    closingArabic: string;
  };
  hadith: {
    title: string;
    subtitle: string;
    swipeHint: string;
    prev: string;
    next: string;
    goTo: string;
  };
  scratch: {
    title: string;
    titleArabic: string;
    subtitle: string;
    hint: string;
    revealed: string;
    wishTitle: string;
    wishMessage: string;
    wishArabic: string;
    wishClosing: string;
  };
  invite: {
    title: string;
    at: string;
  };
  countdown: {
    title: string;
    days: string;
    hours: string;
    minutes: string;
    seconds: string;
  };
  timeline: {
    title: string;
    dateLabel: string;
  };
  venue: {
    weddingTitle: string;
    receptionTitle: string;
    viewMap: string;
  };
  events: {
    title: string;
    mehendi: string;
    sangeet: string;
    haldi: string;
  };
  transport: {
    title: string;
    shuttle: string;
    parking: string;
    contact: string;
  };
  footer: {
    closing: string;
    withLove: string;
  };
  blessing: {
    title: string;
    arabic: string;
    transliteration: string;
    english: string;
  };
}

export const en: TranslationKeys = {
  gate: {
    invited: "You're Invited",
    tapToOpen: "TAP TO OPEN",
  },
  hero: {
    bismillah: "بِسْمِ ٱللَّٰهِ ٱلرَّحْمَٰنِ ٱلرَّحِيمِ",
    blessingIntro: "With the blessings of Allah,",
    nikahInvite: "We joyfully invite you to the Nikah ceremony of",
    presenceMessage:
      "Your presence and blessings will make this occasion even more special",
    scroll: "Scroll",
  },
  welcome: {
    title: "A Warm Welcome",
    greetingArabic: "السَّلَامُ عَلَيْكُمْ وَرَحْمَةُ اللَّهِ وَبَرَكَاتُهُ",
    titleArabic: "أَهْلًا وَسَهْلًا بِكُمْ",
    inviteArabic: "بِبَرَكَةِ اللَّهِ، نَتَشَرَّفُ بِدَعْوَتِكُمْ لِحُضُورِ نِكَاحِنَا",
    messageArabic:
      "إِنَّ حُضُورَكُمْ وَدُعَاءَاتِكُمُ الطَّيِّبَةَ يَجْعَلُ هَذِهِ الْمُنَاسَبَةَ أَكْثَرَ بَهْجَةً وَسُرُورًا",
    closingArabic: "جَزَاكُمُ اللَّهُ خَيْرًا",
  },
  hadith: {
    title: "Blessings on Marriage",
    subtitle: "Words of guidance for a blessed union",
    swipeHint: "Swipe or use arrows",
    prev: "Previous hadith",
    next: "Next hadith",
    goTo: "Go to hadith",
  },
  scratch: {
    title: "Save the Special Day",
    titleArabic: "احْفَظُوا هَذَا التَّارِيخَ",
    subtitle: "Scratch below to reveal when we celebrate our Nikah",
    hint: "Scratch to reveal the date",
    revealed: "Save the Date!",
    wishTitle: "We Hope to See You There",
    wishMessage:
      "Your presence and warm wishes would mean the world to us on this blessed day.",
    wishArabic:
      "نَتَطَلَّعُ لِرُؤْيَتِكُمْ وَمُشَارَكَتِكُمْ فَرْحَتَنَا فِي هَذَا الْيَوْمِ الْمُبَارَكِ",
    wishClosing: "بَارَكَ اللَّهُ لَنَا وَلَكُمْ",
  },
  invite: {
    title: "You're Invited!",
    at: "At",
  },
  countdown: {
    title: "Counting Down to the Nikah",
    days: "Days",
    hours: "Hours",
    minutes: "Minutes",
    seconds: "Seconds",
  },
  timeline: {
    title: "Insha Allah — Program Schedule",
    dateLabel: "Date",
  },
  venue: {
    weddingTitle: "Nikah Venue",
    receptionTitle: "Banquet Venue",
    viewMap: "View on Google Maps",
  },
  events: {
    title: "Pre-Wedding Events",
    mehendi: "Mehendi Ceremony",
    sangeet: "Sangeet Night",
    haldi: "Haldi Ceremony",
  },
  transport: {
    title: "Transportation",
    shuttle: "Travel Information",
    parking: "Parking",
    contact: "For queries, contact",
  },
  footer: {
    closing: "Kindly grace the occasion with your presence and duas",
    withLove: "With love,",
  },
  blessing: {
    title: "Blessing for the Couple",
    arabic: "بَارَكَ اللَّهُ لَكَ وَبَارَكَ عَلَيْكَ وَجَمَعَ بَيْنَكُمَا فِي خَيْرٍ",
    transliteration:
      "Bārakallāhu laka wa bāraka 'alayka wa jama'a baynakumā fī khayr",
    english:
      "May Allah bless you, shower His blessings upon you, and keep you both united in goodness — a prayer carried by every hand raised for you today.",
  },
};
