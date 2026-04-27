"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

import { cn } from "@/lib/utils";

const mainLinks = [
  { href: "/dashboard", label: "Dashboard" },
  { href: "/users", label: "Users" },
  { href: "/billing", label: "Billing" },
] as const;

function navLinkClass(active: boolean) {
  return cn(
    "rounded-lg px-3 py-2 text-sm font-medium transition-colors",
    active
      ? "bg-sidebar-accent text-sidebar-accent-foreground"
      : "text-sidebar-foreground hover:bg-sidebar-accent/60",
  );
}

export function AppSidebar() {
  const pathname = usePathname();

  return (
    <aside className="flex w-56 shrink-0 flex-col border-r border-sidebar-border bg-sidebar text-sidebar-foreground">
      <div className="border-b border-sidebar-border px-4 py-4">
        <Link
          href="/dashboard"
          className="font-semibold tracking-tight text-sidebar-foreground"
        >
          CIDS Admin
        </Link>
        <p className="mt-1 text-xs text-muted-foreground">Users & billing</p>
      </div>
      <nav className="flex flex-col gap-1 p-3">
        {mainLinks.map((l) => (
          <Link
            key={l.href}
            href={l.href}
            className={navLinkClass(
              pathname === l.href || pathname.startsWith(`${l.href}/`),
            )}
          >
            {l.label}
          </Link>
        ))}
      </nav>
    </aside>
  );
}
