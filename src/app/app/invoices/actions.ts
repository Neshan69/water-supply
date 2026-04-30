"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { z } from "zod";

import { requireSession } from "@/lib/auth";
import { getDb, saveDb } from "@/lib/db";
import { id } from "@/lib/ids";

const itemSchema = z.object({
  description: z.string().min(1),
  qty: z.coerce.number().positive(),
  unitPrice: z.coerce.number().nonnegative(),
});

const createSchema = z.object({
  clientId: z.string().min(1),
  invoiceNo: z.string().min(1),
  issueDate: z.string().min(8),
  dueDate: z.string().optional().or(z.literal("")),
  notes: z.string().optional().or(z.literal("")),
  itemsJson: z.string().min(2),
});

export async function createInvoiceAction(formData: FormData) {
  const session = await requireSession();
  const parsed = createSchema.safeParse(Object.fromEntries(formData));
  if (!parsed.success) return;

  const itemsParsed = z.array(itemSchema).safeParse(JSON.parse(parsed.data.itemsJson));
  if (!itemsParsed.success || itemsParsed.data.length === 0) return;

  const db = await getDb();
  const now = new Date().toISOString();
  const invoiceId = id("inv");

  db.run(
    `INSERT INTO invoices (id, user_id, client_id, invoice_no, issue_date, due_date, notes, status, created_at)
     VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`,
    [
      invoiceId,
      session.userId,
      parsed.data.clientId,
      parsed.data.invoiceNo,
      parsed.data.issueDate,
      parsed.data.dueDate || null,
      parsed.data.notes || null,
      "UNPAID",
      now,
    ]
  );

  for (const it of itemsParsed.data) {
    db.run(
      `INSERT INTO invoice_items (id, invoice_id, description, qty, unit_price)
       VALUES (?, ?, ?, ?, ?)`,
      [id("item"), invoiceId, it.description, it.qty, it.unitPrice]
    );
  }

  await saveDb();
  revalidatePath("/app/invoices");
  redirect(`/app/invoices/${invoiceId}`);
}

export async function deleteInvoiceAction(formData: FormData) {
  const session = await requireSession();
  const invoiceId = String(formData.get("id") ?? "");
  if (!invoiceId) return;

  const db = await getDb();
  db.run(`DELETE FROM invoices WHERE id = ? AND user_id = ?`, [invoiceId, session.userId]);
  await saveDb();
  revalidatePath("/app/invoices");
}

