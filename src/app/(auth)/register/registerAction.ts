"use server";

import { redirect } from "next/navigation";
import { z } from "zod";

import { createSessionCookie, hashPassword } from "@/lib/auth";
import { getDb, one, saveDb } from "@/lib/db";
import { id } from "@/lib/ids";

const schema = z.object({
  name: z.string().min(2),
  email: z.string().email(),
  password: z.string().min(6),
});

export async function registerAction(formData: FormData) {
  const parsed = schema.safeParse(Object.fromEntries(formData));
  if (!parsed.success) return;

  const { name, email, password } = parsed.data;

  const db = await getDb();
  const existing = one<{ id: string }>(db, `SELECT id FROM users WHERE email = ?`, [email]);
  if (existing) return;

  const userId = id("usr");
  const passwordHash = await hashPassword(password);
  const now = new Date().toISOString();

  db.run(
    `INSERT INTO users (id, email, name, password_hash, created_at) VALUES (?, ?, ?, ?, ?)`,
    [userId, email, name, passwordHash, now]
  );
  await saveDb();

  await createSessionCookie({ userId, email, name });
  redirect("/app");
}

