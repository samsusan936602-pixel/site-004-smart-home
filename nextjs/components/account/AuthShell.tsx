import { ShieldCheck, Truck, Zap } from "lucide-react";
import { allProducts } from "@/lib/data/products";

interface AuthShellProps {
  title: string;
  description: string;
  children: React.ReactNode;
}

const benefits = [
  { icon: Zap, label: "Faster checkout with saved contact details" },
  { icon: Truck, label: "Keep every local order in one clear timeline" },
  { icon: ShieldCheck, label: "Account data stays in this browser" },
];

export function AuthShell({
  title,
  description,
  children,
}: AuthShellProps) {
  const image = allProducts[0].images[0];

  return (
    <main className="commerce-shell min-h-[calc(100vh-7rem)]">
      <div className="mx-auto grid min-h-[calc(100vh-7rem)] max-w-[1400px] lg:grid-cols-[0.9fr_1.1fr]">
        <aside className="auth-editorial-panel relative hidden overflow-hidden p-12 lg:flex lg:flex-col lg:justify-between">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-[var(--accent)]">
              Nexus Account
            </p>
            <h2 className="mt-5 max-w-md font-display text-5xl tracking-tighter text-[var(--text)]">
              Your connected-home orders, organized.
            </h2>
          </div>
          <div className="bezel-outer my-10 max-w-sm">
            <div className="bezel-inner overflow-hidden">
              <img
                src={image}
                alt=""
                loading="lazy"
                className="aspect-[4/3] w-full object-cover opacity-85"
              />
            </div>
          </div>
          <div className="space-y-4">
            {benefits.map(({ icon: Icon, label }) => (
              <div
                key={label}
                className="flex items-center gap-3 text-sm text-[var(--text-secondary)]"
              >
                <span className="grid h-9 w-9 place-items-center rounded-full border border-[var(--border)] text-[var(--accent)]">
                  <Icon size={17} />
                </span>
                {label}
              </div>
            ))}
          </div>
        </aside>
        <section className="flex items-center justify-center px-4 py-16 sm:px-8">
          <div className="bezel-outer w-full max-w-lg">
            <div className="bezel-inner p-6 sm:p-9">
              <h1 className="font-display text-4xl tracking-tighter text-[var(--text)]">
                {title}
              </h1>
              <p className="mt-3 text-sm leading-6 text-[var(--text-secondary)]">
                {description}
              </p>
              <div className="mt-8">{children}</div>
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}
