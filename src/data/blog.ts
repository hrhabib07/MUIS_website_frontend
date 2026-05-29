export interface BlogPost {
  slug: string;
  title: string;
  excerpt: string;
  content: string;
  author: string;
  authorRole: string;
  publishDate: string;
  image: string;
  likes: number;
}

export const blogPosts: BlogPost[] = [
  {
    slug: "finding-balance-in-university-life",
    title: "Finding Balance: Faith, Studies, and Community",
    excerpt:
      "How MUIS helped me navigate the challenges of university while staying connected to my deen.",
    content:
      "Starting university felt overwhelming. Between lectures, assignments, and social pressure, I struggled to maintain my salah routine and spiritual focus. Joining MUIS changed everything...\n\nThe weekly Halaqah became my anchor. Surrounding myself with students who shared my values gave me accountability and encouragement. I learned that balance is not about perfection — it is about intention and community.",
    author: "Aisha Rahman",
    authorRole: "MUIS Media Team",
    publishDate: "2025-05-15",
    image: "/images/blog/balance.jpg",
    likes: 42,
  },
  {
    slug: "ramadan-on-campus-reflections",
    title: "Ramadan on Campus: Reflections from Our Community",
    excerpt:
      "Students share what made this Ramadan special — from iftar gatherings to late-night tahajjud circles.",
    content:
      "This Ramadan, MUIS hosted 28 community iftars across campus. For many international students, it was the first time breaking fast away from family...\n\nWe asked members to share their reflections. The common thread? Gratitude for a community that feels like home.",
    author: "Yusuf Malik",
    authorRole: "MUIS Media Team",
    publishDate: "2025-04-28",
    image: "/images/blog/ramadan.jpg",
    likes: 67,
  },
  {
    slug: "why-interfaith-dialogue-matters",
    title: "Why Interfaith Dialogue Matters on Campus",
    excerpt:
      "Building understanding through conversation — lessons from our latest dialogue series.",
    content:
      "In a world often divided by misunderstanding, our interfaith dialogue series creates bridges. Last month's panel on 'Shared Values in Abrahamic Faiths' drew over 80 attendees from diverse backgrounds...",
    author: "Dr. Sarah Ahmed",
    authorRole: "Faculty Advisor",
    publishDate: "2025-03-10",
    image: "/images/blog/interfaith.jpg",
    likes: 31,
  },
];
