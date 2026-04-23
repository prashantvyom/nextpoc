import { notFound } from "next/navigation";

import { getUser } from "@/lib/users";

import { UserDetailPanel } from "./UserDetailPanel";

type Props = { params: Promise<{ id: string }> };

export default async function UserDetailPage({ params }: Props) {
  const { id } = await params;
  const user = await getUser(id);
  if (!user) notFound();

  return <UserDetailPanel user={user} />;
}
