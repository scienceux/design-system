import { DATA_VIZ_TIERS } from "@/lib/content/data-viz";

/** Options in the enquiry form's "What can we help with?" select. */
export const CONTACT_SERVICES = [
  "Data visualization",
  "Scientific communication",
  "Research & publications",
  "Technology & tools",
  "Training & workshops",
  "Something else",
] as const;

export type ContactService = (typeof CONTACT_SERVICES)[number];

/**
 * Maps a `?topic=` value onto a preselected service and a subject line.
 *
 * Tier CTAs across the site deep-link here, so arriving from the Premium card
 * should preselect Data visualization and say which tier prompted it — the
 * enquiry then carries that context without the sender having to retype it.
 */
export interface TopicContext {
  service: ContactService;
  subject: string;
  /** Human-readable label shown back to the sender on arrival. */
  label: string;
}

const TIER_TOPICS: Record<string, TopicContext> = Object.fromEntries(
  DATA_VIZ_TIERS.map((tier) => [
    tier.slug,
    {
      service: "Data visualization" as const,
      subject: `Data visualisation — ${tier.name} tier`,
      label: `${tier.name} tier (${tier.summary})`,
    },
  ])
);

export const TOPICS: Record<string, TopicContext> = {
  ...TIER_TOPICS,
  "data-visualization": {
    service: "Data visualization",
    subject: "Data visualisation enquiry",
    label: "Data visualization",
  },
};

export const DEFAULT_SUBJECT = "Working with ScienceUX";

export function topicContext(topic?: string): TopicContext | null {
  if (!topic) return null;
  return TOPICS[topic] ?? null;
}

/**
 * Builds the mailto the enquiry form opens.
 *
 * There is no backend here by design (see README), so the form composes a
 * message in the sender's own mail client rather than posting somewhere. That
 * means nothing can be silently swallowed by a misconfigured API route, and
 * the sender keeps a copy in their sent items.
 *
 * The typed email address is repeated in the body on purpose: a sender whose
 * mail client is configured with a different address would otherwise be
 * unreachable at the one they actually gave us.
 */
export function buildEnquiryMailto({
  to,
  name,
  email,
  service,
  message,
  subject,
}: {
  to: string;
  name: string;
  email: string;
  service: string;
  message: string;
  subject?: string;
}): string {
  const lines = [
    `Name: ${name}`,
    `Email: ${email}`,
    `Service: ${service}`,
    "",
    message.trim() || "(no details given)",
  ];

  const finalSubject = subject?.trim()
    ? subject
    : service
      ? `${service} enquiry`
      : DEFAULT_SUBJECT;

  const query = new URLSearchParams({
    subject: finalSubject,
    body: lines.join("\n"),
  });

  // URLSearchParams encodes spaces as "+", which mail clients render literally
  // in a subject line. Percent-encoding is what mailto expects.
  return `mailto:${to}?${query.toString().replace(/\+/g, "%20")}`;
}
