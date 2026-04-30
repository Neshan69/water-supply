import Link from "next/link";

import { registerAction } from "@/app/(auth)/register/registerAction";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Input } from "@/components/ui/input";

export default function RegisterPage() {
  return (
    <div className="mx-auto grid max-w-xl gap-6">
      <Card>
        <CardHeader>
          <div className="text-lg font-semibold">Create account</div>
          <div className="text-sm text-white/60">Start managing clients and invoices.</div>
        </CardHeader>
        <CardContent>
          <form action={registerAction} className="grid gap-3">
            <div className="grid gap-1">
              <div className="text-xs text-white/70">Name</div>
              <Input name="name" placeholder="Your name" required />
            </div>
            <div className="grid gap-1">
              <div className="text-xs text-white/70">Email</div>
              <Input name="email" placeholder="you@example.com" type="email" required />
            </div>
            <div className="grid gap-1">
              <div className="text-xs text-white/70">Password</div>
              <Input name="password" type="password" required minLength={6} />
            </div>
            <Button type="submit" className="mt-2">
              Create account
            </Button>
            <div className="text-center text-sm text-white/60">
              Already have an account?{" "}
              <Link className="text-white underline underline-offset-4" href="/login">
                Login
              </Link>
            </div>
          </form>
        </CardContent>
      </Card>
      <div className="text-xs text-white/50">
        Tip: Set an environment variable `AUTH_SECRET` for production.
      </div>
    </div>
  );
}

