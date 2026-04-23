import { notFound } from "next/navigation";

import { getBilling } from "@/lib/billing";

import { BillingDetailPanel } from "./BillingDetailPanel";

type Props = { params: Promise<{ id: string }> };

export default async function BillingDetailPage({ params }: Props) {
  const { id } = await params;
  const row = await getBilling(id);
  if (!row) notFound();

  return <BillingDetailPanel record={row} />;
}
