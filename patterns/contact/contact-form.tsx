"use client";

import * as React from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { cn } from "@/lib/utils";
import { trackEvent } from "@/lib/firebase/track";
import {
  CONTACT_SERVICES,
  buildEnquiryMailto,
  topicContext,
} from "@/lib/content/contact";
import { CONTACT_EMAIL } from "@/lib/site";

export interface ContactFormProps {
  /** A `?topic=` value; preselects the service and sharpens the subject line. */
  topic?: string;
  /** Called after a successful submit, so a dialog can close itself. */
  onSent?: () => void;
  className?: string;
}

const labelClass = "block font-sans text-label-sm font-medium text-text-primary";

/**
 * The enquiry form, shared by the /contact page and the modal.
 *
 * Submitting opens a pre-composed message in the sender's own mail client
 * rather than posting to an API. That is a deliberate choice while the site
 * has no backend: nothing can be lost to a misconfigured route, and the
 * sender keeps a copy. Swapping in a POST later only changes `handleSubmit`.
 */
export function ContactForm({ topic, onSent, className }: ContactFormProps) {
  const context = topicContext(topic);
  const [service, setService] = React.useState<string>(context?.service ?? "");

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const data = new FormData(event.currentTarget);

    const href = buildEnquiryMailto({
      to: CONTACT_EMAIL,
      name: String(data.get("name") ?? ""),
      email: String(data.get("email") ?? ""),
      service: String(data.get("service") ?? ""),
      message: String(data.get("message") ?? ""),
      subject: context?.subject,
    });

    trackEvent("contact_enquiry", {
      service: String(data.get("service") ?? ""),
      topic: topic ?? "none",
    });

    // Assigning rather than window.open: a popup blocker will not intercept a
    // same-tab navigation, and a mailto: never actually replaces the page.
    window.location.href = href;
    onSent?.();
  };

  return (
    <form onSubmit={handleSubmit} className={cn("space-y-6", className)}>
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div className="space-y-2">
          <label htmlFor="contact-email" className={labelClass}>
            Email Address<span aria-hidden="true">*</span>
          </label>
          <Input
            id="contact-email"
            name="email"
            type="email"
            required
            autoComplete="email"
            placeholder="Enter your email address"
          />
        </div>

        <div className="space-y-2">
          <label htmlFor="contact-name" className={labelClass}>
            Name<span aria-hidden="true">*</span>
          </label>
          <Input
            id="contact-name"
            name="name"
            required
            autoComplete="name"
            placeholder="Enter your name"
          />
        </div>
      </div>

      <div className="space-y-2">
        <label htmlFor="contact-service" className={labelClass}>
          What can we help with?<span aria-hidden="true">*</span>
        </label>
        <Select
          id="contact-service"
          name="service"
          required
          value={service}
          onChange={(event) => setService(event.target.value)}
        >
          <option value="" disabled>
            Select a service
          </option>
          {CONTACT_SERVICES.map((option) => (
            <option key={option} value={option}>
              {option}
            </option>
          ))}
        </Select>
      </div>

      <div className="space-y-2">
        <label htmlFor="contact-message" className={labelClass}>
          Tell us about your project
        </label>
        <Textarea
          id="contact-message"
          name="message"
          rows={5}
          placeholder="What are you working on? What would you like help with?"
        />
      </div>

      <div className="space-y-3">
        <Button type="submit" variant="primary" size="lg" className="w-full">
          Send inquiry
        </Button>
        <p className="text-center font-mono text-caption text-text-muted">
          Opens in your email app, addressed to {CONTACT_EMAIL}
        </p>
      </div>
    </form>
  );
}
