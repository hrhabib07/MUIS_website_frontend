import { SectionHeading } from "@/components/ui/SectionHeading";

export const metadata = { title: "Privacy Policy" };

export default function PrivacyPage() {
  return (
    <div className="pt-24 pb-20">
      <div className="mx-auto max-w-3xl px-4 lg:px-8">
        <SectionHeading title="Privacy Policy" align="left" />
        <div className="body-text space-y-4 text-muis-navy/80">
          <p>Metropolitan University Islamic Society (&ldquo;MUIS&rdquo;) is committed to protecting your personal data in accordance with applicable data protection laws.</p>
          <h2 className="h3 text-muis-navy">Data We Collect</h2>
          <p>We collect information you provide through membership applications, contact forms, and event RSVPs, including name, email, student ID, and phone number.</p>
          <h2 className="h3 text-muis-navy">How We Use Your Data</h2>
          <p>Your data is used to manage membership, communicate about events, and improve our services. We do not sell your personal information to third parties.</p>
          <h2 className="h3 text-muis-navy">Contact</h2>
          <p>For privacy inquiries, email contact@muis.edu.</p>
        </div>
      </div>
    </div>
  );
}
