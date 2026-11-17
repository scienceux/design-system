"use client";

import * as React from "react";
import { usePathname } from "next/navigation";

/**
 * Scroll reveals (see the [data-reveal] rules in motion.css).
 *
 * Renders nothing. After hydration, and again on every client navigation, it
 * hides targets that are still below the fold and shows each one as it scrolls
 * into view. Targets already on screen are never touched, so nothing above the
 * fold flashes; with reduced motion the whole system stays out of the way.
 */

const STAGGER_STEP_MS = 70;
const STAGGER_CAP_MS = 420;
/** How long after the last delay a reveal is considered finished. */
const SETTLE_MS = 800;

function delayOf(el: Element) {
  const value = Number(el.getAttribute("data-delay"));
  return Number.isFinite(value) && value > 0 ? value : 0;
}

export function RevealObserver() {
  const pathname = usePathname();

  React.useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    // Pending delay clean-ups, so unmounting can run them instead of dropping them.
    const pending = new Map<ReturnType<typeof setTimeout>, () => void>();

    const show = (target: HTMLElement) => {
      if (target.getAttribute("data-reveal-state") !== "hidden") return;

      const delayed: { el: HTMLElement; animation: boolean }[] = [];
      let longest = 0;
      const apply = (el: HTMLElement, ms: number, animation: boolean) => {
        el.style.transitionDelay = `${ms}ms`;
        if (animation) el.style.animationDelay = `${ms}ms`;
        delayed.push({ el, animation });
        longest = Math.max(longest, ms);
      };

      if (target.hasAttribute("data-reveal-stagger")) {
        Array.from(target.children).forEach((child, index) => {
          apply(
            child as HTMLElement,
            Math.min(index * STAGGER_STEP_MS, STAGGER_CAP_MS),
            false
          );
        });
      }
      const withDelay = target.matches("[data-delay]") ? [target] : [];
      withDelay.push(...target.querySelectorAll<HTMLElement>("[data-delay]"));
      for (const el of withDelay) apply(el, delayOf(el), true);

      target.setAttribute("data-reveal-state", "shown");

      // Delays are for the entrance only; left in place they would also delay
      // every later hover transition on these elements.
      const clear = () => {
        for (const { el, animation } of delayed) {
          el.style.transitionDelay = "";
          if (animation) el.style.animationDelay = "";
        }
      };
      const timer = setTimeout(() => {
        pending.delete(timer);
        clear();
      }, longest + SETTLE_MS);
      pending.set(timer, clear);
    };

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          show(entry.target as HTMLElement);
          observer.unobserve(entry.target);
        }
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.12 }
    );

    const targets = document.querySelectorAll<HTMLElement>(
      "[data-reveal], [data-reveal-stagger]"
    );
    for (const target of targets) {
      if (target.getBoundingClientRect().top < window.innerHeight) {
        // Seen already. Only a target left hidden by an earlier scan needs help.
        show(target);
        continue;
      }
      target.setAttribute("data-reveal-state", "hidden");
      observer.observe(target);
    }

    // An observer only reports crossings it samples. A fast fling, an anchor
    // jump or scroll restoration can carry a target from below the fold to
    // above it between samples, so it would stay hidden behind the reader.
    // Anything whose top has reached the viewport is therefore shown here too.
    let frame = 0;
    const onScroll = () => {
      if (frame) return;
      frame = requestAnimationFrame(() => {
        frame = 0;
        const fold = window.innerHeight * 0.92;
        for (const hidden of document.querySelectorAll<HTMLElement>('[data-reveal-state="hidden"]')) {
          if (hidden.getBoundingClientRect().top < fold) {
            show(hidden);
            observer.unobserve(hidden);
          }
        }
      });
    };
    window.addEventListener("scroll", onScroll, { passive: true });

    // A printout has no scrolling, so nothing may still be waiting to reveal.
    const onBeforePrint = () => {
      for (const hidden of document.querySelectorAll<HTMLElement>('[data-reveal-state="hidden"]')) {
        show(hidden);
        observer.unobserve(hidden);
      }
    };
    window.addEventListener("beforeprint", onBeforePrint);

    // Keyboard users must never land on invisible content.
    const onFocusIn = (event: FocusEvent) => {
      if (!(event.target instanceof Element)) return;
      let hidden = event.target.closest<HTMLElement>('[data-reveal-state="hidden"]');
      while (hidden) {
        show(hidden);
        observer.unobserve(hidden);
        hidden = hidden.parentElement?.closest<HTMLElement>('[data-reveal-state="hidden"]') ?? null;
      }
    };
    document.addEventListener("focusin", onFocusIn);

    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("beforeprint", onBeforePrint);
      cancelAnimationFrame(frame);
      document.removeEventListener("focusin", onFocusIn);
      pending.forEach((clear, timer) => {
        clearTimeout(timer);
        clear();
      });
    };
  }, [pathname]);

  return null;
}
