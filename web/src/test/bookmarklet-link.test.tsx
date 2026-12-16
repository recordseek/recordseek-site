import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { BookmarkletLink } from "@/components/site-chrome";

describe("BookmarkletLink", () => {
  it("explains the drag when it is clicked on the site, and does not run the bookmarklet", () => {
    render(<BookmarkletLink>RecordSeek</BookmarkletLink>);
    const link = screen.getByRole("link", { name: /drag to your bookmarks bar/ });
    expect(link.getAttribute("href")).toMatch(/^javascript:/);
    expect(screen.queryByRole("status")).toBeNull();

    // fireEvent returns false when the default action (running the link) was prevented.
    expect(fireEvent.click(link)).toBe(false);
    expect(screen.getByRole("status").textContent).toMatch(/Drag it, don’t click it/);

    fireEvent.click(screen.getByRole("button", { name: "Dismiss" }));
    expect(screen.queryByRole("status")).toBeNull();
  });
});
