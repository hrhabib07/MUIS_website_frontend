export interface Leader {
  id: string;
  name: string;
  role: string;
  quote: string;
  bio: string;
  photo: string;
  group: "executive" | "advisory";
}

export const leaders: Leader[] = [
  {
    id: "president",
    name: "Ahmed Khan",
    role: "President",
    quote: "Leading with humility, serving with ihsan.",
    bio: "Ahmed is a final-year Economics student passionate about community building and Islamic leadership. He has served MUIS for three years, previously as Events Coordinator.",
    photo: "/images/leadership/ahmed.jpg",
    group: "executive",
  },
  {
    id: "vp",
    name: "Mariam Siddiqui",
    role: "Vice President",
    quote: "Every sister deserves a welcoming space on campus.",
    bio: "Mariam coordinates sisters' programs and welfare initiatives. She studies Psychology and leads the MUIS mentorship program for first-year students.",
    photo: "/images/leadership/mariam.jpg",
    group: "executive",
  },
  {
    id: "secretary",
    name: "Ibrahim Yusuf",
    role: "General Secretary",
    quote: "Organisation is the foundation of impactful service.",
    bio: "Ibrahim manages society communications, meeting minutes, and member records. He brings experience from student union governance.",
    photo: "/images/leadership/ibrahim.jpg",
    group: "executive",
  },
  {
    id: "treasurer",
    name: "Zainab Farooq",
    role: "Treasurer",
    quote: "Transparency builds trust in our ummah.",
    bio: "Zainab oversees MUIS finances with full accountability. She is studying Accounting and ensures every donation serves the community.",
    photo: "/images/leadership/zainab.jpg",
    group: "executive",
  },
  {
    id: "advisor-1",
    name: "Dr. Fatima Hassan",
    role: "Faculty Advisor",
    quote: "Faith and academia enrich one another.",
    bio: "Dr. Hassan is a Senior Lecturer in Islamic Studies with 15 years of mentoring experience. She guides MUIS on academic and spiritual matters.",
    photo: "/images/leadership/dr-fatima.jpg",
    group: "advisory",
  },
  {
    id: "advisor-2",
    name: "Sheikh Omar Ali",
    role: "Community Scholar",
    quote: "Knowledge shared is knowledge multiplied.",
    bio: "Sheikh Omar serves as imam at the local masjid and provides weekly guidance for MUIS Halaqah sessions and Ramadan programs.",
    photo: "/images/leadership/sheikh-omar.jpg",
    group: "advisory",
  },
];

export const executiveCommittee = leaders.filter((l) => l.group === "executive");
export const advisoryPanel = leaders.filter((l) => l.group === "advisory");
