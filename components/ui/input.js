import { cn } from "@/lib/utils";

export function Input({ className, error, hint, label, ...props }) {
  const fieldId = props.id || props.name;

  return (
    <label className="grid gap-2" htmlFor={fieldId}>
      <span className="text-sm font-semibold text-slate-800">{label}</span>
      <input
        className={cn(
          "h-12 rounded-2xl border border-slate-300 bg-white px-4 text-sm text-slate-950 outline-none transition placeholder:text-slate-400 focus:border-teal-700 focus:ring-4 focus:ring-teal-700/10",
          error && "border-rose-400 focus:border-rose-500 focus:ring-rose-500/10",
          className
        )}
        id={fieldId}
        {...props}
      />
      {error ? (
        <span className="text-sm text-rose-600">{error}</span>
      ) : hint ? (
        <span className="text-sm text-slate-500">{hint}</span>
      ) : null}
    </label>
  );
}
