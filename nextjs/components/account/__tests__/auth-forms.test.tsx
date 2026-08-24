import { fireEvent, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import { RegisterForm } from "@/components/account/RegisterForm";
import { AuthProvider } from "@/lib/auth/AuthProvider";
import { ToastProvider } from "@/components/ui/Toast";

vi.mock("next/navigation", () => ({
  useRouter: () => ({ push: vi.fn(), replace: vi.fn() }),
  useSearchParams: () => new URLSearchParams(),
}));

function renderForm() {
  return render(
    <ToastProvider>
      <AuthProvider>
        <RegisterForm />
      </AuthProvider>
    </ToastProvider>,
  );
}

describe("RegisterForm", () => {
  it("shows field errors and keeps entered values", async () => {
    const user = userEvent.setup();
    renderForm();

    fireEvent.change(screen.getByLabelText(/full name/i), {
      target: { value: "N" },
    });
    fireEvent.change(screen.getByLabelText(/^email/i), {
      target: { value: "wrong" },
    });
    fireEvent.change(screen.getByLabelText(/^password$/i), {
      target: { value: "short" },
    });
    fireEvent.change(screen.getByLabelText(/confirm password/i), {
      target: { value: "different" },
    });
    await user.click(
      screen.getByRole("button", { name: /create account/i }),
    );

    expect(screen.getByText(/valid email/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/full name/i)).toHaveValue("N");
  });

  it("reveals and conceals the password", async () => {
    const user = userEvent.setup();
    renderForm();
    const password = screen.getByLabelText(/^password$/i);

    expect(password).toHaveAttribute("type", "password");
    await user.click(
      screen.getByRole("button", { name: /show password/i }),
    );
    expect(password).toHaveAttribute("type", "text");
  });
});
