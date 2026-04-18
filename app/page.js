import Link from "next/link";
import { buttonVariants } from "@/components/ui/button";
import { Logo } from "@/components/ui/logo";
import { getSession } from "@/lib/auth/session";
import { getDiscordStats } from "@/lib/data/discord";

export default async function HomePage() {
  const session = await getSession();
  const { total, online } = await getDiscordStats();

  return (
    <main className="relative min-h-screen overflow-hidden">
      <div className="grid-overlay absolute inset-0 opacity-40" />

      <div className="relative mx-auto flex min-h-screen max-w-7xl flex-col px-6 py-6 sm:px-8 lg:px-10">
        <header className="flex items-center justify-center rounded-[2rem] border border-white/20 bg-white/5 px-5 py-4 shadow-2xl backdrop-blur-md">
          <Logo />
        </header>

        <section className="flex flex-1 flex-col items-center justify-center py-20 text-center">
          <div className="grid max-w-5xl gap-10">
            <div className="flex flex-wrap justify-center gap-4">
              <div className="flex items-center gap-2 rounded-full border border-white/10 bg-black/20 px-4 py-2 backdrop-blur-sm">
                <div className="h-2 w-2 animate-pulse rounded-full bg-green-500 shadow-[0_0_8px_rgba(34,197,94,0.8)]" />
                <span className="text-sm font-medium tracking-wide text-white/90">
                  {online.toLocaleString()} ONLINE
                </span>
              </div>
              <div className="flex items-center gap-2 rounded-full border border-white/10 bg-black/20 px-4 py-2 backdrop-blur-sm">
                <div className="h-2 w-2 rounded-full bg-white/40" />
                <span className="text-sm font-medium tracking-wide text-white/90">
                  {total.toLocaleString()} MEMBERS
                </span>
              </div>
            </div>

            <div className="grid gap-6">
              <h1 className="text-balance text-7xl font-bold tracking-tighter text-white sm:text-8xl lg:text-9xl">
                DWASSA X
              </h1>
              <p className="mx-auto max-w-2xl text-lg font-medium leading-relaxed text-white/70 sm:text-xl">
                The #1 Moroccan Discord Dwassa
              </p>
            </div>

            <div className="flex flex-col items-center justify-center gap-6 sm:flex-row">
              <a
                className="flex h-20 w-full items-center justify-center gap-4 rounded-[2rem] border-2 border-white/20 bg-white/5 px-10 text-2xl font-bold text-white backdrop-blur-md transition-all hover:bg-white/10 sm:w-auto"
                href="/vip"
              >
                Unlock VIP
              </a>
              <a
                className="flex h-20 w-full items-center justify-center gap-4 rounded-[2rem] border-2 border-white/20 bg-white/5 px-10 text-2xl font-bold text-white backdrop-blur-md transition-all hover:bg-white/10 sm:w-auto"
                href="https://discord.gg/dwasa"
                target="_blank"
              >
                Join Discord
              </a>
            </div>
          </div>
        </section>

        <footer className="mt-auto py-8 text-center text-sm font-medium uppercase tracking-[0.3em] text-white/30">
          Powered by aTom x Dwassa X &copy; 2026
        </footer>
      </div>
    </main>
  );
}
