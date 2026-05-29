import { ApplicationForm } from "@/components/forms/ApplicationForm";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { siteConfig } from "@/data/site";

export const metadata = { title: "Become a Member" };

export default function MemberApplicationPage() {
  return (
    <div className="pt-24 pb-20">
      <div className="mx-auto max-w-2xl px-4 lg:px-8">
        <SectionHeading
          title="Become a General Member"
          subtitle={siteConfig.welcomeNote}
          align="left"
        />
        <ApplicationForm type="member" title="Member Application" />
      </div>
    </div>
  );
}
