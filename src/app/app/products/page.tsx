import { PackagePlus, Trash2 } from "lucide-react";

import { createProductAction, deleteProductAction } from "@/app/app/products/actions";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { requireSession } from "@/lib/auth";
import { all, getDb } from "@/lib/db";

type ProductRow = {
  id: string;
  name: string;
  price: number;
  unit: string;
  created_at: string;
};

export default async function ProductsPage() {
  const session = await requireSession();
  const db = await getDb();

  const products = all<ProductRow>(
    db,
    `SELECT id, name, price, unit, created_at
     FROM products
     WHERE user_id = ?
     ORDER BY created_at DESC`,
    [session.userId]
  );

  return (
    <div className="grid gap-4">
      <div>
        <div className="text-lg font-semibold">Products</div>
        <div className="text-sm text-white/60">Services/products you sell.</div>
      </div>

      <Card>
        <CardHeader className="flex flex-row items-center justify-between">
          <div className="text-sm font-medium">Add product</div>
          <PackagePlus className="h-4 w-4 text-white/70" />
        </CardHeader>
        <CardContent>
          <form action={createProductAction} className="grid gap-3 md:grid-cols-3">
            <div className="md:col-span-3">
              <Input name="name" placeholder="Product / service name" required />
            </div>
            <Input name="price" placeholder="Price" type="number" step="0.01" required />
            <Input name="unit" placeholder="Unit (e.g. pcs, hour)" defaultValue="pcs" required />
            <div className="md:col-span-3">
              <Button type="submit">Save product</Button>
            </div>
          </form>
        </CardContent>
      </Card>

      <Card>
        <CardHeader className="text-sm font-medium">All products</CardHeader>
        <CardContent className="grid gap-2">
          {products.length === 0 ? (
            <div className="text-sm text-white/60">No products yet.</div>
          ) : (
            products.map((p) => (
              <div
                key={p.id}
                className="flex flex-col gap-2 rounded-xl border border-white/10 bg-white/5 p-3 md:flex-row md:items-center md:justify-between"
              >
                <div className="min-w-0">
                  <div className="truncate text-sm font-medium">{p.name}</div>
                  <div className="text-xs text-white/60">
                    Rs {Number(p.price).toFixed(2)} / {p.unit}
                  </div>
                </div>
                <form action={deleteProductAction}>
                  <input type="hidden" name="id" value={p.id} />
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

