import Link from "next/link";
import { buttonVariants } from "@/components/ui/button";
import { Card, CardDescription, CardTitle } from "@/components/ui/card";

export default function NotFoundPage() {
  return (
    <main className="flex min-h-screen items-center justify-center px-6 py-10">
      <Card className="w-full max-w-2xl rounded-[2.5rem] p-8 text-center sm:p-10">
        <p className="text-sm font-semibold uppercase tracking-[0.2em] text-slate-500">
          404
        </p>
        <CardTitle className="mt-4 text-4xl">Page not found</CardTitle>
        <CardDescription className="mt-3">
          The requested route does not exist or is no longer available.
        </CardDescription>
        <div className="mt-8 flex justify-center">
          <Link className={buttonVariants()} href="/">
            Return home
          </Link>
        </div>
      </Card>
    </main>
  );
}
