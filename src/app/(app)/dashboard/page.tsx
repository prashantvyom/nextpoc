import Link from "next/link";

import { listBillings } from "@/lib/billing";
import { listUsers } from "@/lib/users";

function formatMoney(amount: number) {
  return new Intl.NumberFormat(undefined, {
    style: "currency",
    currency: "USD",
  }).format(amount);
}

export default async function DashboardPage() {
  const users = await listUsers();
  const billings = await listBillings();
  const byRole = users.reduce<Record<string, number>>((acc, u) => {
    acc[u.role] = (acc[u.role] ?? 0) + 1;
    return acc;
  }, {});
  const paidTotal = billings
    .filter((b) => b.status === "Paid")
    .reduce((sum, b) => sum + b.amount, 0);

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight">Dashboard</h1>
        <p className="mt-1 text-sm text-zinc-600 dark:text-zinc-400">
          Overview of users and billing in the system.
        </p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <div className="rounded-xl border border-zinc-200 bg-white p-5 shadow-sm dark:border-zinc-800 dark:bg-zinc-900/40">
          <p className="text-sm font-medium text-zinc-500">Total users</p>
          <p className="mt-2 text-3xl font-semibold tabular-nums">{users.length}</p>
        </div>
        <div className="rounded-xl border border-zinc-200 bg-white p-5 shadow-sm dark:border-zinc-800 dark:bg-zinc-900/40">
          <p className="text-sm font-medium text-zinc-500">Billing records</p>
          <p className="mt-2 text-3xl font-semibold tabular-nums">
            {billings.length}
          </p>
        </div>
        <div className="rounded-xl border border-zinc-200 bg-white p-5 shadow-sm dark:border-zinc-800 dark:bg-zinc-900/40">
          <p className="text-sm font-medium text-zinc-500">Paid total</p>
          <p className="mt-2 text-2xl font-semibold tabular-nums sm:text-3xl">
            {formatMoney(paidTotal)}
          </p>
        </div>
        {["Admin", "Member", "Viewer"].map((role) => (
          <div
            key={role}
            className="rounded-xl border border-zinc-200 bg-white p-5 shadow-sm dark:border-zinc-800 dark:bg-zinc-900/40 lg:col-span-1"
          >
            <p className="text-sm font-medium text-zinc-500">{role}s</p>
            <p className="mt-2 text-3xl font-semibold tabular-nums">
              {byRole[role] ?? 0}
            </p>
          </div>
        ))}
      </div>

      <div className="grid gap-4 lg:grid-cols-2">
        <div className="rounded-xl border border-zinc-200 bg-white p-6 shadow-sm dark:border-zinc-800 dark:bg-zinc-900/40">
          <div className="flex items-center justify-between gap-4">
            <h2 className="text-lg font-medium">Recent users</h2>
            <Link
              href="/users"
              className="text-sm font-medium text-zinc-900 underline-offset-4 hover:underline dark:text-zinc-100"
            >
              View all
            </Link>
          </div>
          <ul className="mt-4 divide-y divide-zinc-100 dark:divide-zinc-800">
            {users.slice(0, 5).map((u) => (
              <li key={u.id} className="flex items-center justify-between py-3">
                <div>
                  <p className="font-medium">{u.name}</p>
                  <p className="text-sm text-zinc-500">{u.email}</p>
                </div>
                <div className="flex items-center gap-3">
                  <span className="rounded-full bg-zinc-100 px-2.5 py-0.5 text-xs font-medium text-zinc-700 dark:bg-zinc-800 dark:text-zinc-200">
                    {u.role}
                  </span>
                  <Link
                    href={`/users/${u.id}`}
                    className="text-sm font-medium text-zinc-900 hover:underline dark:text-zinc-100"
                  >
                    Open
                  </Link>
                </div>
              </li>
            ))}
          </ul>
        </div>

        <div className="rounded-xl border border-zinc-200 bg-white p-6 shadow-sm dark:border-zinc-800 dark:bg-zinc-900/40">
          <div className="flex items-center justify-between gap-4">
            <h2 className="text-lg font-medium">Recent billing</h2>
            <Link
              href="/billing"
              className="text-sm font-medium text-zinc-900 underline-offset-4 hover:underline dark:text-zinc-100"
            >
              View all
            </Link>
          </div>
          <ul className="mt-4 divide-y divide-zinc-100 dark:divide-zinc-800">
            {billings.slice(0, 5).map((b) => (
              <li key={b.id} className="flex items-center justify-between py-3">
                <div>
                  <p className="font-medium">{b.customerName}</p>
                  <p className="text-sm text-zinc-500">
                    {formatMoney(b.amount)} · {b.status}
                  </p>
                </div>
                <Link
                  href={`/billing/${b.id}`}
                  className="text-sm font-medium text-zinc-900 hover:underline dark:text-zinc-100"
                >
                  Open
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
