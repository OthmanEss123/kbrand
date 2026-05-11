import { Bell, HelpCircle, RefreshCw, Search, ShieldCheck, Sparkles } from "lucide-react";
import Link from "next/link";

export function Topbar() {
  return (
    <header className="flex h-14 shrink-0 items-center justify-between border-b border-border bg-background/90 px-3 backdrop-blur-xl sm:px-5">
      <div className="flex min-w-0 items-center gap-3">
        <Link href="/" className="flex items-center gap-2 md:hidden">
          <span className="flex h-8 w-8 items-center justify-center rounded-md border border-border bg-surface">
            <Sparkles className="h-4 w-4" />
          </span>
          <span className="text-sm font-semibold">Pilot</span>
        </Link>
        <div className="hidden items-center gap-2 text-sm text-muted-foreground sm:flex">
          <span>Dashboard</span>
          <span>/</span>
          <span className="font-medium text-foreground">Commerce cockpit</span>
        </div>
        <span className="hidden items-center gap-1.5 rounded-full bg-accent px-2.5 py-1 text-xs font-semibold text-success lg:inline-flex">
          <ShieldCheck className="h-3.5 w-3.5" />
          Tenant isolated
        </span>
      </div>

      <div className="hidden h-9 w-full max-w-md items-center gap-2 rounded-md border border-border bg-surface px-3 text-sm text-muted-foreground shadow-sm lg:flex">
        <Search className="h-4 w-4" />
        <span className="flex-1">Search orders, customers, products...</span>
        <span className="rounded border border-border bg-background px-1.5 py-0.5 text-[10px] font-semibold">CTRL K</span>
      </div>

      <div className="flex items-center gap-1.5">
        <button className="hidden h-9 items-center gap-2 rounded-md border border-border bg-surface px-3 text-sm font-semibold shadow-sm transition-colors hover:bg-muted sm:inline-flex">
          <RefreshCw className="h-4 w-4" />
          Sync now
        </button>
        <button aria-label="Help" className="flex h-9 w-9 items-center justify-center rounded-md text-muted-foreground transition-colors hover:bg-muted hover:text-foreground">
          <HelpCircle className="h-4 w-4" />
        </button>
        <button aria-label="Notifications" className="flex h-9 w-9 items-center justify-center rounded-md text-muted-foreground transition-colors hover:bg-muted hover:text-foreground">
          <Bell className="h-4 w-4" />
        </button>
        <div className="ml-1 flex h-9 w-9 items-center justify-center rounded-md bg-foreground text-sm font-semibold text-background">
          S
        </div>
      </div>
    </header>
  );
}
