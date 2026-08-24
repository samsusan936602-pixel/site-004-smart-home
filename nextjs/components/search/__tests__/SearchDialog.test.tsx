import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { SearchDialog } from "@/components/search/SearchDialog";

const push = vi.fn();

vi.mock("next/navigation", () => ({
  useRouter: () => ({ push }),
}));

describe("SearchDialog", () => {
  beforeEach(() => push.mockReset());

  it("focuses the input and closes with Escape", async () => {
    const user = userEvent.setup();
    const close = vi.fn();
    render(<SearchDialog open onClose={close} />);

    expect(screen.getByRole("combobox")).toHaveFocus();
    await user.keyboard("{Escape}");
    expect(close).toHaveBeenCalledOnce();
  });

  it("shows real matching products and an accessible count", async () => {
    const user = userEvent.setup();
    render(<SearchDialog open onClose={() => undefined} />);

    await user.type(screen.getByRole("combobox"), "LIFX");

    expect(screen.getByText(/results found/i)).toBeInTheDocument();
    expect(screen.getAllByRole("option").length).toBeGreaterThan(0);
  });
});
