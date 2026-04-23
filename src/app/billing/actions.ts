"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";

import {
  createBilling as createBillingRecord,
  deleteBilling as deleteBillingRecord,
  updateBilling as updateBillingRecord,
} from "@/lib/billing";

const STATUSES = new Set(["Draft", "Sent", "Paid"]);

export type BillingActionError = { error: string };

function parseAmount(raw: string): number | null {
  const n = Number.parseFloat(raw);
  if (!Number.isFinite(n) || n < 0) return null;
  return Math.round(n * 100) / 100;
}

function parseBillingForm(formData: FormData) {
  const customerName = String(formData.get("customerName") ?? "").trim();
  const description = String(formData.get("description") ?? "").trim();
  const amountRaw = String(formData.get("amount") ?? "").trim();
  let status = String(formData.get("status") ?? "Draft").trim();
  if (!STATUSES.has(status)) status = "Draft";
  return { customerName, description, amountRaw, status };
}

export async function submitCreateBilling(
  _prev: BillingActionError | null,
  formData: FormData
): Promise<BillingActionError | null> {
  const { customerName, description, amountRaw, status } =
    parseBillingForm(formData);
  if (!customerName) {
    return { error: "Customer name is required." };
  }
  const amount = parseAmount(amountRaw);
  if (amount === null) {
    return { error: "Enter a valid amount (0 or greater)." };
  }
  const row = await createBillingRecord({
    customerName,
    description,
    amount,
    status,
  });
  revalidatePath("/dashboard");
  revalidatePath("/billing");
  redirect(`/billing/${row.id}`);
}

export async function submitUpdateBilling(
  _prev: unknown,
  formData: FormData
): Promise<BillingActionError | null> {
  const id = String(formData.get("billingId") ?? "").trim();
  if (!id) return { error: "Missing billing record." };
  const { customerName, description, amountRaw, status } =
    parseBillingForm(formData);
  if (!customerName) {
    return { error: "Customer name is required." };
  }
  const amount = parseAmount(amountRaw);
  if (amount === null) {
    return { error: "Enter a valid amount (0 or greater)." };
  }
  const updated = await updateBillingRecord(id, {
    customerName,
    description,
    amount,
    status,
  });
  if (!updated) return { error: "Billing record not found." };
  revalidatePath("/dashboard");
  revalidatePath("/billing");
  revalidatePath(`/billing/${id}`);
  return null;
}

export async function deleteBilling(formData: FormData): Promise<void> {
  const id = String(formData.get("billingId") ?? "").trim();
  if (!id) return;
  const ok = await deleteBillingRecord(id);
  if (!ok) return;
  revalidatePath("/dashboard");
  revalidatePath("/billing");
  redirect("/billing");
}
