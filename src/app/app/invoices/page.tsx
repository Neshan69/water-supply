import Link from "next/link";
import { Plus, Trash2 } from "lucide-react";

import { deleteInvoiceAction } from "@/app/app/invoices/actions";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { requireSession } from "@/lib/auth";
import { all, getDb } from "@/lib/db";

type InvoiceRow = {
  id: string;
  invoice_no: string;
  issue_date: string;
  status: string;
  client_name: string;
  created_at: string;
};

export default async function InvoicesPage() {
  const session = await requireSession();
  const db = await getDb();

  const invoices = all<InvoiceRow>(
    db,
    `
    SELECT i.id, i.invoice_no, i.issue_date, i.status, i.created_at, c.name as client_name
    FROM invoices i
    JOIN clients c ON c.id = i.client_id
    WHERE i.user_id = ?
    ORDER BY i.created_at DESC
  `,
    [session.userId]
  );

  return (
    <div className="grid gap-4">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <div className="text-lg font-semibold">Invoices</div>
          <div className="text-sm text-white/60">Create invoices and export to PDF.</div>
        </div>
        <Link href="/app/invoices/new">
          <Button>
            <Plus className="h-4 w-4" />
            New invoice
          </Button>
        </Link>
      </div>

      <Card>
        <CardHeader className="text-sm font-medium">All invoices</CardHeader>
        <CardContent className="grid gap-2">
          {invoices.length === 0 ? (
            <div className="text-sm text-white/60">
              No invoices yet. Create clients & products first, then make an invoice.
            </div>
          ) : (
            invoices.map((inv) => (
              <div
                key={inv.id}
                className="flex flex-col gap-2 rounded-xl border border-white/10 bg-white/5 p-3 md:flex-row md:items-center md:justify-between"
              >
                <div className="min-w-0">
                  <Link href={`/app/invoices/${inv.id}`} className="truncate text-sm font-medium underline underline-offset-4">
                    {inv.invoice_no}
                  </Link>
                  <div className="truncate text-xs text-white/60">
                    {inv.client_name} • {inv.issue_date} • {inv.status}
                  </div>
                </div>
                <form action={deleteInvoiceAction}>
                  <input type="hidden" name="id" value={inv.id} />
                  <Button type="submit" variant="danger" size="sm">
                    <Trash2 className="h-4 w-4" />
                    Delete
                  </Button>
                </form>
              </div>
            ))
          )}
        </CardContent>
      </Card>
    </div>
  );
}

