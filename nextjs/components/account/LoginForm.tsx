"use client";

import { FormEvent, useState, useTransition } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { Eye, EyeOff } from "lucide-react";
import { z } from "zod";
import { Input } from "@/components/ui/input";
import { useAuth } from "@/lib/auth/AuthProvider";
import { useToast } from "@/components/ui/Toast";
import { NoticeAtCollection } from "@/components/privacy/NoticeAtCollection";

const loginSchema = z.object({
  email: z.string().trim().email("Enter a valid email address"),
  password: z.string().min(1, "Enter your password"),
});

function safeNextPath(value: string | null) {
  return value?.startsWith("/") && !value.startsWith("//")
    ? value
    : "/account";
}

export function LoginForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const { signIn } = useAuth();
  const { showToast } = useToast();
  const [isPending, startTransition] = useTransition();
  const [showPassword, setShowPassword] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [formError, setFormError] = useState("");

  function submit(event: FormEvent) {
    event.preventDefault();
    setFormError("");
    const result = loginSchema.safeParse({ email, password });
    if (!result.success) {
      const nextErrors: Record<string, string> = {};
      for (const issue of result.error.issues) {
        nextErrors[String(issue.path[0])] = issue.message;
      }
      setErrors(nextErrors);
      return;
    }
    setErrors({});
    startTransition(async () => {
      try {
        await signIn(result.data);
        setPassword("");
        showToast("Signed in");
        router.push(safeNextPath(searchParams.get("next")));
      } catch (error) {
        setFormError(
          error instanceof Error
            ? error.message
            : "Email or password is incorrect.",
        );
      }
    });
  }

  return (
    <form onSubmit={submit} noValidate className="space-y-5">
      <NoticeAtCollection context="account" />
      <div>
        <label htmlFor="email" className="mb-2 block text-sm font-medium">Email</label>
        <Input
          id="email"
          type="email"
          autoComplete="email"
          value={email}
          aria-invalid={Boolean(errors.email)}
          aria-describedby={errors.email ? "login-email-error" : undefined}
          onChange={(event) => setEmail(event.target.value)}
        />
        {errors.email ? (
          <p id="login-email-error" className="field-error mt-1.5">{errors.email}</p>
        ) : null}
      </div>
      <div>
        <label htmlFor="password" className="mb-2 block text-sm font-medium">Password</label>
        <div className="relative">
          <Input
            id="password"
            type={showPassword ? "text" : "password"}
            autoComplete="current-password"
            value={password}
            aria-invalid={Boolean(errors.password)}
            aria-describedby={errors.password ? "login-password-error" : undefined}
            onChange={(event) => setPassword(event.target.value)}
            className="pr-12"
          />
          <button
            type="button"
            aria-label={showPassword ? "Hide password" : "Show password"}
            onClick={() => setShowPassword((current) => !current)}
            className="absolute right-1 top-1 grid h-9 w-9 place-items-center rounded-full text-[var(--text-muted)] hover:text-[var(--text)]"
          >
            {showPassword ? <EyeOff size={17} /> : <Eye size={17} />}
          </button>
        </div>
        {errors.password ? (
          <p id="login-password-error" className="field-error mt-1.5">{errors.password}</p>
        ) : null}
      </div>
      {formError ? (
        <p role="alert" className="field-error rounded-lg border border-red-500/20 bg-red-500/5 p-3">
          {formError}
        </p>
      ) : null}
      <button
        type="submit"
        disabled={isPending}
        className="btn-primary w-full py-3.5 disabled:opacity-50"
      >
        {isPending ? "Signing in…" : "Sign in"}
      </button>
      <p className="text-center text-sm text-[var(--text-secondary)]">
        New to Nexus?{" "}
        <Link href="/account/register" className="text-[var(--accent)] hover:text-[var(--accent-hover)]">
          Create account
        </Link>
      </p>
    </form>
  );
}
