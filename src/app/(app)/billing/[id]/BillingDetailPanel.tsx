"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState, useTransition } from "react";

import { deleteBilling, submitUpdateBilling } from "@/app/billing/actions";
import type { BillingRecord } from "@/lib/billing";

type Props = { record: BillingRecord };

function formatMoney(amount: number) {
  return new Intl.NumberFormat(undefined, {
    style: "currency",
    currency: "USD",
  }).format(amount);
}

export function BillingDetailPanel({ record }: Props) {
  const router = useRouter();
  const [editing, setEditing] = useState(false);
  const [updateError, setUpdateError] = useState<string | null>(null);
  const [updatePending, startUpdate] = useTransition();

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <Link
            href="/billing"
            className="text-sm font-medium text-zinc-600 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-100"
          >
            ← Back to billing
          </Link>
          <h1 className="mt-4 text-2xl font-semibold tracking-tight">
            {record.customerName}
          </h1>
          <p className="mt-1 text-sm text-zinc-600 dark:text-zinc-400">
            Billing details and actions.
          </p>
        </div>
        <div className="flex flex-wrap gap-2">
          {!editing ? (
            <button
              type="button"
              onClick={() => {
                setUpdateError(null);
                setEditing(true);
              }}
              className="inline-flex h-10 items-center rounded-lg border border-zinc-300 px-4 text-sm font-medium hover:bg-zinc-50 dark:border-zinc-600 dark:hover:bg-zinc-800"
            >
              Edit
            </button>
          ) : null}
          <form
            action={deleteBilling}
            onSubmit={(e) => {
              if (
                !confirm(
                  `Delete billing for ${record.customerName}? This cannot be undone.`
                )
              ) {
                e.preventDefault();
              }
            }}
          >
            <input type="hidden" name="billingId" value={record.id} />
            <button
              type="submit"
              className="inline-flex h-10 items-center rounded-lg bg-red-600 px-4 text-sm font-medium text-white hover:bg-red-700"
            >
              Delete
            </button>
          </form>
        </div>
      </div>

      {!editing ? (
        <div className="rounded-xl border border-zinc-200 bg-white p-6 shadow-sm dark:border-zinc-800 dark:bg-zinc-900/40">
          <dl className="grid gap-4 sm:grid-cols-2">
            <div>
              <dt className="text-xs font-semibold uppercase tracking-wide text-zinc-500">
                Amount
              </dt>
              <dd className="mt-1 text-sm font-medium tabular-nums">
                {formatMoney(record.amount)}
              </dd>
            </div>
            <div>
              <dt className="text-xs font-semibold uppercase tracking-wide text-zinc-500">
                Status
              </dt>
              <dd className="mt-1">
                <span className="inline-flex rounded-full bg-zinc-100 px-2.5 py-0.5 text-xs font-medium text-zinc-700 dark:bg-zinc-800 dark:text-zinc-200">
                  {record.status}
                </span>
              </dd>
            </div>
            <div className="sm:col-span-2">
              <dt className="text-xs font-semibold uppercase tracking-wide text-zinc-500">
                Description
              </dt>
              <dd className="mt-1 text-sm font-medium">
                {record.description || "—"}
              </dd>
            </div>
            <div className="sm:col-span-2">
              <dt className="text-xs font-semibold uppercase tracking-wide text-zinc-500">
                Created
              </dt>
              <dd className="mt-1 text-sm font-medium">
                {new Date(record.createdAt).toLocaleString()}
              </dd>
            </div>
          </dl>
        </div>
      ) : (
        <form
          action={(formData) => {
            startUpdate(async () => {
              setUpdateError(null);
              const res = await submitUpdateBilling(null, formData);
              if (res?.error) setUpdateError(res.error);
              else {
                setEditing(false);
                router.refresh();
              }
            });
          }}
          className="space-y-4 rounded-xl border border-zinc-200 bg-white p-6 shadow-sm dark:border-zinc-800 dark:bg-zinc-900/40"
        >
          <input type="hidden" name="billingId" value={record.id} />
          {updateError ? (
            <p className="rounded-lg bg-red-50 px-3 py-2 text-sm text-red-800 dark:bg-red-950/50 dark:text-red-200">
              {updateError}
            </p>
          ) : null}
          <div>
            <label htmlFor="customerName" className="block text-sm font-medium">
              Customer name
            </label>
            <input
              id="customerName"
              name="customerName"
              required
              disabled={updatePending}
              defaultValue={record.customerName}
              className="mt-1 w-full rounded-lg border border-zinc-300 bg-white px-3 py-2 text-sm outline-none ring-zinc-400 focus:ring-2 disabled:opacity-60 dark:border-zinc-700 dark:bg-zinc-950"
            />
          </div>
          <div>
            <label htmlFor="description" className="block text-sm font-medium">
              Description
            </label>
            <textarea
              id="description"
              name="description"
              rows={3}
              disabled={updatePending}
              defaultValue={record.description}
              className="mt-1 w-full rounded-lg border border-zinc-300 bg-white px-3 py-2 text-sm outline-none ring-zinc-400 focus:ring-2 disabled:opacity-60 dark:border-zinc-700 dark:bg-zinc-950"
            />
          </div>
          <div>
            <label htmlFor="amount" className="block text-sm font-medium">
              Amount (USD)
            </label>
            <input
              id="amount"
              name="amount"
              type="text"
              inputMode="decimal"
              required
              disabled={updatePending}
              defaultValue={String(record.amount)}
              className="mt-1 w-full rounded-lg border border-zinc-300 bg-white px-3 py-2 text-sm outline-none ring-zinc-400 focus:ring-2 disabled:opacity-60 dark:border-zinc-700 dark:bg-zinc-950"
            />
          </div>
          <div>
            <label htmlFor="status" className="block text-sm font-medium">
              Status
            </label>
            <select
              id="status"
              name="status"
              defaultValue={record.status}
              disabled={updatePending}
              className="mt-1 w-full rounded-lg border border-zinc-300 bg-white px-3 py-2 text-sm outline-none ring-zinc-400 focus:ring-2 disabled:opacity-60 dark:border-zinc-700 dark:bg-zinc-950"
            >
              <option>Draft</option>
              <option>Sent</option>
              <option>Paid</option>
            </select>
          </div>
          <div className="flex justify-end gap-3 pt-2">
            <button
              type="button"
              onClick={() => setEditing(false)}
              disabled={updatePending}
              className="inline-flex h-10 items-center rounded-lg border border-zinc-300 px-4 text-sm font-medium hover:bg-zinc-50 disabled:opacity-60 dark:border-zinc-600 dark:hover:bg-zinc-800"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={updatePending}
              className="inline-flex h-10 items-center rounded-lg bg-zinc-900 px-4 text-sm font-medium text-white hover:bg-zinc-800 disabled:opacity-60 dark:bg-zinc-100 dark:text-zinc-900 dark:hover:bg-zinc-200"
            >
              {updatePending ? "Saving…" : "Save changes"}
            </button>
          </div>
        </form>
      )}
    </div>
  );
}
