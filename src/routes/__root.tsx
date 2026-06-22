import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import {
  Outlet,
  Link,
  createRootRouteWithContext,
  useRouter,
  HeadContent,
  Scripts,
} from "@tanstack/react-router";
import { useEffect, type ReactNode } from "react";

import "@fontsource/instrument-serif/400.css";
import "@fontsource/instrument-serif/400-italic.css";
import "@fontsource/inter/400.css";
import "@fontsource/inter/500.css";
import "@fontsource/inter/600.css";

import appCss from "../styles.css?url";
import { reportLovableError } from "../lib/lovable-error-reporting";
import { SmoothScroll } from "../components/SmoothScroll";
import { Cursor } from "../components/Cursor";
import { Nav } from "../components/Nav";
import { Footer } from "../components/Footer";
import { Loader } from "../components/Loader";

function NotFoundComponent() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-ink px-4 text-cream">
      <p className="font-display text-[14vw] leading-none">404</p>
      <p className="mt-2 text-xs uppercase tracking-[0.3em] text-muted-foreground">
        Lost in the margins
      </p>
      <Link
        to="/"
        className="mt-10 inline-flex items-center gap-3 rounded-full bg-acid px-6 py-3 text-xs uppercase tracking-[0.2em] text-ink"
      >
        ← Back to index
      </Link>
    </div>
  );
}

function ErrorComponent({ error, reset }: { error: Error; reset: () => void }) {
  console.error(error);
  const router = useRouter();
  useEffect(() => {
    reportLovableError(error, { boundary: "tanstack_root_error_component" });
  }, [error]);

  return (
    <div className="flex min-h-screen items-center justify-center bg-ink px-4 text-cream">
      <div className="max-w-md text-center">
        <h1 className="font-display text-3xl">This page didn&rsquo;t load</h1>
        <p className="mt-3 text-sm text-muted-foreground">
          Something went sideways. Try again or head home.
        </p>
        <div className="mt-6 flex justify-center gap-2">
          <button
            onClick={() => { router.invalidate(); reset(); }}
            className="rounded-full bg-acid px-5 py-2 text-xs uppercase tracking-[0.2em] text-ink"
          >
            Try again
          </button>
          <a
            href="/"
            className="rounded-full border border-cream/30 px-5 py-2 text-xs uppercase tracking-[0.2em] text-cream"
          >
            Go home
          </a>
        </div>
      </div>
    </div>
  );
}

export const Route = createRootRouteWithContext<{ queryClient: QueryClient }>()({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { title: "Shahan K — Graphic Designer & Image-Maker" },
      { name: "description", content: "Independent graphic designer crafting brand systems, editorial design and motion identities. Selected work 2018–now." },
      { name: "author", content: "Shahan K" },
      { property: "og:title", content: "Shahan K — Graphic Designer & Image-Maker" },
      { property: "og:description", content: "Independent graphic designer crafting brand systems, editorial design and motion identities. Selected work 2018–now." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "theme-color", content: "#0a0a0a" },
      { name: "twitter:title", content: "Shahan K — Graphic Designer & Image-Maker" },
      { name: "twitter:description", content: "Independent graphic designer crafting brand systems, editorial design and motion identities. Selected work 2018–now." },
      { property: "og:image", content: "https://pub-bb2e103a32db4e198524a2e9ed8f35b4.r2.dev/05e4eee6-d854-4335-8e5d-ed7a7829fd59/id-preview-9d5651cb--ea5288d6-36e4-4acf-8c1e-12b0692c8b87.lovable.app-1782091749204.png" },
      { name: "twitter:image", content: "https://pub-bb2e103a32db4e198524a2e9ed8f35b4.r2.dev/05e4eee6-d854-4335-8e5d-ed7a7829fd59/id-preview-9d5651cb--ea5288d6-36e4-4acf-8c1e-12b0692c8b87.lovable.app-1782091749204.png" },
    ],
    links: [{ rel: "stylesheet", href: appCss }],
  }),
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
  errorComponent: ErrorComponent,
});

function RootShell({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <head>
        <HeadContent />
      </head>
      <body>
        {children}
        <Scripts />
      </body>
    </html>
  );
}

function RootComponent() {
  const { queryClient } = Route.useRouteContext();

  return (
    <QueryClientProvider client={queryClient}>
      <SmoothScroll>
        <Loader />
        <Cursor />
        <Nav />
        <main>
          <Outlet />
        </main>
        <Footer />
      </SmoothScroll>
    </QueryClientProvider>
  );
}
