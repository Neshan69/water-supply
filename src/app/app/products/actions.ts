"use server";

import { revalidatePath } from "next/cache";
import { z } from "zod";

import { requireSession } from "@/lib/auth";
import { getDb, saveDb } from "@/lib/db";
import { id } from "@/lib/ids";

const createSchema = z.object({
  name: z.string().min(2),
  price: z.coerce.number().finite().nonnegative(),
  unit: z.string().min(1).max(16),
});

export async function createProductAction(formData: FormData) {
  const session = await requireSession();
  const parsed = createSchema.safeParse(Object.fromEntries(formData));
  if (!parsed.success) return;

  const db = await getDb();
  const now = new Date().toISOString();
  db.run(
    `INSERT INTO products (id, user_id, name, price, unit, created_at)
     VALUES (?, ?, ?, ?, ?, ?)`,
    [id("prd"), session.userId, parsed.data.name, parsed.data.price, parsed.data.unit, now]
  );
  await saveDb();
  revalidatePath("/app/products");
}

export async function deleteProductAction(formData: FormData) {
  const session = await requireSession();
  const productId = String(formData.get("id") ?? "");
  if (!productId) return;

  const db = await getDb();
  db.run(`DELETE FROM products WHERE id = ? AND user_id = ?`, [productId, session.userId]);
  await saveDb();
  revalidatePath("/app/products");
}

