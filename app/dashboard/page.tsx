import type { ReactNode } from "react";
import {
  AlertCircle,
  ArrowUp,
  BarChart3,
  Brain,
  CheckCircle2,
  CircleDollarSign,
  Database,
  Package,
  RefreshCw,
  Search,
  ShoppingCart,
  Zap,
} from "lucide-react";

const stats = [
  {
    label: "Revenue today",
    value: "$31,860",
    detail: "+18.2% vs yesterday",
    tone: "text-success",
    icon: <CircleDollarSign className="h-4 w-4" />,
  },
  {
    label: "Orders",
    value: "183",
    detail: "23 awaiting fulfillment",
    tone: "text-info",
    icon: <ShoppingCart className="h-4 w-4" />,
  },
  {
    label: "Ad spend",
    value: "$8,420",
    detail: "ROAS 4.8x",
    tone: "text-success",
    icon: <Zap className="h-4 w-4" />,
  },
  {
    label: "Low stock",
    value: "7",
    detail: "3 products urgent",
    tone: "text-warning",
    icon: <Package className="h-4 w-4" />,
  },
];

const briefings = [
  {
    title: "Campaign waste detected",
    text: "Generic Shoes spent 34% more today while conversion value dropped to 1.2x ROAS.",
    tag: "Google Ads",
    tone: "warning",
  },
  {
    title: "Inventory risk",
    text: "Hoodie Black M and Runner Pro 42 will hit low stock before the weekend demand spike.",
    tag: "Products",
    tone: "danger",
  },
  {
    title: "Retention opportunity",
    text: "VIP repeat buyers generated 41% of weekly revenue. A targeted loyalty offer is recommended.",
    tag: "Contacts",
    tone: "success",
  },
] as const;

const campaignRows = [
  ["Brand Search", "$1,240", "7.2x", "+12%", "Scale"],
  ["Generic Shoes", "$2,860", "1.2x", "-31%", "Review"],
  ["Retargeting", "$910", "6.4x", "+8%", "Keep"],
  ["Performance Max", "$3,410", "3.8x", "-6%", "Watch"],
];

const syncSources = [
  { name: "WooCommerce", detail: "Orders, products, contacts", status: "Synced 4 min ago", icon: ShoppingCart },
  { name: "Google Ads", detail: "Campaign spend and ROAS", status: "Sync running", icon: Zap },
  { name: "GA4", detail: "Sessions and attribution", status: "Synced 12 min ago", icon: BarChart3 },
  { name: "ClickHouse", detail: "Analytics warehouse", status: "Healthy", icon: Database },
];

const tasks = [
  "Pause or cap Generic Shoes until search terms are reviewed.",
  "Create a replenishment task for three low-stock SKUs.",
  "Export VIP repeat buyers to the next loyalty campaign.",
];

