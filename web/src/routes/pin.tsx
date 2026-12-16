import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useState, type ReactNode } from "react";
import { ArrowUpRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { PageShell } from "@/components/site-chrome";
import { BrowserLogo } from "@/components/browser-logo";
import { APP_STORE_URL, chromeStore, edgeStore, firefoxStore, operaStore } from "@/lib/browsers";
import {
  FirefoxPinMenuArt,
  MenuArt,
  SafariMenuArt,
  SafariSettingsArt,
  SafariToolbarArt,
  ToolbarArt,
} from "@/components/pin-art";

export const Route = createFileRoute("/pin")({
  head: () => ({
    meta: [
      { title: "Pin RecordSeek to your toolbar — find the extension after installing" },
      {
        name: "description",
        content:
          "Installed RecordSeek but can’t find it? Pin the extension to your toolbar in Chrome, Edge, Firefox, Opera, Brave or Safari, step by step with pictures.",
      },
      { property: "og:title", content: "Pin RecordSeek to your toolbar" },
      {
        property: "og:description",
        content: "Find the RecordSeek extension after installing it and keep it one click away.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: PinPage,
});

type Step = { title: ReactNode; detail?: ReactNode; art?: ReactNode };
// `store` is where this browser gets the extension, for someone who lands here before installing.
type Store = { name: string; href: string; browser: string };
type Guide = {
  id: string;
  title: string;
  logos: string[];
  store: Store;
  note?: ReactNode;
  steps: Step[];
};

const guides: Guide[] = [
  {
    id: "chrome",
    title: "Chrome and Brave",
    logos: ["Chrome", "Brave"],
    store: { name: "the Chrome Web Store", href: chromeStore, browser: "Chrome" },
    note: "Vivaldi, Arc, Whale and other Chrome-based browsers work much the same way.",
    steps: [
      {
        title: "Click the Extensions button",
        detail: "It looks like a puzzle piece, at the right end of the address bar.",
        art: <ToolbarArt kind="chrome" n={1} target="extensions" />,
      },
      {
        title: "Find RecordSeek in the list and click the pin next to it",
        detail: "The pin turns blue once RecordSeek is pinned.",
        art: <MenuArt kind="chrome" n={2} />,
      },
      {
        title: "RecordSeek now stays in your toolbar",
        detail: "Its icon sits next to the puzzle piece, ready on every page.",
        art: <ToolbarArt kind="chrome" n={3} target="pinned" />,
      },
    ],
  },
  {
    id: "edge",
    title: "Microsoft Edge",
    logos: ["Edge"],
    store: { name: "Microsoft Edge Add-ons", href: edgeStore, browser: "Edge" },
    steps: [
      {
        title: "Click the Extensions button",
        detail: "It looks like a puzzle piece, just to the right of the address bar.",
        art: <ToolbarArt kind="edge" n={1} target="extensions" />,
      },
      {
        title: "Click the eye icon next to RecordSeek",
        detail: "Its label is “Show in toolbar”.",
        art: <MenuArt kind="edge" n={2} />,
      },
      {
        title: "RecordSeek now shows in your toolbar",
        detail: "Its icon sits next to the puzzle piece, ready on every page.",
        art: <ToolbarArt kind="edge" n={3} target="pinned" />,
      },
    ],
  },
  {
    id: "firefox",
    title: "Firefox",
    logos: ["Firefox"],
    store: { name: "Firefox Add-ons", href: firefoxStore, browser: "Firefox" },
    steps: [
      {
        title: "Click the Extensions button",
        detail: "It looks like a puzzle piece, at the right end of the toolbar.",
        art: <ToolbarArt kind="firefox" n={1} target="extensions" />,
      },
      {
        title: "Click the gear icon next to RecordSeek",
        detail: "A small menu opens.",
        art: <MenuArt kind="firefox" n={2} />,
      },
      { title: "Choose “Pin to Toolbar”", art: <FirefoxPinMenuArt n={3} /> },
      {
        title: "RecordSeek now stays in your toolbar",
        detail: "Its icon sits next to the puzzle piece, ready on every page.",
        art: <ToolbarArt kind="firefox" n={4} target="pinned" />,
      },
    ],
  },
  {
    id: "opera",
    title: "Opera",
    logos: ["Opera"],
    store: { name: "Opera add-ons", href: operaStore, browser: "Opera" },
    steps: [
      {
        title: "Click the Extensions button",
        detail: "In Opera it looks like a cube, at the right end of the address bar.",
        art: <ToolbarArt kind="opera" n={1} target="extensions" />,
      },
      { title: "Click the pin next to RecordSeek", art: <MenuArt kind="opera" n={2} /> },
      {
        title: "RecordSeek now stays in your toolbar",
        detail: "Its icon sits next to the cube, ready on every page.",
        art: <ToolbarArt kind="opera" n={3} target="pinned" />,
      },
    ],
  },
  {
    id: "safari",
    title: "Safari on a Mac",
    logos: ["Safari"],
    store: { name: "the Mac App Store", href: APP_STORE_URL, browser: "Safari" },
    note: "If Safari doesn’t list RecordSeek after you install it, open the RecordSeek app once (it’s in your Applications folder), then try again.",
    steps: [
      {
        title: "Open Safari’s settings",
        detail:
          "Click Safari in the menu bar at the top of your screen, then Settings… (on older Macs it’s called Preferences…).",
        art: <SafariMenuArt n={1} />,
      },
      {
        title: "Click Extensions, then tick the box next to RecordSeek",
        art: <SafariSettingsArt n={2} />,
      },
      {
        title: "The RecordSeek button appears in the toolbar",
        detail: "It sits next to the address bar, ready on every page.",
        art: <SafariToolbarArt n={3} />,
      },
      {
        title: "Don’t see the button?",
        detail:
          "Choose View › Customize Toolbar…, then drag the RecordSeek button into the toolbar and click Done.",
      },
    ],
  },
];

// Brave installs from the Chrome Web Store and pins the same way, so it jumps to the Chrome steps.
const jumps = [
  { name: "Chrome", to: "chrome" },
  { name: "Edge", to: "edge" },
  { name: "Firefox", to: "firefox" },
  { name: "Opera", to: "opera" },
  { name: "Brave", to: "chrome" },
  { name: "Safari", to: "safari", label: "Safari (Mac)" },
] as const;

// Runs only in the browser after hydration: every section is always rendered, this just marks a button.
function detectBrowser(): string | null {
  const ua = navigator.userAgent;
  if (/Android|iPhone|iPad|iPod|Mobile/.test(ua)) return null;
  if (/Edg\//.test(ua)) return "Edge";
  if (/OPR\/|Opera/.test(ua)) return "Opera";
  if (/Firefox\//.test(ua)) return "Firefox";
  if ("brave" in navigator) return "Brave";
  if (/Chrome\/|Chromium\//.test(ua)) return "Chrome";
  if (/Macintosh/.test(ua) && /Safari\//.test(ua)) return "Safari";
  return null;
}

function PinPage() {
  const [yours, setYours] = useState<string | null>(null);
  useEffect(() => {
    setYours(detectBrowser());
  }, []);
  return (
    <PageShell
      eyebrow="Extension help"
      title="Pin RecordSeek to your toolbar."
      intro="After you install it, RecordSeek is tucked inside your browser’s Extensions menu. Pin it once and it’s one click away on any record page."
    >
      <section className="container-wide page-section pin-page">
        <nav className="pin-jump" aria-label="Choose your browser">
          <span className="pin-jump-label">Choose your browser:</span>
          {jumps.map((jump) => (
            <Button key={jump.name} variant="outline" asChild>
              <Link
                to="/pin"
                hash={jump.to}
                className={`pin-jump-link${yours === jump.name ? " is-yours" : ""}`}
                aria-current={yours === jump.name ? "true" : undefined}
              >
                <BrowserLogo name={jump.name} />
                {"label" in jump ? jump.label : jump.name}
                {yours === jump.name && <span className="pin-yours-tag">Your browser</span>}
              </Link>
            </Button>
          ))}
        </nav>
        <p className="pin-drawings-note">
          The pictures are simplified drawings. Your browser may look a little different, but the
          buttons are in the same places.
        </p>
        {guides.map((guide) => (
          <section
            key={guide.id}
            id={guide.id}
            className="pin-browser"
            aria-labelledby={`${guide.id}-title`}
          >
            <div className="pin-browser-head">
              <span className="pin-browser-logos">
                {guide.logos.map((name) => (
                  <BrowserLogo key={name} name={name} />
                ))}
              </span>
              <h2 id={`${guide.id}-title`}>{guide.title}</h2>
            </div>
            <p className="pin-get">
              Not installed yet?{" "}
              <a
                href={guide.store.href}
                target="_blank"
                rel="noreferrer"
                data-browser={guide.store.browser}
              >
                Get RecordSeek from {guide.store.name}
                <ArrowUpRight aria-hidden="true" />
              </a>{" "}
              Then come back to this page.
            </p>
            {guide.note && <p className="pin-browser-note">{guide.note}</p>}
            <ol className="pin-steps">
              {guide.steps.map((step, i) => (
                <li key={i}>
                  <div className="pin-step-text">
                    <strong>{step.title}</strong>
                    {step.detail && <span>{step.detail}</span>}
                  </div>
                  {step.art && <figure className="pin-figure">{step.art}</figure>}
                </li>
              ))}
            </ol>
          </section>
        ))}
        <div className="pin-done">
          <h2>Then click it on any record page.</h2>
          <p>
            Open a record you want to keep and click the RecordSeek icon. RecordSeek opens with the
            page’s details, ready to save as a source.
          </p>
          <p className="pin-done-links">
            Don’t have the extension yet?{" "}
            <Link to="/" hash="extensions">
              Get RecordSeek for your browser
            </Link>
            . Still stuck? <Link to="/contact">Get in touch</Link> and we’ll help.
          </p>
        </div>
      </section>
    </PageShell>
  );
}
