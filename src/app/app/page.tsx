import { BarChart3, ReceiptText, Users, Package } from "lucide-react";

import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { requireSession } from "@/lib/auth";
import { all, getDb } from "@/lib/db";

export default async function DashboardPage() {
  const session = await requireSession();
  const db = await getDb();

  const [{ count: clientsCount } = { count: 0 }] = all<{ count: number }>(
    db,
    `SELECT COUNT(*) as count FROM clients WHERE user_id = ?`,
    [session.userId]
  );
  const [{ count: productsCount } = { count: 0 }] = all<{ count: number }>(
    db,
    `SELECT COUNT(*) as count FROM products WHERE user_id = ?`,
    [session.userId]
  );
  const [{ count: invoicesCount } = { count: 0 }] = all<{ count: number }>(
    db,
    `SELECT COUNT(*) as count FROM invoices WHERE user_id = ?`,
    [session.userId]
  );

  return (
    <div className="grid gap-4">
      <div>
        <div className="text-lg font-semibold">Dashboard</div>
        <div className="text-sm text-white/60">Quick overview of your billing workspace.</div>
      </div>

      <div className="grid gap-3 md:grid-cols-3">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between">
            <div className="text-sm font-medium">Clients</div>
            <Users className="h-4 w-4 text-violet-200" />
          </CardHeader>
          <CardContent className="text-3xl font-semibold">{clientsCount}</CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between">
            <div className="text-sm font-medium">Products</div>
            <Package className="h-4 w-4 text-emerald-200" />
          </CardHeader>
          <CardContent className="text-3xl font-semibold">{productsCount}</CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between">
            <div className="text-sm font-medium">Invoices</div>
            <ReceiptText className="h-4 w-4 text-sky-200" />
          </CardHeader>
          <CardContent className="text-3xl font-semibold">{invoicesCount}</CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader className="flex flex-row items-center gap-2 text-sm font-medium">
          <BarChart3 className="h-4 w-4 text-white/70" />
          What to do next
        </CardHeader>
        <CardContent className="text-sm text-white/70">
          Add clients and products first, then create invoices and export them to PDF.
        </CardContent>
      </Card>
    </div>
  );
}

