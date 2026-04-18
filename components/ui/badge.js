import { cn } from "@/lib/utils";

const toneClasses = {
  neutral: "bg-slate-900/5 text-slate-700",
  success: "bg-teal-700/10 text-teal-800",
  warning: "bg-orange-500/10 text-orange-700",
  owner: "bg-yellow-400 text-slate-950 shadow-sm shadow-yellow-500/20"
};

export function Badge({ children, className, tone = "neutral" }) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full px-3 py-1 text-xs font-semibold uppercase tracking-[0.18em]",
        toneClasses[tone],
        className
      )}
    >
      {children}
    </span>
  );
}
