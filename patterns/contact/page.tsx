import * as React from "react";
import type { Metadata } from "next";
import { Card } from "@/components/ui/card";
import { Container, SECTION_Y } from "@/components/ui/section";
import { TrackedLink } from "@/components/tracked-link";
import { ContactForm } from "@/components/contact-form";
import { CONTACT_EMAIL, DISCORD_URL } from "@/lib/site";
import { DEFAULT_SUBJECT, topicContext } from "@/lib/content/contact";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Tell us what you are trying to communicate and to whom, and we will say honestly whether we are the right people.",
};

/**
 * The enquiry form also exists as a page, not only as the header modal.
 *
 * Two reasons: it is a linkable destination, so `?topic=premium` from a tier
 * card can be shared or bookmarked; and it is the fallback when the modal
 * cannot open, since a `<dialog>` needs JavaScript.
 */
export default async function ContactPage({
  searchParams,
}: {
  searchParams: Promise<{ topic?: string }>;
}) {
  const { topic } = await searchParams;
  const context = topicContext(topic);
  const mailto = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(
    context?.subject ?? DEFAULT_SUBJECT
  )}`;

  return (
    <section className={SECTION_Y}>
      <Container>
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-[3fr_2fr] lg:gap-16">
          <div>
            <h1 className="font-serif text-h2 font-medium text-text-primary text-balance">
              Talk to us
            </h1>
            <p className="mt-4 font-sans text-body-md text-text-body">
              Have a project, idea, or question? Tell us a little about it and
              we&apos;ll get back to you. If we are not the right people for it,
              we will say so and point you at someone who is.
            </p>

            {context && (
              <p className="mt-6 rounded-xl border border-border-subtle bg-surface-subtle px-4 py-3 font-mono text-caption text-text-secondary">
                Enquiring about: {context.label}
              </p>
            )}

            <Card className="mt-8 p-6 sm:p-8">
              <ContactForm topic={topic} />
            </Card>
          </div>

          <div className="space-y-6">
            <Card className="flex flex-col gap-3 p-6">
              <h2 className="font-serif text-h5 font-semibold text-text-primary">
                Rather just email?
              </h2>
              <p className="font-sans text-body-sm text-text-body">
                Skip the form entirely. Anything with a deadline attached is
                best sent straight to the inbox.
              </p>
              <TrackedLink
                href={mailto}
                event="contact_email"
                params={{ topic: topic ?? "none" }}
                className="inline-flex min-h-6 items-center self-start font-mono text-button-sm font-medium text-text-primary underline underline-offset-4 hover:text-text-link focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2 focus-visible:ring-offset-surface-page rounded"
              >
                {CONTACT_EMAIL}
              </TrackedLink>
            </Card>

            <Card className="flex flex-col gap-3 p-6">
              <h2 className="font-serif text-h5 font-semibold text-text-primary">
                Ask on Discord
              </h2>
              <p className="font-sans text-body-sm text-text-body">
                Best for open questions, feedback on a work in progress, or if
                you would rather see how we work before committing to anything.
              </p>
              <TrackedLink
                href={DISCORD_URL}
                event="join_discord"
                params={{ placement: "contact" }}
                external
                className="inline-flex min-h-6 items-center self-start font-mono text-button-sm font-medium text-text-primary underline underline-offset-4 hover:text-text-link focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2 focus-visible:ring-offset-surface-page rounded"
              >
                Join the server
                <span className="sr-only"> (opens in a new tab)</span>
              </TrackedLink>
            </Card>
          </div>
        </div>
      </Container>
    </section>
  );
}
