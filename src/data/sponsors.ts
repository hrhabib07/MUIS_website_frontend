export interface Sponsor {
  id: string;
  name: string;
  logo: string;
  website?: string;
  description: string;
  tier: "platinum" | "gold" | "community";
}

export const sponsors: Sponsor[] = [
  {
    id: "mu-dept",
    name: "Metropolitan University Student Affairs",
    logo: "/images/sponsors/mu-student-affairs.svg",
    website: "https://example.edu/student-affairs",
    description: "Supporting student societies and campus life initiatives.",
    tier: "platinum",
  },
  {
    id: "al-furqan",
    name: "Al-Furqan Bookstore",
    logo: "/images/sponsors/al-furqan.svg",
    website: "https://example.com/alfurqan",
    description: "Local halal bookstore providing Islamic literature and resources.",
    tier: "gold",
  },
  {
    id: "green-mosque",
    name: "Green Mosque Community Centre",
    logo: "/images/sponsors/green-mosque.svg",
    website: "https://example.com/greenmosque",
    description: "Partner masjid offering space and spiritual guidance.",
    tier: "gold",
  },
  {
    id: "halal-kitchen",
    name: "Halal Kitchen Co.",
    logo: "/images/sponsors/halal-kitchen.svg",
    website: "https://example.com/halalkitchen",
    description: "Catering partner for MUIS events and iftar programs.",
    tier: "community",
  },
  {
    id: "islamic-relief",
    name: "Islamic Relief Local",
    logo: "/images/sponsors/islamic-relief.svg",
    website: "https://example.com/islamicrelief",
    description: "Collaborating on charity drives and humanitarian outreach.",
    tier: "community",
  },
  {
    id: "campus-cafe",
    name: "Campus Café Halal",
    logo: "/images/sponsors/campus-cafe.svg",
    website: "https://example.com/campus-cafe",
    description: "Providing discounted meals for MUIS members.",
    tier: "community",
  },
];
