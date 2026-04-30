"use client";

import * as React from "react";
import { Plus, Trash2 } from "lucide-react";

import { createInvoiceAction } from "@/app/app/invoices/actions";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Input } from "@/components/ui/input";

type ClientOption = { id: string; name: string };
type Item = { description: string; qty: number; unitPrice: number };

export function NewInvoiceForm({ clients }: { clients: ClientOption[] }) {
  const [items, setItems] = React.useState<Item[]>([
    { description: "Service / Product", qty: 1, unitPrice: 0 },
  ]);

  const total = items.reduce((sum, it) => sum + it.qty * it.unitPrice, 0);

  return (
    <Card>
      <CardHeader className="text-sm font-medium">Invoice details</CardHeader>
      <CardContent>
        <form action={createInvoiceAction} className="grid gap-3">
          <div className="grid gap-1">
            <div className="text-xs text-white/70">Client</div>
            <select
              name="clientId"
              className="h-11 w-full rounded-xl border border-white/15 bg-white/5 px-3 text-sm text-white"
              required
              defaultValue=""
            >
              <option value="" disabled>
                Select client…
              </option>
              {clients.map((c) => (
                <option key={c.id} value={c.id} className="bg-[#0b1020]">
                  {c.name}
                </option>
              ))}
            </select>
          </div>

          <div className="grid gap-3 md:grid-cols-2">
            <div className="grid gap-1">
              <div className="text-xs text-white/70">Invoice no</div>
              <Input name="invoiceNo" defaultValue={`INV-${Date.now()}`} required />
            </div>
            <div className="grid gap-1">
              <div className="text-xs text-white/70">Issue date</div>
              <Input name="issueDate" type="date" required />
            </div>
            <div className="grid gap-1">
              <div className="text-xs text-white/70">Due date (optional)</div>
              <Input name="dueDate" type="date" />
            </div>
            <div className="grid gap-1 md:col-span-2">
              <div className="text-xs text-white/70">Notes (optional)</div>
              <Input name="notes" placeholder="Thank you for your business." />
            </div>
          </div>

          <div className="mt-2">
            <div className="mb-2 text-xs text-white/70">Items</div>
            <div className="grid gap-2">
              {items.map((it, idx) => (
                <div key={idx} className="grid gap-2 md:grid-cols-[1fr_120px_140px_110px]">
                  <Input
                    placeholder="Description"
                    value={it.description}
                    onChange={(e) => {
                      const v = e.target.value;
                      setItems((prev) => prev.map((p, i) => (i === idx ? { ...p, description: v } : p)));
                    }}
                  />
                  <Input
                    placeholder="Qty"
                    type="number"
                    step="0.01"
                    value={it.qty}
                    onChange={(e) => {
                      const v = Number(e.target.value);
                      setItems((prev) => prev.map((p, i) => (i === idx ? { ...p, qty: Number.isFinite(v) ? v : 0 } : p)));
                    }}
                  />
                  <Input
                    placeholder="Unit price"
                    type="number"
                    step="0.01"
                    value={it.unitPrice}
                    onChange={(e) => {
                      const v = Number(e.target.value);
                      setItems((prev) =>
                        prev.map((p, i) => (i === idx ? { ...p, unitPrice: Number.isFinite(v) ? v : 0 } : p))
                      );
                    }}
                  />
                  <div className="flex items-center justify-between gap-2 rounded-xl border border-white/10 bg-white/5 px-3 py-2 text-sm">
                    <div className="text-white/70">Rs</div>
                    <div className="font-medium">{(it.qty * it.unitPrice).toFixed(2)}</div>
                    <button
                      type="button"
                      className="rounded-lg p-1 text-white/60 hover:bg-white/10 hover:text-white"
                      onClick={() => setItems((prev) => prev.filter((_, i) => i !== idx))}
                      aria-label="Remove item"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
            <div className="mt-2 flex items-center justify-between">
              <Button
                type="button"
                variant="ghost"
                onClick={() => setItems((prev) => [...prev, { description: "", qty: 1, unitPrice: 0 }])}
              >
                <Plus className="h-4 w-4" />
                Add item
              </Button>
              <div className="text-sm text-white/70">
                Total: <span className="font-semibold text-white">Rs {total.toFixed(2)}</span>
              </div>
            </div>
          </div>

          <input type="hidden" name="itemsJson" value={JSON.stringify(items)} />

          <div className="mt-2 flex flex-wrap gap-2">
            <Button type="submit">Create invoice</Button>
          </div>
        </form>
      </CardContent>
    </Card>
  );
}

