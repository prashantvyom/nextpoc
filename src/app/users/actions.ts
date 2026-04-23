"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";

import {
  createUser as createUserRecord,
  deleteUser as deleteUserRecord,
  updateUser as updateUserRecord,
} from "@/lib/users";

const ROLES = new Set(["Admin", "Member", "Viewer"]);

export type ActionError = { error: string };

function parseUserForm(formData: FormData) {
  const name = String(formData.get("name") ?? "").trim();
  const email = String(formData.get("email") ?? "").trim();
  let role = String(formData.get("role") ?? "Member").trim();
  if (!ROLES.has(role)) role = "Member";
  return { name, email, role };
}

export async function submitCreateUser(
  _prev: ActionError | null,
  formData: FormData
): Promise<ActionError | null> {
  const { name, email, role } = parseUserForm(formData);
  if (!name || !email) {
    return { error: "Name and email are required." };
  }
  const user = await createUserRecord({ name, email, role });
  revalidatePath("/dashboard");
  revalidatePath("/users");
  redirect(`/users/${user.id}`);
}

export async function submitUpdateUser(
  _prev: unknown,
  formData: FormData
): Promise<ActionError | null> {
  const id = String(formData.get("userId") ?? "").trim();
  if (!id) return { error: "Missing user." };
  const { name, email, role } = parseUserForm(formData);
  if (!name || !email) {
    return { error: "Name and email are required." };
  }
  const updated = await updateUserRecord(id, { name, email, role });
  if (!updated) return { error: "User not found." };
  revalidatePath("/dashboard");
  revalidatePath("/users");
  revalidatePath(`/users/${id}`);
  return null;
}

export async function deleteUser(formData: FormData): Promise<void> {
  const id = String(formData.get("userId") ?? "").trim();
  if (!id) return;
  const ok = await deleteUserRecord(id);
  if (!ok) return;
  revalidatePath("/dashboard");
  revalidatePath("/users");
  redirect("/users");
}
