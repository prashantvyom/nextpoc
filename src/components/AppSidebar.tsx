import Link from "next/link";

const links = [
  { href: "/dashboard", label: "Dashboard" },
  { href: "/users", label: "Users" },
  { href: "/billing", label: "Billing" },
];

export function AppSidebar() {
  return (
    <aside className="flex w-56 shrink-0 flex-col border-r border-zinc-200 bg-zinc-50 dark:border-zinc-800 dark:bg-zinc-950">
      <div className="border-b border-zinc-200 px-4 py-4 dark:border-zinc-800">
        <Link href="/dashboard" className="font-semibold tracking-tight">
          CIDS Admin
        </Link>
        <p className="mt-1 text-xs text-zinc-500">Users & billing</p>
      </div>
      <nav className="flex flex-col gap-1 p-3">
        {links.map((l) => (
          <Link
            key={l.href}
            href={l.href}
            className="rounded-lg px-3 py-2 text-sm font-medium text-zinc-700 transition hover:bg-zinc-200/80 dark:text-zinc-200 dark:hover:bg-zinc-800/80"
          >
            {l.label}
          </Link>
        ))}
      </nav>
    </aside>
  );
}
