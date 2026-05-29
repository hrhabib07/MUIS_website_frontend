"use client";

import { useState } from "react";
import { Button } from "@/components/ui/Button";

interface ApplicationFormProps {
  type: "member" | "volunteer" | "sponsor";
  title: string;
}

export function ApplicationForm({ type, title }: ApplicationFormProps) {
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    const newErrors: Record<string, string> = {};

    if (!data.get("fullName")) newErrors.fullName = "Full name is required";
    if (!data.get("email")) newErrors.email = "Email is required";
    if (!data.get("phone")) newErrors.phone = "Phone is required";

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    setErrors({});
    setLoading(true);
    await new Promise((r) => setTimeout(r, 1000));
    setLoading(false);
    setSubmitted(true);
  }

  if (submitted) {
    return (
      <div className="rounded-xl bg-muis-success/10 p-8 text-center">
        <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-muis-success text-white text-2xl">
          ✓
        </div>
        <h3 className="h3 text-muis-success">Application Submitted!</h3>
        <p className="body-text mt-2 text-muis-navy/70">
          Thank you for applying. We&apos;ll be in touch within 5 business days.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6" noValidate aria-label={title}>
      <div className="grid gap-4 sm:grid-cols-2">
        <Field label="Full Name" name="fullName" error={errors.fullName} required />
        <Field label="Email" name="email" type="email" error={errors.email} required />
        <Field label="Phone" name="phone" type="tel" error={errors.phone} required />
        <Field label="Course / Department" name="course" />
      </div>

      {type === "member" && (
        <>
          <Field label="Student ID" name="studentId" />
          <Field label="Year of Study" name="yearOfStudy" />
          <Field label="Why do you want to join MUIS?" name="whyJoin" textarea />
        </>
      )}

      {type === "volunteer" && (
        <>
          <Field label="Availability (days/times)" name="availability" />
          <Field label="Skills & Interests" name="skills" />
          <Field label="Why do you want to volunteer?" name="whyVolunteer" textarea />
        </>
      )}

      {type === "sponsor" && (
        <>
          <Field label="Organization Name" name="organization" />
          <div>
            <label htmlFor="tier" className="mb-1 block text-sm font-medium text-muis-navy">
              Sponsorship Tier
            </label>
            <select
              id="tier"
              name="tier"
              className="w-full rounded-lg border border-muis-navy/20 px-4 py-3 focus:outline-none focus:ring-2 focus:ring-muis-gold"
            >
              <option value="community">Community Partner</option>
              <option value="gold">Gold</option>
              <option value="platinum">Platinum</option>
            </select>
          </div>
          <Field label="Message" name="message" textarea />
        </>
      )}

      <Button type="submit" variant="primary" disabled={loading}>
        {loading ? "Submitting..." : "Submit Application"}
      </Button>
    </form>
  );
}

function Field({
  label,
  name,
  type = "text",
  error,
  required,
  textarea,
}: {
  label: string;
  name: string;
  type?: string;
  error?: string;
  required?: boolean;
  textarea?: boolean;
}) {
  const className = `w-full rounded-lg border px-4 py-3 transition-colors focus:outline-none focus:ring-2 focus:ring-muis-gold ${
    error ? "border-muis-error" : "border-muis-navy/20"
  }`;

  return (
    <div className={textarea ? "sm:col-span-2" : ""}>
      <label htmlFor={name} className="mb-1 block text-sm font-medium text-muis-navy">
        {label}
        {required && <span className="text-muis-error"> *</span>}
      </label>
      {textarea ? (
        <textarea id={name} name={name} rows={4} className={className} required={required} />
      ) : (
        <input id={name} name={name} type={type} className={className} required={required} />
      )}
      {error && <p className="caption mt-1 text-muis-error">{error}</p>}
    </div>
  );
}
