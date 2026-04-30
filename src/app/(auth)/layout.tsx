import Link from "next/link";

import { Logo } from "@/components/app/logo";

export default function AuthLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen">
      <header className="mx-auto flex max-w-6xl items-center justify-between px-4 py-8">
        <Link href="/">
          <Logo />
        </Link>
        <div className="text-sm text-white/70">InvoiceFlow</div>
      </header>
      <main className="mx-auto max-w-6xl px-4 pb-12">{children}</main>
    </div>
  );
}

