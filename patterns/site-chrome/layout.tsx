import type { Metadata } from "next";
import "@/styles/app.css";
import { ThemeProvider } from "@/components/theme-provider";
import { FirebaseAnalytics } from "@/components/firebase-analytics";
import { PageViewTracker } from "@/components/page-view-tracker";
import { RevealObserver } from "@/components/motion/reveal-observer";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { SITE_DESCRIPTION, SITE_NAME } from "@/lib/site";

export const metadata: Metadata = {
  title: {
    default: `${SITE_NAME} — Design and technology for #betterscience`,
    template: `%s | ${SITE_NAME}`,
  },
  description: SITE_DESCRIPTION,
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    // suppressHydrationWarning is required on <html>: next-themes writes
    // data-theme before hydration, so the server and client markup differ by
    // that attribute on the first paint by design.
    //
    // data-scroll-behavior: the stylesheet scrolls smoothly, and since Next 16
    // the router only switches that off around a navigation when told to here.
    // Without it the jump to the top of a new page animated instead, the
    // router judged the page not yet scrolled up, and settled it 65px down,
    // tucked under the sticky header.
    <html lang="en" suppressHydrationWarning data-scroll-behavior="smooth">
      <body className="flex min-h-screen flex-col bg-surface-page text-text-primary antialiased">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[100] focus:rounded-md focus:border focus:border-border-default focus:bg-surface-elevated focus:px-4 focus:py-2 focus:font-mono focus:text-body-sm focus:text-text-primary focus:shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2 focus-visible:ring-offset-surface-page"
        >
          Skip to content
        </a>
        <FirebaseAnalytics />
        <PageViewTracker />
        <ThemeProvider>
          <SiteHeader />
          <main
            id="main-content"
            tabIndex={-1}
            className="flex-1 focus:outline-none"
          >
            {children}
          </main>
          <RevealObserver />
          <SiteFooter />
        </ThemeProvider>
      </body>
    </html>
  );
}
