"use client";

import { useState } from "react";
import { Mail, MapPin, Phone } from "lucide-react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Button } from "@/components/ui/Button";

export default function ContactPage() {
  const [submitted, setSubmitted] = useState(false);
  const [ticketId, setTicketId] = useState("");
  const [errors, setErrors] = useState<Record<string, string>>({});

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    const newErrors: Record<string, string> = {};

    if (!data.get("name")) newErrors.name = "Name is required";
    if (!data.get("email")) newErrors.email = "Email is required";
    if (!data.get("subject")) newErrors.subject = "Subject is required";
    if (!data.get("message")) newErrors.message = "Message is required";

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    setErrors({});
    setTicketId(`MUIS-${Date.now().toString(36).toUpperCase()}`);
    setSubmitted(true);
  }

  return (
    <div className="pt-24 pb-20">
      <div className="mx-auto max-w-7xl px-4 lg:px-8">
        <SectionHeading title="Contact Us" subtitle="We'd love to hear from you." align="left" />

        <div className="grid gap-12 lg:grid-cols-2">
          <div>
            {submitted ? (
              <div className="rounded-xl bg-muis-success/10 p-8">
                <h2 className="h3 text-muis-success">Message Sent!</h2>
                <p className="body-text mt-2 text-muis-navy/80">
                  Thank you for reaching out. An auto-response has been sent to your email.
                </p>
                <p className="mt-4 font-mono text-sm text-muis-navy">
                  Ticket: <strong>{ticketId}</strong>
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4" noValidate>
                <FormField label="Name" name="name" error={errors.name} required />
                <FormField label="Email" name="email" type="email" error={errors.email} required />
                <FormField label="Subject" name="subject" error={errors.subject} required />
                <FormField label="Message" name="message" textarea error={errors.message} required />
                <Button type="submit" variant="primary">
                  Send Message
                </Button>
              </form>
            )}

            <div className="mt-10 space-y-4">
              <p className="flex items-center gap-3 text-muis-navy/80">
                <Mail className="h-5 w-5 text-muis-gold" />
                contact@muis.edu
              </p>
              <p className="flex items-center gap-3 text-muis-navy/80">
                <Phone className="h-5 w-5 text-muis-gold" />
                +44 (0) 20 1234 5678
              </p>
              <p className="flex items-center gap-3 text-muis-navy/80">
                <MapPin className="h-5 w-5 text-muis-gold" />
                Student Union Building, Metropolitan University
              </p>
            </div>
          </div>

          <div className="overflow-hidden rounded-2xl border border-muis-navy/10">
            <iframe
              title="MUIS Office Location"
              src="https://maps.google.com/maps?q=Metropolitan+University&output=embed"
              className="h-[400px] w-full"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>
      </div>
    </div>
  );
}

function FormField({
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
  const className = `w-full rounded-lg border px-4 py-3 focus:outline-none focus:ring-2 focus:ring-muis-gold ${
    error ? "border-muis-error" : "border-muis-navy/20"
  }`;

  return (
    <div>
      <label htmlFor={name} className="mb-1 block text-sm font-medium text-muis-navy">
        {label}
        {required && " *"}
      </label>
      {textarea ? (
        <textarea id={name} name={name} rows={5} className={className} required={required} />
      ) : (
        <input id={name} name={name} type={type} className={className} required={required} />
      )}
      {error && <p className="caption mt-1 text-muis-error">{error}</p>}
    </div>
  );
}
