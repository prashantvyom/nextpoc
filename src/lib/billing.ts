import { randomUUID } from "crypto";
import fs from "fs/promises";
import path from "path";

export type BillingRecord = {
  id: string;
  customerName: string;
  description: string;
  amount: number;
  status: string;
  createdAt: string;
};

const dataFile = path.join(process.cwd(), "data", "billings.json");

async function readAll(): Promise<BillingRecord[]> {
  const raw = await fs.readFile(dataFile, "utf-8");
  const parsed = JSON.parse(raw) as unknown;
  if (!Array.isArray(parsed)) return [];
  return parsed as BillingRecord[];
}

async function writeAll(records: BillingRecord[]) {
  await fs.writeFile(dataFile, JSON.stringify(records, null, 2), "utf-8");
}

export async function listBillings(): Promise<BillingRecord[]> {
  const rows = await readAll();
  return rows.sort(
    (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
  );
}

export async function getBilling(id: string): Promise<BillingRecord | undefined> {
  const rows = await readAll();
  return rows.find((r) => r.id === id);
}

export async function createBilling(input: {
  customerName: string;
  description: string;
  amount: number;
  status: string;
}): Promise<BillingRecord> {
  const rows = await readAll();
  const row: BillingRecord = {
    id: randomUUID(),
    customerName: input.customerName,
    description: input.description,
    amount: input.amount,
    status: input.status,
    createdAt: new Date().toISOString(),
  };
  rows.push(row);
  await writeAll(rows);
  return row;
}

export async function updateBilling(
  id: string,
  input: {
    customerName: string;
    description: string;
    amount: number;
    status: string;
  }
): Promise<BillingRecord | null> {
  const rows = await readAll();
  const idx = rows.findIndex((r) => r.id === id);
  if (idx === -1) return null;
  rows[idx] = {
    ...rows[idx],
    customerName: input.customerName,
    description: input.description,
    amount: input.amount,
    status: input.status,
  };
  await writeAll(rows);
  return rows[idx];
}

export async function deleteBilling(id: string): Promise<boolean> {
  const rows = await readAll();
  const next = rows.filter((r) => r.id !== id);
  if (next.length === rows.length) return false;
  await writeAll(next);
  return true;
}
