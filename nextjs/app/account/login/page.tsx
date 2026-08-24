import { Suspense } from "react";
import { AuthShell } from "@/components/account/AuthShell";
import { LoginForm } from "@/components/account/LoginForm";

export default function LoginPage() {
  return (
    <AuthShell
      title="Sign in"
      description="Access your account and keep local orders together."
    >
      <Suspense
        fallback={
          <div className="h-72 rounded-[var(--radius-md)] skeleton-shimmer" />
        }
      >
        <LoginForm />
      </Suspense>
    </AuthShell>
  );
}
