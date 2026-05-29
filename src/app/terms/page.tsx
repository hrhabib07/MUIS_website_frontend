import { SectionHeading } from "@/components/ui/SectionHeading";

export const metadata = { title: "Terms of Use" };

export default function TermsPage() {
  return (
    <div className="pt-24 pb-20">
      <div className="mx-auto max-w-3xl px-4 lg:px-8">
        <SectionHeading title="Terms of Use" align="left" />
        <div className="body-text space-y-4 text-muis-navy/80">
          <p>By using the MUIS website, you agree to these terms. MUIS reserves the right to update these terms at any time.</p>
          <h2 className="h3 text-muis-navy">Acceptable Use</h2>
          <p>Users must treat all community members with respect. Harassment, hate speech, or misuse of forms will result in account suspension.</p>
          <h2 className="h3 text-muis-navy">Content</h2>
          <p>Blog comments are moderated. MUIS retains the right to remove content that violates Islamic ethics or university policies.</p>
        </div>
      </div>
    </div>
  );
}
