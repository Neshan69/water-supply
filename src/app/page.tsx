import Link from "next/link";
import { ArrowRight, ShieldCheck, Sparkles } from "lucide-react";

import { Logo } from "@/components/app/logo";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader } from "@/components/ui/card";

export default function HomePage() {
  return (
    <main className="mx-auto flex min-h-screen max-w-6xl flex-col gap-10 px-4 py-10">
      <header className="flex items-center justify-between gap-4">
        <Logo />
        <div className="flex items-center gap-2">
          <Link href="/login">
            <Button variant="secondary">Login</Button>
          </Link>
          <Link href="/register">
            <Button>
              Get started <ArrowRight className="h-4 w-4" />
            </Button>
          </Link>
        </div>
      </header>

      <section className="grid gap-6 md:grid-cols-2 md:items-center">
        <div className="space-y-4">
          <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs text-white/75">
            <Sparkles className="h-4 w-4 text-emerald-300" />
            Simple UI/UX • Real full-stack • Offline-friendly
          </div>
          <h1 className="text-4xl font-semibold tracking-tight md:text-5xl">
            Create invoices fast, track clients, and stay organized.
          </h1>
          <p className="max-w-xl text-white/70">
            A clean billing & invoicing web app designed for college projects: modern UI,
            straightforward features, and easy to explain in viva.
          </p>
          <div className="flex flex-wrap gap-2">
            <Link href="/register">
              <Button size="lg">
                Create account <ArrowRight className="h-4 w-4" />
              </Button>
            </Link>
            <Link href="/login">
              <Button size="lg" variant="secondary">
                Demo login
              </Button>
            </Link>
          </div>
        </div>

        <div className="grid gap-4">
          <Card>
            <CardHeader className="flex flex-row items-center gap-2 text-sm font-medium">
              <ShieldCheck className="h-4 w-4 text-violet-300" />
              Secure by default
            </CardHeader>
            <CardContent className="text-sm text-white/70">
              Password hashing + signed session cookie. No complicated setup.
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="text-sm font-medium">Core modules</CardHeader>
            <CardContent className="text-sm text-white/70">
              Clients • Products/Services • Invoices • PDF export • Dashboard stats
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="text-sm font-medium">Works offline</CardHeader>
            <CardContent className="text-sm text-white/70">
              Uses a local SQLite file (via WASM), so it runs smoothly on your laptop.
            </CardContent>
          </Card>
        </div>
      </section>
    </main>
  );
}

