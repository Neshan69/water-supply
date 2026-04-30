"use server";

import { revalidatePath } from "next/cache";
import { z } from "zod";

import { requireSession } from "@/lib/auth";
import { getDb, saveDb } from "@/lib/db";
import { id } from "@/lib/ids";

const createSchema = z.object({
  name: z.string().min(2),
  email: z.string().email().optional().or(z.literal("")),
  phone: z.string().optional().or(z.literal("")),
  address: z.string().optional().or(z.literal("")),
});

export async function createClientAction(formData: FormData) {
  const session = await requireSession();
  const parsed = createSchema.safeParse(Object.fromEntries(formData));
  if (!parsed.success) return;

  const db = await getDb();
  const now = new Date().toISOString();

  db.run(
    `INSERT INTO clients (id, user_id, name, email, phone, address, created_at)
     VALUES (?, ?, ?, ?, ?, ?, ?)`,
    [
      id("cli"),
      session.userId,
      parsed.data.name,
      parsed.data.email || null,
      parsed.data.phone || null,
      parsed.data.address || null,
      now,
    ]
  );
  await saveDb();
  revalidatePath("/app/clients");
}

export async function deleteClientAction(formData: FormData) {
  const session = await requireSession();
  const clientId = String(formData.get("id") ?? "");
  if (!clientId) return;

  const db = await getDb();
  db.run(`DELETE FROM clients WHERE id = ? AND user_id = ?`, [clientId, session.userId]);
  await saveDb();
  revalidatePath("/app/clients");
}

