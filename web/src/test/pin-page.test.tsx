import { QueryClient } from "@tanstack/react-query";
import {
  createMemoryHistory,
  createRootRoute,
  createRouter,
  RouterProvider,
  type AnyRoute,
} from "@tanstack/react-router";
import { fireEvent, render, screen, within } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";

import { routeTree } from "@/routeTree.gen";
import { Route as PinRoute } from "@/routes/pin";
import { Route as HomeRoute } from "@/routes/index";
import { track } from "@/lib/analytics";

vi.mock("@/lib/analytics", () => ({ track: vi.fn(), initAnalytics: vi.fn() }));

// Render one route's page inside a bare router: Links need a router, but the real
// root route renders <html> and waits on stylesheets jsdom never loads.
async function renderPage(route: AnyRoute) {
  const Page = route.options.component as () => React.JSX.Element;
  const router = createRouter({
    routeTree: createRootRoute({ component: Page }),
    history: createMemoryHistory({ initialEntries: ["/"] }),
  });
  render(<RouterProvider router={router} />);
  await screen.findByRole("heading", { level: 1 });
}

const sections: { heading: string; id: string; steps: RegExp[] }[] = [
  {
    heading: "Chrome and Brave",
    id: "chrome",
    steps: [
      /Click the Extensions button/,
      /Find RecordSeek in the list and click the pin/,
      /RecordSeek now stays in your toolbar/,
    ],
  },
  {
    heading: "Microsoft Edge",
    id: "edge",
    steps: [
      /Click the Extensions button/,
      /Click the eye icon next to RecordSeek/,
      /RecordSeek now shows in your toolbar/,
    ],
  },
  {
    heading: "Firefox",
    id: "firefox",
    steps: [
      /Click the Extensions button/,
      /Click the gear icon next to RecordSeek/,
      /Choose “Pin to Toolbar”/,
      /RecordSeek now stays in your toolbar/,
    ],
  },
  {
    heading: "Opera",
    id: "opera",
    steps: [
      /Click the Extensions button.*cube/,
      /Click the pin next to RecordSeek/,
      /RecordSeek now stays in your toolbar/,
    ],
  },
  {
    heading: "Safari on a Mac",
    id: "safari",
    steps: [
      /Open Safari’s settings/,
      /Click Extensions, then tick the box next to RecordSeek/,
      /The RecordSeek button appears in the toolbar/,
      /Customize Toolbar/,
    ],
  },
];

afterEach(() => {
  vi.mocked(track).mockClear();
});

describe("/pin page", () => {
  it("is a route of its own", () => {
    const router = createRouter({ routeTree, context: { queryClient: new QueryClient() } });
    expect(router.matchRoutes("/pin").at(-1)?.routeId).toBe("/pin");
  });

  it("renders every browser section with its numbered steps and illustrations", async () => {
    await renderPage(PinRoute);
    expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent(
      "Pin RecordSeek to your toolbar",
    );

    for (const { heading, id, steps } of sections) {
      const section = screen.getByRole("region", { name: heading });
      expect(section.id).toBe(id);
      const items = within(section).getAllByRole("listitem");
      expect(items).toHaveLength(steps.length);
      steps.forEach((step, i) => expect(items[i]).toHaveTextContent(step));
      // Each drawing is an image with a name that describes the step, never a "screenshot".
      for (const art of within(section).getAllByRole("img")) {
        expect(art.tagName.toLowerCase()).toBe("svg");
        expect(art).toHaveAccessibleName(/^Drawing of /);
        expect(art).not.toHaveAccessibleName(/screenshot/i);
      }
    }
    expect(
      screen.getAllByRole("img").filter((el) => el.tagName.toLowerCase() === "svg"),
    ).toHaveLength(16);
    expect(document.body.textContent).not.toMatch(/screenshot/i);
  });

  it("links to each browser's steps and ends with what to do next", async () => {
    await renderPage(PinRoute);
    const jump = screen.getByRole("navigation", { name: "Choose your browser" });
    const href = (name: string | RegExp) =>
      within(jump).getByRole("link", { name }).getAttribute("href");
    expect(href(/Chrome/)).toBe("/pin#chrome");
    expect(href(/Brave/)).toBe("/pin#chrome");
    expect(href(/Edge/)).toBe("/pin#edge");
    expect(href(/Firefox/)).toBe("/pin#firefox");
    expect(href(/Opera/)).toBe("/pin#opera");
    expect(href(/Safari/)).toBe("/pin#safari");
    expect(
      screen.getByText(/Open a record you want to keep and click the RecordSeek icon/),
    ).toBeInTheDocument();
  });

  it("marks the visitor's browser without hiding any section", async () => {
    const ua = vi
      .spyOn(navigator, "userAgent", "get")
      .mockReturnValue(
        "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36 Edg/131.0.0.0",
      );
    try {
      await renderPage(PinRoute);
      const jump = screen.getByRole("navigation", { name: "Choose your browser" });
      expect(await within(jump).findByText("Your browser")).toBeInTheDocument();
      expect(within(jump).getByRole("link", { name: /Edge/ })).toHaveAttribute(
        "aria-current",
        "true",
      );
      expect(screen.getAllByRole("region")).toHaveLength(sections.length);
    } finally {
      ua.mockRestore();
    }
  });
});

describe("home page install dialog", () => {
  it("links to /pin from the note and tracks the click", async () => {
    await renderPage(HomeRoute);
    fireEvent.click(screen.getByRole("button", { name: /Get the browser extension/ }));
    const dialog = screen.getByRole("dialog");
    const link = within(dialog).getByRole("link", { name: "See how to pin it" });
    expect(link).toHaveAttribute("href", "/pin");
    expect(link.closest(".dialog-note")).not.toBeNull();

    fireEvent.click(link);
    expect(track).toHaveBeenCalledWith("pin_help_clicked", { from: "home_dialog" });
  });
});
