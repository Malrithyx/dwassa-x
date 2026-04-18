import Link from "next/link";
import { APP_NAME } from "@/lib/site";
import { cn } from "@/lib/utils";

export function Logo({ className, href = "/" }) {
  return (
    <Link className={cn("inline-flex items-center gap-3", className)} href={href}>
      <img
        alt="Dwassa X"
        className="h-11 w-11 rounded-2xl object-cover shadow-lg shadow-teal-900/20"
        src="https://media.discordapp.net/attachments/1492329507594571787/1494462024854278306/dwassa_custom.jpg?ex=69e35a78&is=69e208f8&hm=76179c8b26786b60d8711d39d56fb4903de90bc9235ff46bd3f35f02913ce5de&=&format=webp&width=1321&height=898"
      />
      <span className="grid">
        <span className="font-display text-sm font-semibold uppercase tracking-[0.24em] text-white/60">
          Discord Community
        </span>
        <span className="font-display text-lg font-semibold tracking-tight text-white">
          {APP_NAME}
        </span>
      </span>
    </Link>
  );
}
