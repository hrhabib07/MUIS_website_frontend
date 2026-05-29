import { ApplicationForm } from "@/components/forms/ApplicationForm";
import { SectionHeading } from "@/components/ui/SectionHeading";

export const metadata = { title: "Volunteer Application" };

export default function VolunteerApplicationPage() {
  return (
    <div className="pt-24 pb-20">
      <div className="mx-auto max-w-2xl px-4 lg:px-8">
        <SectionHeading
          title="Volunteer With Us"
          subtitle="Share your time and talents to serve the MUIS community."
          align="left"
        />
        <ApplicationForm type="volunteer" title="Volunteer Application" />
      </div>
    </div>
  );
}
