import { requireSession } from "@/lib/auth";
import { all, getDb } from "@/lib/db";
import { NewInvoiceForm } from "./ui";

type ClientOption = { id: string; name: string };

export default async function NewInvoicePage() {
  const session = await requireSession();
  const db = await getDb();
  const clients = all<ClientOption>(
    db,
    `SELECT id, name FROM clients WHERE user_id = ? ORDER BY created_at DESC`,
    [session.userId]
  );

  return (
    <div className="grid gap-4">
      <div>
        <div className="text-lg font-semibold">New invoice</div>
        <div className="text-sm text-white/60">Add items and generate a PDF.</div>
      </div>
      <NewInvoiceForm clients={clients} />
    </div>
  );
}

