import { Trash2, UserPlus } from "lucide-react";

import { createClientAction, deleteClientAction } from "@/app/app/clients/actions";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { requireSession } from "@/lib/auth";
import { all, getDb } from "@/lib/db";

type ClientRow = {
  id: string;
  name: string;
  email: string | null;
  phone: string | null;
  address: string | null;
  created_at: string;
};

export default async function ClientsPage() {
  const session = await requireSession();
  const db = await getDb();

  const clients = all<ClientRow>(
    db,
    `SELECT id, name, email, phone, address, created_at
     FROM clients
     WHERE user_id = ?
     ORDER BY created_at DESC`,
    [session.userId]
  );

  return (
    <div className="grid gap-4">
      <div>
        <div className="text-lg font-semibold">Clients</div>
        <div className="text-sm text-white/60">Manage your customers.</div>
      </div>

      <Card>
        <CardHeader className="flex flex-row items-center justify-between">
          <div className="text-sm font-medium">Add client</div>
          <UserPlus className="h-4 w-4 text-white/70" />
        </CardHeader>
        <CardContent>
          <form action={createClientAction} className="grid gap-3 md:grid-cols-2">
            <div className="md:col-span-2">
              <Input name="name" placeholder="Client name" required />
            </div>
            <Input name="email" placeholder="Email (optional)" type="email" />
            <Input name="phone" placeholder="Phone (optional)" />
            <div className="md:col-span-2">
              <Input name="address" placeholder="Address (optional)" />
            </div>
            <div className="md:col-span-2">
              <Button type="submit">Save client</Button>
            </div>
          </form>
        </CardContent>
      </Card>

      <Card>
        <CardHeader className="text-sm font-medium">All clients</CardHeader>
        <CardContent className="grid gap-2">
          {clients.length === 0 ? (
            <div className="text-sm text-white/60">No clients yet.</div>
          ) : (
            clients.map((c) => (
              <div
                key={c.id}
                className="flex flex-col gap-2 rounded-xl border border-white/10 bg-white/5 p-3 md:flex-row md:items-center md:justify-between"
              >
                <div className="min-w-0">
                  <div className="truncate text-sm font-medium">{c.name}</div>
                  <div className="truncate text-xs text-white/60">
                    {[c.email, c.phone, c.address].filter(Boolean).join(" • ") || "—"}
                  </div>
                </div>
                <form action={deleteClientAction}>
                  <input type="hidden" name="id" value={c.id} />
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

