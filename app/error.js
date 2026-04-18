"use client";

import { useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardDescription, CardTitle } from "@/components/ui/card";

export default function GlobalError({ error, reset }) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <html lang="en">
      <body className="flex min-h-screen items-center justify-center px-6 py-10">
        <Card className="w-full max-w-xl rounded-[2.25rem] p-8 text-center">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-slate-500">
            Something failed
          </p>
          <CardTitle className="mt-4 text-3xl">Unexpected application error</CardTitle>
          <CardDescription className="mt-3">
            A runtime failure interrupted the request. Reset the boundary and try again.
          </CardDescription>
          <Button className="mt-8" onClick={reset}>
            Try again
          </Button>
        </Card>
      </body>
    </html>
  );
}
