export const weddingConfig = {
  couple: {
    groom: {
      name: "Mohamed Thoufeek",
      parents: "",
    },
    bride: {
      name: "Shifa Jasmine",
      parents: "",
    },
    photo: "",
    photoAlt: "Mohamed Thoufeek and Shifa Jasmine",
  },

  eventType: "Nikah Ceremony",

  wedding: {
    date: "2026-09-27T12:00:00",
    displayDate: "September 27, 2026",
    dayOfWeek: "Sunday",
    dayNumber: 27,
    monthYear: "September, 2026",
    time: "12:00 PM",
    timezone: "Asia/Kolkata",
  },

  welcomeMessage:
    "Your presence and blessings will make this occasion even more special.",

  venues: {
    wedding: {
      name: "Jummah Masjid Vadakku Mangudi",
      location: "Jummah Masjid Vadakku Mangudi, Thanjavur, Tamil Nadu 614303",
      mapUrl: "https://maps.app.goo.gl/F3o4FyLsZe93E1DN7",
      embedUrl:
        "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3925.886!2d79.2254095!3d10.8862996!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3baacf3680058393%3A0x2a4efc1199f90a49!2sJummah%20Masjid%20Vadakku%20Mangudi!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin",
      coordinates: { lat: 10.8862996, lng: 79.2254095 },
    },
  },

  timeline: [
    {
      id: "garland",
      title: "Garland Exchange Ceremony",
      time: "11:00 AM",
      location: "Groom's Residence",
      note: "",
    },
    {
      id: "nikah",
      title: "Nikah",
      time: "12:00 PM",
      location: "Jummah Masjid Vadakku Mangudi, Thanjavur, Tamil Nadu 614303",
      note: "",
    },
    {
      id: "banquet",
      title: "Banquet Reception",
      time: "Following Nikah",
      location:
        "Madrasa Manbaul Huda Banquet Hall, Vanjuvazhi & Vadakkumangudi",
      note: "Followed by a feast and hospitality",
    },
  ],

  preWeddingEvents: [] as Array<{
    id: string;
    date: string;
    time: string;
  }>,

  transportation: {
    shuttle:
      "Please contact the family for travel arrangements to Jummah Masjid Vadakku Mangudi, Thanjavur.",
    parking:
      "Parking will be available at the venue. Kindly arrive a few minutes early.",
  },

  meta: {
    title: "Mohamed Thoufeek & Shifa Jasmine — Nikah Invitation",
    description:
      "You're invited to the Nikah ceremony of Mohamed Thoufeek & Shifa Jasmine",
  },
} as const;

export type WeddingConfig = typeof weddingConfig;
