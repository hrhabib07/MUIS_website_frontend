import { HeroSection } from "@/components/home/HeroSection";
import { ActivitiesSection } from "@/components/home/ActivitiesSection";
import { MissionVisionSection } from "@/components/home/MissionVisionSection";
import { EventsSection } from "@/components/home/EventsSection";
import { BlogSection } from "@/components/home/BlogSection";
import { LeadershipSection } from "@/components/home/LeadershipSection";
import { SponsorsSection } from "@/components/home/SponsorsSection";
import { JoinCtaSection } from "@/components/home/JoinCtaSection";

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <ActivitiesSection />
      <MissionVisionSection />
      <EventsSection />
      <BlogSection />
      <LeadershipSection />
      <SponsorsSection />
      <JoinCtaSection />
    </>
  );
}
