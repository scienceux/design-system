"use client";

import * as React from "react";
import { X } from "lucide-react";
import { Button, type ButtonProps } from "@/components/ui/button";
import { ContactForm } from "@/components/contact-form";
import { trackEvent } from "@/lib/firebase/track";
import { cn } from "@/lib/utils";

export interface ContactDialogProps {
  /** Trigger label, e.g. "Talk to us". */
  label: string;
  topic?: string;
  variant?: ButtonProps["variant"];
  size?: ButtonProps["size"];
  className?: string;
  /** GA4 param describing where on the site this trigger sits. */
  placement?: string;
}

/**
 * "Talk to us" — the enquiry form in a modal.
 *
 * Built on the native `<dialog>` element rather than a portal-and-listeners
 * implementation: `showModal()` gives focus trapping, Escape-to-close, the
 * top layer, and `inert` on the rest of the page for free, all of which are
 * easy to get subtly wrong by hand.
 *
 * `/contact` still renders the same form as a page, so the enquiry route
 * survives JavaScript being unavailable and stays linkable.
 */
export function ContactDialog({
  label,
  topic,
  variant = "primary",
  size = "md",
  className,
  placement = "unknown",
}: ContactDialogProps) {
  const dialogRef = React.useRef<HTMLDialogElement>(null);

  const open = () => {
    trackEvent("contact_open", { placement, topic: topic ?? "none" });
    dialogRef.current?.showModal();
  };

  const close = () => dialogRef.current?.close();

  // A click on the backdrop lands on the dialog element itself, since the
  // content sits in a child. Comparing the target is how you tell the two
  // apart without adding an overlay element.
  const handleBackdropClick = (event: React.MouseEvent<HTMLDialogElement>) => {
    if (event.target === dialogRef.current) close();
  };

  return (
    <>
      <Button
        type="button"
        variant={variant}
        size={size}
        className={className}
        onClick={open}
      >
        {label}
      </Button>

      <dialog
        ref={dialogRef}
        onClick={handleBackdropClick}
        aria-labelledby="contact-dialog-title"
        className={cn(
          // The default UA dialog is centred with margin:auto; these restore a
          // predictable box and let the backdrop show through the rounded
          // corners.
          "m-auto w-[calc(100vw-2rem)] max-w-2xl rounded-2xl border border-border-subtle bg-surface-elevated p-0 text-text-primary shadow-xl",
          // text-left is not cosmetic: the dialog renders inside whatever
          // section holds its trigger, and the Services hero is `text-center`,
          // which was centring every field label inside the modal.
          "text-left",
          "backdrop:bg-neutral-950/50 backdrop:backdrop-blur-sm"
        )}
      >
        <div className="max-h-[85vh] overflow-y-auto p-6 sm:p-8">
          <div className="mb-6 flex items-start justify-between gap-4">
            <div className="space-y-2">
              <h2
                id="contact-dialog-title"
                className="font-serif text-h3 font-medium text-text-primary"
              >
                Talk to us
              </h2>
              <p className="font-sans text-body-md text-text-body">
                Have a project, idea, or question? Tell us a little about it and
                we&apos;ll get back to you.
              </p>
            </div>

            <button
              type="button"
              onClick={close}
              aria-label="Close"
              className="-mr-2 -mt-2 inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-lg text-text-primary transition-colors hover:bg-surface-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2 focus-visible:ring-offset-surface-elevated cursor-pointer"
            >
              <X className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>

          <ContactForm topic={topic} onSent={close} />
        </div>
      </dialog>
    </>
  );
}
