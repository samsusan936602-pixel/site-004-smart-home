import Link from "next/link";

const copy = {
  account: {
    title: "Privacy notice at collection",
    body: "Your name, email, and a salted password verifier are stored in this browser to provide your device-local account. Your plain-text password is not stored. The information remains until you clear it from this browser.",
  },
  checkout: {
    title: "Privacy notice at collection",
    body: "Your contact, delivery, and order details are used to prepare your order and are stored in this browser in the current checkout experience. They remain until you clear this site's stored data.",
  },
} as const;

export function NoticeAtCollection({
  context,
}: {
  context: keyof typeof copy;
}) {
  const notice = copy[context];

  return (
    <aside className="mt-5 rounded-[var(--radius-sm)] border border-[var(--border)] bg-[var(--surface-elevated)] p-4 text-xs leading-5 text-[var(--text-secondary)]">
      <p className="font-semibold text-[var(--text)]">{notice.title}</p>
      <p className="mt-1">
        {notice.body} Nexus does not sell or share this information for
        cross-context behavioral advertising.{" "}
        <Link href="/privacy" className="text-[var(--accent)] link-underline">
          Read the Privacy Policy
        </Link>
        .
      </p>
    </aside>
  );
}
