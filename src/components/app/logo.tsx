export function Logo() {
  return (
    <div className="flex items-center gap-2">
      <div className="h-9 w-9 rounded-2xl bg-gradient-to-br from-violet-500 to-emerald-400" />
      <div className="leading-tight">
        <div className="text-sm font-semibold tracking-tight text-white">InvoiceFlow</div>
        <div className="text-xs text-white/60">College Full‑Stack Project</div>
      </div>
    </div>
  );
}

