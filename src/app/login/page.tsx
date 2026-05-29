"use client";

import Link from "next/link";
import { useState } from "react";
import { Button } from "@/components/ui/Button";
import { SectionHeading } from "@/components/ui/SectionHeading";

export default function LoginPage() {
  const [error, setError] = useState("");

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError("Authentication backend not yet connected. This is a UI preview.");
  }

  return (
    <div className="pt-24 pb-20">
      <div className="mx-auto max-w-md px-4">
        <SectionHeading title="Login" subtitle="Access your MUIS dashboard." align="left" />
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label htmlFor="email" className="mb-1 block text-sm font-medium">Email</label>
            <input id="email" type="email" required className="w-full rounded-lg border border-muis-navy/20 px-4 py-3 focus:ring-2 focus:ring-muis-gold focus:outline-none" />
          </div>
          <div>
            <label htmlFor="password" className="mb-1 block text-sm font-medium">Password</label>
            <input id="password" type="password" required className="w-full rounded-lg border border-muis-navy/20 px-4 py-3 focus:ring-2 focus:ring-muis-gold focus:outline-none" />
          </div>
          {error && <p className="caption text-muis-error">{error}</p>}
          <Button type="submit" variant="primary" className="w-full">Login</Button>
        </form>
        <p className="mt-6 text-center text-sm text-muis-navy/70">
          Don&apos;t have an account?{" "}
          <Link href="/register" className="text-muis-gold hover:underline">Register</Link>
        </p>
      </div>
    </div>
  );
}
