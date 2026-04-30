import Link from "next/link";
import { Download } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { requireSession } from "@/lib/auth";
import { all, getDb, one } from "@/lib/db";

type InvoiceRow = {
  id: string;
  invoice_no: string;
  issue_date: string;
  due_date: string | null;
  notes: string | null;
  status: string;
  client_name: string;
  client_email: string | null;
  client_phone: string | null;
  client_address: string | null;
};

type ItemRow = {
  description: string;
  qty: number;
  unit_price: number;
};

export default async function InvoiceDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const session = await requireSession();
  const db = await getDb();

  const invoice = one<InvoiceRow>(
    db,
    `
    SELECT
      i.id, i.invoice_no, i.issue_date, i.due_date, i.notes, i.status,
      c.name as client_name, c.email as client_email, c.phone as client_phone, c.address as client_address
    FROM invoices i
    JOIN clients c ON c.id = i.client_id
    WHERE i.id = ? AND i.user_id = ?
  `,
    [id, session.userId]
  );

  if (!invoice) {
    return (
      <div className="text-sm text-white/70">
        Invoice not found.{" "}
        <Link className="underline underline-offset-4" href="/app/invoices">
          Back
        </Link>
      </div>
    );
  }

  const items = all<ItemRow>(
    db,
    `SELECT description, qty, unit_price FROM invoice_items WHERE invoice_id = ?`,
    [invoice.id]
  );
  const subtotal = items.reduce((sum, it) => sum + Number(it.qty) * Number(it.unit_price), 0);

  return (
    <div className="grid gap-4">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <div className="text-lg font-semibold">{invoice.invoice_no}</div>
          <div className="text-sm text-white/60">
            {invoice.client_name} • {invoice.issue_date} • {invoice.status}
          </div>
        </div>
        <a href={`/api/invoices/${invoice.id}/pdf`} target="_blank" rel="noreferrer">
          <Button>
            <Download className="h-4 w-4" />
            Download PDF
          </Button>
        </a>
      </div>

      <Card>
        <CardHeader className="text-sm font-medium">Client</CardHeader>
        <CardContent className="text-sm text-white/70">
          <div className="font-medium text-white">{invoice.client_name}</div>
          <div className="text-white/60">
            {[invoice.client_email, invoice.client_phone, invoice.client_address]
              .filter(Boolean)
              .join(" • ") || "—"}
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader className="text-sm font-medium">Items</CardHeader>
        <CardContent className="grid gap-2 text-sm">
          {items.map((it, idx) => (
            <div
              key={idx}
              className="flex flex-col gap-1 rounded-xl border border-white/10 bg-white/5 p-3 md:flex-row md:items-center md:justify-between"
            >
              <div className="min-w-0">
                <div className="truncate font-medium">{it.description}</div>
                <div className="text-xs text-white/60">
                  {it.qty} × Rs {Number(it.unit_price).toFixed(2)}
                </div>
              </div>
              <div className="font-semibold">Rs {(Number(it.qty) * Number(it.unit_price)).toFixed(2)}</div>
            </div>
          ))}
          <div className="flex items-center justify-end gap-3 pt-2 text-sm text-white/70">
            <div>Total</div>
            <div className="text-lg font-semibold text-white">Rs {subtotal.toFixed(2)}</div>
          </div>
        </CardContent>
      </Card>

      {invoice.notes ? (
        <Card>
          <CardHeader className="text-sm font-medium">Notes</CardHeader>
          <CardContent className="text-sm text-white/70">{invoice.notes}</CardContent>
        </Card>
      ) : null}
    </div>
  );
}

