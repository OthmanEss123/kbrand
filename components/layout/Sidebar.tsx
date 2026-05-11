"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  BarChart2,
  Bell,
  BrainCircuit,
  CheckSquare,
  ChevronDown,
  CreditCard,
  Database,
  Home,
  LayoutTemplate,
  Package,
  Search,
  Settings,
  ShieldCheck,
  ShoppingCart,
  Users,
  Zap,
  type LucideIcon,
} from "lucide-react";
import { cn } from "@/lib/utils";

type NavItem = {
  name: string;
  href: string;
  icon: LucideIcon;
};

const mainNavigation: NavItem[] = [
  { name: "Overview", href: "/dashboard", icon: Home },
  { name: "Briefings", href: "/dashboard#briefings", icon: BrainCircuit },
  { name: "Alerts", href: "/dashboard#alerts", icon: Bell },
  { name: "Tasks", href: "/dashboard#tasks", icon: CheckSquare },
];

const dataNavigation: NavItem[] = [
  { name: "Orders", href: "/dashboard#orders", icon: ShoppingCart },
  { name: "Products", href: "/dashboard#products", icon: Package },
  { name: "Contacts", href: "/dashboard#contacts", icon: Users },
  { name: "Analytics", href: "/dashboard#analytics", icon: BarChart2 },
  { name: "Integrations", href: "/dashboard#integrations", icon: Zap },
];

const adminNavigation: NavItem[] = [
  { name: "Tenants", href: "/dashboard#tenants", icon: LayoutTemplate },
  { name: "Data warehouse", href: "/dashboard#warehouse", icon: Database },
  { name: "Billing", href: "/dashboard#billing", icon: CreditCard },
  { name: "Audit & health", href: "/dashboard#health", icon: ShieldCheck },
];

export function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className="hidden h-full w-[17rem] shrink-0 flex-col border-r border-border bg-sidebar px-3 py-3 md:flex">
      <Link
        href="/dashboard"
        className="mb-4 flex items-center gap-3 rounded-lg border border-border bg-surface p-2 shadow-sm transition-colors hover:bg-muted"
      >
        <div className="flex h-9 w-9 items-center justify-center rounded-md bg-foreground text-sm font-semibold text-background">
          S
        </div>
        <div className="min-w-0 flex-1">
          <p className="truncate text-sm font-semibold">Starox Commerce</p>
          <p className="truncate text-xs text-muted-foreground">Growth workspace</p>
        </div>
        <ChevronDown className="h-4 w-4 text-muted-foreground" />
      </Link>

      <button className="mb-5 flex h-9 items-center gap-2 rounded-md border border-border bg-background px-3 text-sm text-muted-foreground shadow-sm transition-colors hover:bg-muted hover:text-foreground">
        <Search className="h-4 w-4" />
        <span className="flex-1 text-left">Search or ask</span>
        <span className="rounded border border-border bg-surface px-1.5 py-0.5 text-[10px] font-semibold">CTRL K</span>
      </button>

      <nav className="flex-1 overflow-y-auto pb-3">
        <SidebarGroup items={mainNavigation} pathname={pathname} />
        <SidebarSection title="Commerce data" items={dataNavigation} pathname={pathname} />
        <SidebarSection title="Operations" items={adminNavigation} pathname={pathname} />
      </nav>

      <div className="border-t border-border pt-3">
        <Link
          href="/"
          className="mb-1 flex items-center gap-3 rounded-md px-2.5 py-2 text-sm font-medium text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
        >
          <Home className="h-4 w-4" />
          Marketing site
        </Link>
        <Link
          href="/dashboard#settings"
          className="flex items-center gap-3 rounded-md px-2.5 py-2 text-sm font-medium text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
        >
          <Settings className="h-4 w-4" />
          Settings
        </Link>
      </div>
    </aside>
  );
}

function SidebarSection({
  title,
  items,
  pathname,
}: {
  title: string;
  items: NavItem[];
  pathname: string;
}) {
  return (
    <div className="mt-6">
      <p className="mb-2 px-2 text-xs font-semibold uppercase text-muted-foreground">{title}</p>
      <SidebarGroup items={items} pathname={pathname} />
    </div>
  );
}

function SidebarGroup({
  items,
  pathname,
}: {
  items: NavItem[];
  pathname: string;
}) {
  return (
    <div className="space-y-1">
      {items.map((item) => {
        const current = item.href === "/dashboard" ? pathname === "/dashboard" : false;

        return (
          <Link
            key={item.name}
            href={item.href}
            className={cn(
              "flex items-center gap-3 rounded-md px-2.5 py-2 text-sm font-medium transition-colors",
              current ? "bg-muted text-foreground" : "text-muted-foreground hover:bg-muted hover:text-foreground",
            )}
          >
            <item.icon className="h-4 w-4" />
            {item.name}
          </Link>
        );
      })}
    </div>
  );
}
