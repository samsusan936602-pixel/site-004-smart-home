import { Suspense } from "react";
import { AuthShell } from "@/components/account/AuthShell";
import { RegisterForm } from "@/components/account/RegisterForm";

export default function RegisterPage() {
  return (
    <AuthShell
      title="Create account"
      description="Save contact details and keep your Nexus order history in this browser."
    >
      <Suspense
        fallback={
          <div className="h-[32rem] rounded-[var(--radius-md)] skeleton-shimmer" />
        }
      >
        <RegisterForm />
      </Suspense>
    </AuthShell>
  );
}
