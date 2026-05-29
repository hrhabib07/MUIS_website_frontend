export interface Event {
  slug: string;
  title: string;
  date: string;
  time: string;
  location: string;
  category: string;
  thumbnail: string;
  blurb: string;
  description: string;
  isPast: boolean;
  resources?: { label: string; url: string }[];
  gallery?: string[];
  winners?: string[];
}

export const events: Event[] = [
  {
    slug: "quran-tafseer-workshop",
    title: "Quran Tafseer Workshop",
    date: "2025-06-12",
    time: "6:00 PM – 8:00 PM",
    location: "Student Union Room 204",
    category: "Education",
    thumbnail: "/images/events/tafseer.jpg",
    blurb: "Explore Surah Al-Kahf with guest scholar Sheikh Ibrahim Rahman.",
    description:
      "Join us for an immersive tafseer workshop covering Surah Al-Kahf. Sheikh Ibrahim Rahman will guide us through key themes of faith, trials, and divine wisdom. Light refreshments provided.",
    isPast: false,
    resources: [
      { label: "Pre-read PDF", url: "/documents/al-kahf-preread.pdf" },
    ],
  },
  {
    slug: "community-iftar",
    title: "Community Iftar Gathering",
    date: "2025-06-20",
    time: "7:30 PM – 9:30 PM",
    location: "Main Campus Lawn",
    category: "Social",
    thumbnail: "/images/events/iftar.jpg",
    blurb: "Break fast together under the stars with halal cuisine and nasheeds.",
    description:
      "Our flagship community iftar welcomes all students. Enjoy a three-course halal meal, short reflections, and maghrib prayer in congregation.",
    isPast: false,
  },
  {
    slug: "islamic-finance-seminar",
    title: "Islamic Finance Seminar",
    date: "2025-07-05",
    time: "2:00 PM – 4:00 PM",
    location: "Business School Auditorium",
    category: "Professional",
    thumbnail: "/images/events/finance.jpg",
    blurb: "Learn ethical investing principles aligned with Islamic values.",
    description:
      "Industry professionals discuss halal investing, student budgeting, and career paths in Islamic finance. Q&A session included.",
    isPast: false,
  },
  {
    slug: "eid-celebration-2024",
    title: "Eid ul-Fitr Celebration 2024",
    date: "2024-04-12",
    time: "11:00 AM – 3:00 PM",
    location: "Sports Hall",
    category: "Celebration",
    thumbnail: "/images/events/eid.jpg",
    blurb: "A joyful campus-wide Eid celebration with food, games, and prayer.",
    description:
      "Over 300 students joined our Eid celebration featuring traditional dishes, henna stations, and a community prayer.",
    isPast: true,
    gallery: ["/images/events/eid-1.jpg", "/images/events/eid-2.jpg"],
  },
  {
    slug: "quiz-competition-2024",
    title: "Islamic Knowledge Quiz 2024",
    date: "2024-11-18",
    time: "5:00 PM – 7:00 PM",
    location: "Library Conference Room",
    category: "Competition",
    thumbnail: "/images/events/quiz.jpg",
    blurb: "Teams competed in fiqh, seerah, and general Islamic knowledge.",
    description:
      "Our annual quiz night brought together 12 teams in a spirited competition celebrating Islamic scholarship.",
    isPast: true,
    winners: ["Team Nur — 1st Place", "Team Hikmah — 2nd Place", "Team Barakah — 3rd Place"],
  },
];

export const upcomingEvents = events.filter((e) => !e.isPast);
export const pastEvents = events.filter((e) => e.isPast);
