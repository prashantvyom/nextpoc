import { randomUUID } from "crypto";
import fs from "fs/promises";
import path from "path";

export type User = {
  id: string;
  name: string;
  email: string;
  role: string;
  createdAt: string;
};

const dataFile = path.join(process.cwd(), "data", "users.json");

async function readAll(): Promise<User[]> {
  const raw = await fs.readFile(dataFile, "utf-8");
  const parsed = JSON.parse(raw) as unknown;
  if (!Array.isArray(parsed)) return [];
  return parsed as User[];
}

async function writeAll(users: User[]) {
  await fs.writeFile(dataFile, JSON.stringify(users, null, 2), "utf-8");
}

export async function listUsers(): Promise<User[]> {
  const users = await readAll();
  return users.sort(
    (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
  );
}

export async function getUser(id: string): Promise<User | undefined> {
  const users = await readAll();
  return users.find((u) => u.id === id);
}

export async function createUser(input: {
  name: string;
  email: string;
  role: string;
}): Promise<User> {
  const users = await readAll();
  const user: User = {
    id: randomUUID(),
    name: input.name,
    email: input.email,
    role: input.role,
    createdAt: new Date().toISOString(),
  };
  users.push(user);
  await writeAll(users);
  return user;
}

export async function updateUser(
  id: string,
  input: { name: string; email: string; role: string }
): Promise<User | null> {
  const users = await readAll();
  const idx = users.findIndex((u) => u.id === id);
  if (idx === -1) return null;
  users[idx] = {
    ...users[idx],
    name: input.name,
    email: input.email,
    role: input.role,
  };
  await writeAll(users);
  return users[idx];
}

export async function deleteUser(id: string): Promise<boolean> {
  const users = await readAll();
  const next = users.filter((u) => u.id !== id);
  if (next.length === users.length) return false;
  await writeAll(next);
  return true;
}
