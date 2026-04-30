"use server";

import { redirect } from "next/navigation";
import { z } from "zod";

import { createSessionCookie, verifyPassword } from "@/lib/auth";
import { getDb, one } from "@/lib/db";

const schema = z.object({
  email: z.string().email(),
  password: z.string().min(1),
});

export async function loginAction(formData: FormData) {
  const parsed = schema.safeParse(Object.fromEntries(formData));
  if (!parsed.success) return;

  const { email, password } = parsed.data;
  const db = await getDb();
  const user = one<{ id: string; email: string; name: string; password_hash: string }>(
    db,
    `SELECT id, email, name, password_hash FROM users WHERE email = ?`,
    [email]
  );
  if (!user) return;

  const ok = await verifyPassword(password, user.password_hash);
  if (!ok) return;

  await createSessionCookie({ userId: user.id, email: user.email, name: user.name });
  redirect("/app");
}