export default function DashboardPage() {
  return (
    <div className="min-h-full bg-background px-4 py-5 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <section className="grid gap-5 lg:grid-cols-[1fr_360px]">
          <div>
            <p className="text-sm font-medium text-muted-foreground">May 1, 2026</p>
            <div className="mt-2 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <h1 className="text-3xl font-semibold leading-tight sm:text-4xl">Good afternoon, Starox.</h1>
                <p className="mt-2 max-w-2xl text-sm leading-6 text-muted-foreground">
                  Your commerce, ads, analytics, and copilot signals are centralized for Starox Commerce.
                </p>
              </div>
              <button className="inline-flex h-10 items-center justify-center gap-2 rounded-md border border-border bg-surface px-4 text-sm font-semibold shadow-sm transition-colors hover:bg-muted">
                <RefreshCw className="h-4 w-4" />
                Sync data
              </button>
            </div>

            <div className="mt-5 overflow-hidden rounded-lg border border-border bg-surface shadow-sm">
              <div className="flex items-center gap-2 border-b border-border px-4 py-3 text-sm text-muted-foreground">
                <Search className="h-4 w-4" />
                Ask BRAND anything about revenue, ads, stock, customers, or anomalies
              </div>
              <div className="p-4">
                <textarea
                  className="min-h-24 w-full resize-none bg-transparent text-base outline-none placeholder:text-muted-foreground"
                  placeholder="Example: Which campaigns are wasting budget today?"
                />
                <div className="mt-3 flex items-center justify-between">
                  <span className="inline-flex items-center gap-2 rounded-full bg-accent px-3 py-1 text-xs font-semibold text-success">
                    <Brain className="h-3.5 w-3.5" />
                    Copilot ready
                  </span>
                  <button aria-label="Ask copilot" className="flex h-9 w-9 items-center justify-center rounded-md bg-primary text-primary-foreground transition-colors hover:bg-foreground/90">
                    <ArrowUp className="h-4 w-4" />
                  </button>
                </div>
              </div>
            </div>
          </div>

          <div className="rounded-lg border border-border bg-surface p-5 shadow-sm">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-semibold">Daily briefing</p>
                <p className="mt-1 text-xs text-muted-foreground">3 recommendations ready</p>
              </div>
              <span className="rounded-full bg-accent px-2.5 py-1 text-xs font-semibold text-success">Live</span>
            </div>
            <div className="mt-4 space-y-3">
              {briefings.map((item) => (
                <BriefingItem key={item.title} {...item} />
              ))}
            </div>
          </div>
        </section>

        <section className="mt-5 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {stats.map((item) => (
            <StatCard key={item.label} {...item} />
          ))}
        </section>

        <section id="analytics" className="mt-5 grid gap-5 xl:grid-cols-[1.35fr_0.65fr]">
          <div className="rounded-lg border border-border bg-surface p-5 shadow-sm">
            <div className="flex flex-col gap-3 border-b border-border pb-4 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <p className="text-sm font-semibold">Revenue, orders, and ad spend</p>
                <p className="mt-1 text-xs text-muted-foreground">Blended commerce performance across connected sources</p>
              </div>
              <div className="flex flex-wrap gap-2 text-xs font-semibold">
                <span className="rounded-full bg-accent px-2.5 py-1 text-success">Revenue</span>
                <span className="rounded-full bg-muted px-2.5 py-1 text-muted-foreground">Ad spend</span>
              </div>
            </div>
            <div className="mt-5 h-72">
              <RevenueChart />
            </div>
          </div>

          <div className="rounded-lg border border-border bg-surface p-5 shadow-sm">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-semibold">System health</p>
                <p className="mt-1 text-xs text-muted-foreground">Syncs and analytical stores</p>
              </div>
              <CheckCircle2 className="h-5 w-5 text-success" />
            </div>
            <div className="mt-5 space-y-3">
              {syncSources.map((source) => (
                <div key={source.name} className="rounded-md border border-border bg-background p-3">
                  <div className="flex items-start gap-3">
                    <div className="flex h-9 w-9 items-center justify-center rounded-md bg-accent text-accent-foreground">
                      <source.icon className="h-4 w-4" />
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className="text-sm font-semibold">{source.name}</p>
                      <p className="mt-0.5 text-xs text-muted-foreground">{source.detail}</p>
                      <p className="mt-2 text-xs font-semibold text-success">{source.status}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="mt-5 grid gap-5 xl:grid-cols-[1fr_360px]">
          <div id="alerts" className="rounded-lg border border-border bg-surface p-5 shadow-sm">
            <div className="flex flex-col gap-3 border-b border-border pb-4 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <p className="text-sm font-semibold">Campaign performance</p>
                <p className="mt-1 text-xs text-muted-foreground">Google Ads spend compared to conversion value</p>
              </div>
              <button className="inline-flex h-9 items-center justify-center rounded-md border border-border px-3 text-sm font-semibold transition-colors hover:bg-muted">
                View all
              </button>
            </div>

            <div className="mt-4 overflow-x-auto">
              <table className="w-full min-w-[640px] text-left text-sm">
                <thead className="text-xs uppercase text-muted-foreground">
                  <tr className="border-b border-border">
                    <th className="py-3 font-semibold">Campaign</th>
                    <th className="py-3 font-semibold">Spend</th>
                    <th className="py-3 font-semibold">ROAS</th>
                    <th className="py-3 font-semibold">Delta</th>
                    <th className="py-3 text-right font-semibold">Action</th>
                  </tr>
                </thead>
                <tbody>
                  {campaignRows.map(([name, spend, roas, delta, action]) => (
                    <tr key={name} className="border-b border-border last:border-0">
                      <td className="py-3 font-semibold">{name}</td>
                      <td className="py-3 text-muted-foreground">{spend}</td>
                      <td className="py-3 text-muted-foreground">{roas}</td>
                      <td className={delta.startsWith("-") ? "py-3 font-semibold text-danger" : "py-3 font-semibold text-success"}>
                        {delta}
                      </td>
                      <td className="py-3 text-right">
                        <span className="rounded-full border border-border px-2.5 py-1 text-xs font-semibold text-muted-foreground">
                          {action}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <div id="tasks" className="rounded-lg border border-border bg-surface p-5 shadow-sm">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-semibold">Action queue</p>
                <p className="mt-1 text-xs text-muted-foreground">Generated from today&apos;s briefing</p>
              </div>
              <AlertCircle className="h-5 w-5 text-warning" />
            </div>
            <div className="mt-5 space-y-3">
              {tasks.map((task, index) => (
                <label key={task} className="flex cursor-pointer items-start gap-3 rounded-md border border-border bg-background p-3 text-sm leading-6">
                  <input type="checkbox" className="mt-1 h-4 w-4 accent-black" defaultChecked={index === 2} />
                  <span className={index === 2 ? "text-muted-foreground line-through" : ""}>{task}</span>
                </label>
              ))}
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}

function StatCard({
  label,
  value,
  detail,
  tone,
  icon,
}: {
  label: string;
  value: string;
  detail: string;
  tone: string;
  icon: ReactNode;
}) {
  return (
    <div className="rounded-lg border border-border bg-surface p-4 shadow-sm">
      <div className="flex items-center justify-between">
        <p className="text-sm font-medium text-muted-foreground">{label}</p>
        <div className="flex h-8 w-8 items-center justify-center rounded-md bg-muted text-muted-foreground">{icon}</div>
      </div>
      <p className="mt-4 text-2xl font-semibold">{value}</p>
      <p className={`mt-1 text-xs font-semibold ${tone}`}>{detail}</p>
    </div>
  );
}

function BriefingItem({
  title,
  text,
  tag,
  tone,
}: {
  title: string;
  text: string;
  tag: string;
  tone: "warning" | "danger" | "success";
}) {
  const dot = {
    warning: "bg-warning",
    danger: "bg-danger",
    success: "bg-success",
  }[tone];

  return (
    <div className="rounded-md border border-border bg-background p-3">
      <div className="flex items-center gap-2">
        <span className={`h-2 w-2 rounded-full ${dot}`} />
        <p className="text-sm font-semibold">{title}</p>
      </div>
      <p className="mt-2 text-sm leading-6 text-muted-foreground">{text}</p>
      <p className="mt-3 text-xs font-semibold text-muted-foreground">{tag}</p>
    </div>
  );
}

function RevenueChart() {
  const bars = [42, 48, 46, 61, 58, 74, 68, 82, 78, 88, 81, 94, 86, 98];

  return (
    <div className="flex h-full items-end gap-2 rounded-md border border-border bg-background p-4">
      {bars.map((height, index) => (
        <div key={index} className="flex h-full flex-1 flex-col justify-end gap-1">
          <div className="rounded-sm bg-success/75" style={{ height: `${height}%` }} />
          <div className="rounded-sm bg-info/35" style={{ height: `${Math.max(10, height / 3)}%` }} />
        </div>
      ))}
    </div>
  );
}
