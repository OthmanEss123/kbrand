import Link from "next/link";
import { ArrowRight, Sparkles } from "lucide-react";

export function Navbar() {
  return (
    <header className="fixed left-0 right-0 top-0 z-50 border-b border-border/70 bg-background/90 backdrop-blur-xl">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <div className="flex items-center gap-8">
          <Link href="/" className="flex items-center gap-2 text-sm font-semibold">
            <span className="flex h-7 w-7 items-center justify-center rounded-md border border-border bg-surface text-foreground shadow-sm">
              <Sparkles className="h-4 w-4" />
            </span>
            Pilot Platform
          </Link>

          <nav className="hidden items-center gap-6 text-sm font-medium text-muted-foreground lg:flex">
            <Link href="#platform" className="transition-colors hover:text-foreground">
              Platform
            </Link>
            <Link href="#analytics" className="transition-colors hover:text-foreground">
              Analytics
            </Link>
            <Link href="#copilot" className="transition-colors hover:text-foreground">
              Copilot
            </Link>
            <Link href="#stack" className="transition-colors hover:text-foreground">
              Architecture
            </Link>
          </nav>
        </div>

        <div className="flex items-center gap-2 text-sm font-medium">
          <Link
            href="/dashboard"
            className="hidden rounded-md px-3 py-2 text-muted-foreground transition-colors hover:bg-muted hover:text-foreground sm:block"
          >
            Sign in
          </Link>
          <Link
            href="/dashboard"
            className="inline-flex items-center gap-2 rounded-md bg-primary px-4 py-2 text-primary-foreground shadow-sm transition-colors hover:bg-foreground/90"
          >
            Open dashboard
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </header>
  );
}
