import { describe, expect, it } from "vitest";
import { createLocalAuthAdapter } from "@/lib/auth/local-adapter";

describe("LocalAuthAdapter", () => {
  it("registers and restores a session without storing plaintext password", async () => {
    const adapter = createLocalAuthAdapter(window.localStorage);
    const session = await adapter.signUp({
      fullName: "Nora Chen",
      email: "nora@example.com",
      password: "Nexus!2026Strong",
    });

    expect(session.user.email).toBe("nora@example.com");
    expect(window.localStorage.getItem("nexus-auth"))
      .not.toContain("Nexus!2026Strong");
    expect((await adapter.getSession())?.user.id).toBe(session.user.id);
  });

  it("normalizes email and rejects duplicates", async () => {
    const adapter = createLocalAuthAdapter(window.localStorage);
    await adapter.signUp({
      fullName: "Nora Chen",
      email: "NORA@example.com",
      password: "Nexus!2026Strong",
    });
    await expect(adapter.signUp({
      fullName: "Other Name",
      email: "nora@example.com",
      password: "Nexus!2026Strong",
    })).rejects.toMatchObject({ code: "EMAIL_EXISTS" });
  });

  it("rejects invalid credentials without revealing which field failed", async () => {
    const adapter = createLocalAuthAdapter(window.localStorage);
    await expect(adapter.signIn({
      email: "missing@example.com",
      password: "WrongPassword1!",
    })).rejects.toMatchObject({ code: "INVALID_CREDENTIALS" });
  });

  it("fails closed on corrupt storage", async () => {
    window.localStorage.setItem("nexus-auth", "{broken");
    const adapter = createLocalAuthAdapter(window.localStorage);
    expect(await adapter.getSession()).toBeNull();
    expect(window.localStorage.getItem("nexus-auth")).toBeNull();
  });
});
