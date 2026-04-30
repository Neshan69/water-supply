import Link from "next/link";

import { loginAction } from "@/app/(auth)/login/loginAction";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Input } from "@/components/ui/input";

export default function LoginPage() {
  return (
    <div className="mx-auto grid max-w-xl gap-6">
      <Card>
        <CardHeader>
          <div className="text-lg font-semibold">Welcome back</div>
          <div className="text-sm text-white/60">Login to your dashboard.</div>
        </CardHeader>
        <CardContent>
          <form action={loginAction} className="grid gap-3">
            <div className="grid gap-1">
              <div className="text-xs text-white/70">Email</div>
              <Input name="email" placeholder="you@example.com" type="email" required />
            </div>
            <div className="grid gap-1">
              <div className="text-xs text-white/70">Password</div>
              <Input name="password" type="password" required />
            </div>
            <Button type="submit" className="mt-2">
              Login
            </Button>
            <div className="text-center text-sm text-white/60">
              No account yet?{" "}
              <Link className="text-white underline underline-offset-4" href="/register">
                Register
              </Link>
            </div>
          </form>
        </CardContent>
      </Card>
      <div className="text-xs text-white/50">
        Demo: create an account and start using the app.
      </div>
    </div>
  );
}

