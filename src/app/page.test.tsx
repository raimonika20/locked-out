import { render, screen } from "@testing-library/react";
import { expect, it } from "vitest";
import Home from "@/app/page";

it("shows the page title", () => {
  render(<Home />);

  const title = screen.getByRole("heading", { level: 1 });

  expect(title.textContent).toBe("Next.js Starter");
});
