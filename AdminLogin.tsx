import { useState } from "react";
import { Link, useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

export default function AdminLogin() {
  const [, setLocation] = useLocation();
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [pending, setPending] = useState(false);

  const submit = async (event: React.FormEvent) => {
    event.preventDefault();
    setPending(true);
    setError("");
    try {
      const response = await fetch("/api/local-auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        body: JSON.stringify({ password }),
      });
      if (!response.ok) {
        const body = await response.json().catch(() => ({}));
        throw new Error(body.error || "登入失敗，請稍後再試。");
      }
      setLocation("/admin");
    } catch (loginError) {
      setError(loginError instanceof Error ? loginError.message : "登入失敗，請稍後再試。");
    } finally {
      setPending(false);
    }
  };

  return <main className="grid min-h-screen place-items-center bg-background px-5 text-foreground"><section className="w-full max-w-sm border border-gold/25 bg-card p-8 sm:p-10"><p className="eyebrow">FACE TO LOVE</p><h1 className="mt-3 font-serif-tc text-3xl font-semibold">管理後台登入</h1><p className="mt-3 text-sm leading-7 text-muted-foreground">請使用新網站管理員密碼登入。此登入僅屬於新的獨立網站。</p><form className="mt-8 space-y-4" onSubmit={submit}><div><Label htmlFor="admin-password">管理員密碼</Label><Input id="admin-password" type="password" value={password} onChange={event => setPassword(event.target.value)} autoComplete="current-password" required className="mt-2" /></div>{error ? <p className="text-sm text-destructive" role="alert">{error}</p> : null}<Button className="w-full rounded-full bg-sapphire text-pearl" disabled={pending}>{pending ? "登入中…" : "登入管理後台"}</Button></form><Link href="/" className="mt-6 block text-center text-sm text-gold-deep">回到網站</Link></section></main>;
}
