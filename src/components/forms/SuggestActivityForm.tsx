"use client";

import { useState } from "react";
import { Button } from "@/components/ui/Button";

export function SuggestActivityForm() {
  const [submitted, setSubmitted] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    const newErrors: Record<string, string> = {};

    if (!data.get("name")) newErrors.name = "Name is required";
    if (!data.get("email")) newErrors.email = "Email is required";
    if (!data.get("idea")) newErrors.idea = "Please describe your activity idea";

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    setErrors({});
    setSubmitted(true);
  }

  if (submitted) {
    return (
      <div className="rounded-xl bg-muis-success/10 p-6 text-muis-success">
        <p className="font-semibold">Thank you! Your suggestion has been submitted.</p>
        <p className="caption mt-1">Our team will review it and get back to you.</p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4" noValidate>
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="name" className="mb-1 block text-sm font-medium text-muis-navy">
            Your Name
          </label>
          <input
            id="name"
            name="name"
            type="text"
            className={`w-full rounded-lg border px-4 py-3 transition-colors focus:outline-none focus:ring-2 focus:ring-muis-gold ${
              errors.name ? "border-muis-error shake" : "border-muis-navy/20"
            }`}
          />
          {errors.name && <p className="caption mt-1 text-muis-error">{errors.name}</p>}
        </div>
        <div>
          <label htmlFor="email" className="mb-1 block text-sm font-medium text-muis-navy">
            Email
          </label>
          <input
            id="email"
            name="email"
            type="email"
            className={`w-full rounded-lg border px-4 py-3 transition-colors focus:outline-none focus:ring-2 focus:ring-muis-gold ${
              errors.email ? "border-muis-error" : "border-muis-navy/20"
            }`}
          />
          {errors.email && <p className="caption mt-1 text-muis-error">{errors.email}</p>}
        </div>
      </div>
      <div>
        <label htmlFor="idea" className="mb-1 block text-sm font-medium text-muis-navy">
          Activity Idea
        </label>
        <textarea
          id="idea"
          name="idea"
          rows={4}
          className={`w-full rounded-lg border px-4 py-3 transition-colors focus:outline-none focus:ring-2 focus:ring-muis-gold ${
            errors.idea ? "border-muis-error" : "border-muis-navy/20"
          }`}
        />
        {errors.idea && <p className="caption mt-1 text-muis-error">{errors.idea}</p>}
      </div>
      <Button type="submit" variant="primary">
        Submit Suggestion
      </Button>
    </form>
  );
}
