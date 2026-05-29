"use client";

import Link from "next/link";
import { useState } from "react";
import { Button } from "@/components/ui/Button";
import { SectionHeading } from "@/components/ui/SectionHeading";

export default function RegisterPage() {
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setSubmitted(true);
  }

  if (submitted) {
    return (
      <div className="pt-24 pb-20">
        <div className="mx-auto max-w-md px-4 text-center">
          <div className="rounded-xl bg-muis-success/10 p-8">
            <h2 className="h3 text-muis-success">Registration Submitted</h2>
            <p className="body-text mt-2 text-muis-navy/70">
              Check your email to verify your account.
            </p>
            <Button href="/login" variant="primary" className="mt-6">Go to Login</Button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="pt-24 pb-20">
      <div className="mx-auto max-w-md px-4">
        <SectionHeading title="Register" subtitle="Create your MUIS account." align="left" />
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label htmlFor="name" className="mb-1 block text-sm font-medium">Full Name</label>
            <input id="name" required className="w-full rounded-lg border border-muis-navy/20 px-4 py-3 focus:ring-2 focus:ring-muis-gold focus:outline-none" />
          </div>
          <div>
            <label htmlFor="email" className="mb-1 block text-sm font-medium">Email</label>
            <input id="email" type="email" required className="w-full rounded-lg border border-muis-navy/20 px-4 py-3 focus:ring-2 focus:ring-muis-gold focus:outline-none" />
          </div>
          <div>
            <label htmlFor="password" className="mb-1 block text-sm font-medium">Password</label>
            <input id="password" type="password" required minLength={8} className="w-full rounded-lg border border-muis-navy/20 px-4 py-3 focus:ring-2 focus:ring-muis-gold focus:outline-none" />
          </div>
          <Button type="submit" variant="primary" className="w-full">Create Account</Button>
        </form>
        <p className="mt-6 text-center text-sm text-muis-navy/70">
          Already have an account?{" "}
          <Link href="/login" className="text-muis-gold hover:underline">Login</Link>
        </p>
      </div>
    </div>
  );
}
