import Link from "next/link";

import { BillingCreateForm } from "./BillingCreateForm";

export default function NewBillingPage() {
  return (
    <div className="mx-auto max-w-lg space-y-6">
      <div>
        <Link
          href="/billing"
          className="text-sm font-medium text-zinc-600 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-100"
        >
          ← Back to billing
        </Link>
        <h1 className="mt-4 text-2xl font-semibold tracking-tight">
          Add billing
        </h1>
        <p className="mt-1 text-sm text-zinc-600 dark:text-zinc-400">
          Create a new billing record.
        </p>
      </div>

      <BillingCreateForm />
    </div>
  );
}
