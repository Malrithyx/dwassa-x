import Link from "next/link";
import { redirect } from "next/navigation";
import { AuthForm } from "@/components/auth/auth-form";
import { Badge } from "@/components/ui/badge";
import { Logo } from "@/components/ui/logo";
import { getSession } from "@/lib/auth/session";

export const metadata = {
  title: "Log in"
};

export default async function LoginPage() {
  const session = await getSession();

  if (session) {
    redirect("/");
  }

  return (
    <main className="relative min-h-screen overflow-hidden px-6 py-6 sm:px-8">
      <div className="grid-overlay absolute inset-0 opacity-60" />
      <div className="relative mx-auto grid min-h-[calc(100vh-3rem)] max-w-6xl gap-10 rounded-[2.5rem] border border-white/60 bg-white/60 p-6 shadow-xl shadow-slate-950/5 backdrop-blur lg:grid-cols-[0.9fr_1.1fr] lg:p-8">
        <section className="flex flex-col justify-between rounded-[2rem] bg-slate-950 px-6 py-8 text-white sm:px-8">
          <div className="grid gap-8">
            <Logo className="[&_span:last-child]:text-white [&_span:first-child]:shadow-none" href="/" />
            <Badge className="w-fit bg-white/10 text-white" tone="neutral">
              Dwassa X members
            </Badge>
            <div className="grid gap-4">
              <h1 className="text-balance text-4xl font-semibold leading-tight">
                Welcome back to Dwassa X.
              </h1>
              <p className="max-w-md text-sm leading-7 text-white/70">
                Sign in with Discord to access the community portal, members-only pages, and your protected dashboard.
              </p>
            </div>
          </div>
        </section>

        <section className="flex items-center justify-center px-2 py-4">
          <AuthForm mode="login" />
        </section>
      </div>
    </main>
  );
}
