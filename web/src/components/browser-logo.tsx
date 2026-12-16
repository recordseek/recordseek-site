import { Compass } from "lucide-react";

// Shared by the home page (browser grid, install dialog) and the /pin help page.
export function BrowserLogo({ name }: { name: string }) {
  if (name === "Chrome")
    return (
      <svg className="browser-logo" viewBox="0 0 36 36" aria-hidden="true">
        <path className="chrome-red" d="M18 2a16 16 0 0 1 14 8H18l-7 12L4 10A16 16 0 0 1 18 2Z" />
        <path className="chrome-yellow" d="M32 10a16 16 0 0 1-14 24l7-12-7-12Z" />
        <path className="chrome-green" d="M18 34A16 16 0 0 1 4 10l7 12h14Z" />
        <circle className="chrome-blue browser-center" cx="18" cy="18" r="7" strokeWidth="2" />
      </svg>
    );
  if (name === "Firefox")
    return (
      <svg className="browser-logo firefox-logo" viewBox="0 0 36 36" aria-hidden="true">
        <path
          fill="currentColor"
          d="m27 2 1 8c7 7 5 19-4 23C13 38 1 29 3 17c0-4 3-8 5-10l1 6 6-3-2 7c-2 2-1 9 5 10 7 1 11-7 7-11-2-2-6-2-9 0 3-6 7-8 11-14Z"
        />
        <circle className="chrome-yellow" cx="19" cy="20" r="6" />
      </svg>
    );
  if (name === "Edge")
    return (
      <svg className="browser-logo edge-logo" viewBox="0 0 36 36" aria-hidden="true">
        <path
          fill="currentColor"
          d="M32 25c-4 8-16 11-24 5C-2 22 3 5 15 2c12-3 21 8 18 17-2 6-11 7-17 3 10 0 12-6 8-9-6-5-14 1-12 8 2 7 12 10 20 4Z"
        />
        <path
          className="chrome-green"
          d="M4 24C-1 13 7 2 17 2 28 1 35 10 34 17 29 9 18 7 12 12 7 16 7 20 4 24Z"
        />
      </svg>
    );
  if (name === "Opera")
    return (
      <svg className="browser-logo opera-logo" viewBox="0 0 36 36" aria-hidden="true">
        <ellipse
          cx="18"
          cy="18"
          rx="13"
          ry="15"
          fill="none"
          stroke="currentColor"
          strokeWidth="6"
        />
      </svg>
    );
  if (name === "Brave")
    return (
      <svg className="browser-logo brave-logo" viewBox="0 0 36 36" aria-hidden="true">
        <path fill="currentColor" d="M11 3h14l3 3 4-1-1 6 1 4-3 11-9 7-9-7-3-11 1-4-1-6 4 1Z" />
        <path fill="#fff" d="M18 13c3 0 6 1 7 3l-3 5 2 3-6 5-6-5 2-3-3-5c1-2 4-3 7-3Z" />
      </svg>
    );
  if (name === "Vivaldi")
    return (
      <svg className="browser-logo vivaldi-logo" viewBox="0 0 36 36" aria-hidden="true">
        <circle cx="18" cy="18" r="16" fill="currentColor" />
        <path
          d="M10 12l8 14 8-14"
          fill="none"
          stroke="#fff"
          strokeWidth="4"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    );
  if (name === "Arc")
    return (
      <svg className="browser-logo arc-logo" viewBox="0 0 36 36" aria-hidden="true">
        <path
          d="M7 30 18 7l11 23"
          fill="none"
          stroke="currentColor"
          strokeWidth="6"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M5 22c9-5 17-5 26 0"
          fill="none"
          className="arc-swoosh"
          strokeWidth="5"
          strokeLinecap="round"
        />
      </svg>
    );
  if (name === "Orion")
    return (
      <svg className="browser-logo orion-logo" viewBox="0 0 36 36" aria-hidden="true">
        <circle cx="18" cy="18" r="10" fill="currentColor" />
        <ellipse
          cx="18"
          cy="18"
          rx="16"
          ry="6"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.5"
          transform="rotate(-25 18 18)"
        />
      </svg>
    );
  if (name === "Whale")
    return (
      <svg className="browser-logo whale-logo" viewBox="0 0 36 36" aria-hidden="true">
        <circle cx="18" cy="18" r="16" fill="currentColor" />
        <path fill="#fff" d="M8 21c5 4 12 4 17-1l2-6 3-3-1 5-3 2c-3 7-11 9-18 3Z" />
      </svg>
    );
  if (name === "Yandex")
    return (
      <svg className="browser-logo yandex-logo" viewBox="0 0 36 36" aria-hidden="true">
        <circle cx="18" cy="18" r="16" fill="currentColor" />
        <path
          d="M12 9l6 10 6-10M18 19v9"
          fill="none"
          stroke="#fff"
          strokeWidth="3.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    );
  if (name === "Chromium")
    return (
      <svg className="browser-logo chromium-logo" viewBox="0 0 36 36" aria-hidden="true">
        <path
          className="chromium-dark"
          d="M18 2a16 16 0 0 1 14 8H18l-7 12L4 10A16 16 0 0 1 18 2Z"
        />
        <path className="chromium-mid" d="M32 10a16 16 0 0 1-14 24l7-12-7-12Z" />
        <path className="chromium-light" d="M18 34A16 16 0 0 1 4 10l7 12h14Z" />
        <circle className="chromium-dark browser-center" cx="18" cy="18" r="7" strokeWidth="2" />
      </svg>
    );
  return <Compass className="browser-logo safari-logo" strokeWidth={1.7} />;
}
