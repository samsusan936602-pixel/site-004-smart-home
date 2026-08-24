"use client";

import { FormEvent, useState, useTransition } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { Eye, EyeOff } from "lucide-react";
import { z } from "zod";
import { Input } from "@/components/ui/input";
import { useToast } from "@/components/ui/Toast";
import { useAuth } from "@/lib/auth/AuthProvider";
import { NoticeAtCollection } from "@/components/privacy/NoticeAtCollection";

const registrationSchema = z.object({
  fullName: z.string().trim().min(2, "Enter your full name"),
  email: z.string().trim().email("Enter a valid email address"),
  password: z.string()
    .min(12, "Use at least 12 characters")
    .regex(/[a-z]/, "Add a lower-case letter")
    .regex(/[A-Z]/, "Add an upper-case letter")
    .regex(/\d/, "Add a number")
    .regex(/[^A-Za-z0-9]/, "Add a symbol"),
  confirmPassword: z.string(),
}).refine(
  (value) => value.password === value.confirmPassword,
  {
    path: ["confirmPassword"],
    message: "Passwords do not match",
  },
);

function safeNextPath(value: string | null) {
  return value?.startsWith("/") && !value.startsWith("//")
    ? value
    : "/account";
}

export function RegisterForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const { signUp } = useAuth();
  const { showToast } = useToast();
  const [isPending, startTransition] = useTransition();
  const [showPassword, setShowPassword] = useState(false);
  const [values, setValues] = useState({
    fullName: "",
    email: "",
    password: "",
    confirmPassword: "",
  });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [formError, setFormError] = useState("");

  function submit(event: FormEvent) {
    event.preventDefault();
    setFormError("");
    const result = registrationSchema.safeParse(values);
    if (!result.success) {
      const nextErrors: Record<string, string> = {};
      for (const issue of result.error.issues) {
        const field = String(issue.path[0]);
        if (!nextErrors[field]) nextErrors[field] = issue.message;
      }
      setErrors(nextErrors);
      return;
    }
    setErrors({});
    startTransition(async () => {
      try {
        await signUp({
          fullName: result.data.fullName,
          email: result.data.email,
          password: result.data.password,
        });
        setValues((current) => ({
          ...current,
          password: "",
          confirmPassword: "",
        }));
        showToast("Account created");
        router.push(safeNextPath(searchParams.get("next")));
      } catch (error) {
        setFormError(
          error instanceof Error
            ? error.message
            : "We couldn’t create your account.",
        );
      }
    });
  }

  function update(field: keyof typeof values, value: string) {
    setValues((current) => ({ ...current, [field]: value }));
    setErrors((current) => ({ ...current, [field]: "" }));
  }

  return (
    <form onSubmit={submit} noValidate className="space-y-5">
      <NoticeAtCollection context="account" />
      <Field
        label="Full name"
        name="fullName"
        value={values.fullName}
        error={errors.fullName}
        autoComplete="name"
        onChange={(value) => update("fullName", value)}
      />
      <Field
        label="Email"
        name="email"
        type="email"
        value={values.email}
        error={errors.email}
        autoComplete="email"
        onChange={(value) => update("email", value)}
      />
      <PasswordField
        label="Password"
        name="password"
        value={values.password}
        error={errors.password}
        show={showPassword}
        onToggle={() => setShowPassword((current) => !current)}
        onChange={(value) => update("password", value)}
      />
      <PasswordField
        label="Confirm password"
        name="confirmPassword"
        value={values.confirmPassword}
        error={errors.confirmPassword}
        show={showPassword}
        onToggle={() => setShowPassword((current) => !current)}
        onChange={(value) => update("confirmPassword", value)}
      />
      {formError ? (
        <p role="alert" className="field-error rounded-lg border border-red-500/20 bg-red-500/5 p-3">
          {formError}
        </p>
      ) : null}
      <button
        type="submit"
        disabled={isPending}
        className="btn-primary w-full py-3.5 disabled:cursor-not-allowed disabled:opacity-50"
      >
        {isPending ? "Creating account…" : "Create account"}
      </button>
      <p className="text-center text-sm text-[var(--text-secondary)]">
        Already have an account?{" "}
        <Link href="/account/login" className="text-[var(--accent)] hover:text-[var(--accent-hover)]">
          Sign in
        </Link>
      </p>
    </form>
  );
}

interface FieldProps {
  label: string;
  name: string;
  type?: string;
  value: string;
  error?: string;
  autoComplete?: string;
  onChange: (value: string) => void;
}

function Field({
  label,
  name,
  type = "text",
  value,
  error,
  autoComplete,
  onChange,
}: FieldProps) {
  const errorId = `${name}-error`;
  return (
    <div>
      <label htmlFor={name} className="mb-2 block text-sm font-medium text-[var(--text)]">
        {label}
      </label>
      <Input
        id={name}
        name={name}
        type={type}
        value={value}
        autoComplete={autoComplete}
        aria-invalid={Boolean(error)}
        aria-describedby={error ? errorId : undefined}
        onChange={(event) => onChange(event.target.value)}
        className={error ? "border-[var(--danger)]" : ""}
      />
      {error ? (
        <p id={errorId} className="field-error mt-1.5">{error}</p>
      ) : null}
    </div>
  );
}

function PasswordField({
  label,
  name,
  value,
  error,
  show,
  onToggle,
  onChange,
}: Omit<FieldProps, "type" | "autoComplete"> & {
  show: boolean;
  onToggle: () => void;
}) {
  const errorId = `${name}-error`;
  return (
    <div>
      <label htmlFor={name} className="mb-2 block text-sm font-medium text-[var(--text)]">
        {label}
      </label>
      <div className="relative">
        <Input
          id={name}
          name={name}
          type={show ? "text" : "password"}
          value={value}
          autoComplete={name === "password" ? "new-password" : "new-password"}
          aria-invalid={Boolean(error)}
          aria-describedby={error ? errorId : undefined}
          onChange={(event) => onChange(event.target.value)}
          className={`pr-12 ${error ? "border-[var(--danger)]" : ""}`}
        />
        <button
          type="button"
          aria-label={
            name === "confirmPassword"
              ? `${show ? "Conceal" : "Reveal"} confirmation value`
              : `${show ? "Hide" : "Show"} password`
          }
          onClick={onToggle}
          className="absolute right-1 top-1 grid h-9 w-9 place-items-center rounded-full text-[var(--text-muted)] hover:text-[var(--text)]"
        >
          {show ? <EyeOff size={17} /> : <Eye size={17} />}
        </button>
      </div>
      {error ? (
        <p id={errorId} className="field-error mt-1.5">{error}</p>
      ) : null}
    </div>
  );
}
