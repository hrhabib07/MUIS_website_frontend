import { BookOpen, HeartHandshake, Moon, Users } from "lucide-react";
import type { LucideIcon } from "lucide-react";

export interface Activity {
  id: string;
  title: string;
  shortDescription: string;
  fullDescription: string;
  icon: LucideIcon;
  image: string;
  testimonials: { name: string; quote: string }[];
}

export const activities: Activity[] = [
  {
    id: "weekly-halaqah",
    title: "Weekly Halaqah Nights",
    shortDescription:
      "Gather every week for Quranic reflection, spiritual growth, and brotherhood over tea and dates.",
    fullDescription:
      "Our Halaqah nights are the spiritual heartbeat of MUIS. Each session blends tafseer, hadith study, and open discussion in a welcoming circle. Whether you are deepening your knowledge or just beginning your journey, there is a place for you.",
    icon: BookOpen,
    image: "/images/activities/halaqah.jpg",
    testimonials: [
      {
        name: "Omar Hassan",
        quote: "Halaqah nights helped me find my community on campus within my first semester.",
      },
    ],
  },
  {
    id: "ramadan-iftar",
    title: "Ramadan Iftar Program",
    shortDescription:
      "Community iftars bringing students, faculty, and neighbors together to break fast in unity.",
    fullDescription:
      "During Ramadan, MUIS hosts daily iftar gatherings featuring halal meals, Quranic recitation, and taraweeh coordination. Our program ensures no student breaks their fast alone.",
    icon: Moon,
    image: "/images/activities/iftar.jpg",
    testimonials: [
      {
        name: "Fatima Ali",
        quote: "The iftar program made Ramadan away from home feel like family.",
      },
    ],
  },
  {
    id: "interfaith-dialogue",
    title: "Interfaith Dialogue Series",
    shortDescription:
      "Building bridges through respectful conversation with students of all faith backgrounds.",
    fullDescription:
      "Our interfaith series creates space for honest questions, shared values, and mutual understanding. Panel discussions, campus walks, and collaborative service projects foster genuine friendships across differences.",
    icon: Users,
    image: "/images/activities/interfaith.jpg",
    testimonials: [
      {
        name: "Dr. James Wright",
        quote: "MUIS leads campus interfaith efforts with grace and intellectual rigor.",
      },
    ],
  },
  {
    id: "charity-outreach",
    title: "Charity & Outreach",
    shortDescription:
      "Serving our local community through food drives, fundraising, and volunteer partnerships.",
    fullDescription:
      "From winter clothing drives to international relief campaigns, MUIS members live the principle of khidmah (service). We partner with local mosques, food banks, and NGOs to maximize our impact.",
    icon: HeartHandshake,
    image: "/images/activities/charity.jpg",
    testimonials: [
      {
        name: "Yusuf Malik",
        quote: "Volunteering through MUIS showed me that small acts of service create lasting change.",
      },
    ],
  },
];
