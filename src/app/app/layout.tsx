import Link from "next/link";
import { LayoutDashboard, Users, Package, ReceiptText, LogOut } from "lucide-react";

import { Logo } from "@/components/app/logo";
import { Button } from "@/components/ui/button";
import { requireSession } from "@/lib/auth";
import { cn } from "@/lib/cn";

function NavLink({
  href,
  icon,
  children,
}: {
  href: string;
  icon: React.ReactNode;
  children: React.ReactNode;
}) {
  return (
    <Link
      href={href}
      className={cn(
        "flex items-center gap-2 rounded-xl px-3 py-2 text-sm text-white/70 hover:bg-white/10 hover:text-white"
      )}
    >
      <span className="text-white/70">{icon}</span>
      <span>{children}</span>
    </Link>
  );
}

export default async function AppLayout({ children }: { children: React.ReactNode }) {
  const session = await requireSession();

  return (
    <div className="min-h-screen">
      <div className="mx-auto grid max-w-6xl grid-cols-1 gap-4 px-4 py-8 md:grid-cols-[260px_1fr]">
        <aside className="rounded-2xl border border-white/12 bg-white/5 p-4 backdrop-blur">
          <div className="flex items-start justify-between gap-3">
            <Logo />
          </div>
          <div className="mt-4 rounded-xl border border-white/10 bg-white/5 p-3">
            <div className="text-xs text-white/60">Signed in as</div>
            <div className="text-sm font-medium">{session.name}</div>
            <div className="text-xs text-white/60">{session.email}</div>
          </div>

          <nav className="mt-4 grid gap-1">
            <NavLink href="/app" icon={<LayoutDashboard className="h-4 w-4" />}>
              Dashboard
            </NavLink>
            <NavLink href="/app/clients" icon={<Users className="h-4 w-4" />}>
              Clients
            </NavLink>
            <NavLink href="/app/products" icon={<Package className="h-4 w-4" />}>
              Products
            </NavLink>
            <NavLink href="/app/invoices" icon={<ReceiptText className="h-4 w-4" />}>
              Invoices
            </NavLink>
          </nav>

          <form action="/logout" method="post" className="mt-4">
            <Button type="submit" variant="secondary" className="w-full">
              <LogOut className="h-4 w-4" />
              Logout
            </Button>
          </form>
        </aside>

        <main className="rounded-2xl border border-white/12 bg-white/5 p-5 backdrop-blur">
          {children}
        </main>
      </div>
    </div>
  );
}

