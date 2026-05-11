"use client";

import Link from "next/link";
import { useState } from "react";
import { AnimatePresence, LayoutGroup, motion } from "framer-motion";
import {
  ArrowRight,
  BarChart3,
  Bell,
  Brain,
  ChevronDown,
  CheckCircle2,
  CircleDollarSign,
  Clock3,
  Database,
  HelpCircle,
  Home,
  LineChart,
  LockKeyhole,
  Mail,
  Megaphone,
  Package,
  Plug,
  RefreshCw,
  Search,
  Settings,
  ShieldCheck,
  ShoppingCart,
  Sparkles,
  TrendingUp,
  Users,
  Workflow,
  Zap,
} from "lucide-react";

const tabs = ["Ask Pilot", "Data model", "Workflows", "Reporting"];

const navItems = [
  { label: "Platform", href: "#platform" },
  { label: "Resources", href: "#resources" },
  { label: "Customers", href: "#customers" },
  { label: "Pricing", href: "#pricing" },
  { label: "Contact", href: "#contact" },
];

const sidebarItems = [
  { label: "Home", icon: Home, active: true },
  { label: "Notifications", icon: Bell },
  { label: "Tasks", icon: Clock3 },
  { label: "Contacts", icon: Users },
  { label: "Orders", icon: ShoppingCart },
  { label: "Products", icon: Package },
  { label: "Analytics", icon: BarChart3 },
  { label: "Automations", icon: Workflow },
];

const favorites = ["Low stock alerts", "Google Ads waste", "VIP customers"];

const records = [
  { name: "Revenue", value: "$31,860", muted: false },
  { name: "Orders", value: "183", muted: false },
  { name: "ROAS", value: "4.8x", muted: false },
  { name: "Sessions", value: "92k", muted: true },
];

const briefingRows = [
  { dot: "bg-warning", title: "Generic Shoes campaign", time: "Review now", faded: true },
  { dot: "bg-muted-foreground/30", title: "Hoodie Black M low stock", time: "Today", faded: true },
  { dot: "bg-success", title: "VIP segment opportunity", time: "2:30 PM", faded: false },
];

const platformFeatures = [
  {
    title: "Automate everything",
    text: "Trigger alerts, sync jobs, inventory tasks, and campaign reviews without leaving the workspace.",
    icon: Workflow,
    action: "Explore workflows",
  },
  {
    title: "Deploy AI",
    text: "Ask Pilot to explain revenue, detect anomalies, score customers, and prepare daily business actions.",
    icon: Brain,
    action: "Explore copilot",
  },
  {
    title: "Connect any data",
    text: "Unify WooCommerce, Google Ads, GA4, Stripe, PostgreSQL, ClickHouse, and internal business objects.",
    icon: Plug,
    action: "Explore integrations",
  },
  {
    title: "Powerful reporting",
    text: "Visualize revenue, spend, ROAS, MER, sessions, stock risk, and product performance in real time.",
    icon: LineChart,
    action: "Explore analytics",
  },
];

const modelObjects = [
  { name: "Tenant", type: "Core", fields: ["Name", "Plan", "Region", "7 More Attributes"] },
  { name: "Order", type: "Commerce", fields: ["Order ID", "Customer", "Revenue", "12 More Attributes"] },
  { name: "Product", type: "Catalog", fields: ["SKU", "Stock", "Margin", "6 More Attributes"] },
  { name: "Campaign", type: "Marketing", fields: ["Spend", "ROAS", "Status", "9 More Attributes"] },
  { name: "Session", type: "Analytics", fields: ["Source", "Medium", "Events", "5 More Attributes"] },
  { name: "Briefing", type: "AI", fields: ["Summary", "Priority", "Owner", "4 More Attributes"] },
];

const syncEvents = ["WooCommerce orders", "Google Ads spend", "GA4 sessions", "ClickHouse metrics"];

const scaleStats = [
  ["10M+", "Commerce records"],
  ["99.9%", "Sync uptime"],
  ["<50ms", "Metric queries"],
  ["24/7", "Tenant monitoring"],
];

const contactNeeds = ["Get more customers", "Improve ROAS", "Automate reporting", "Connect my store"];
const revenueRanges = ["Under $20k/mo", "$20k-$100k/mo", "$100k+/mo"];
const timelineOptions = ["This week", "This month", "Just exploring"];

const easeOutExpo = [0.22, 1, 0.36, 1] as const;

const reveal = {
  hidden: { opacity: 0, y: 28 },
  visible: { opacity: 1, y: 0 },
};

const fadeScale = {
  hidden: { opacity: 0, scale: 0.96, y: 18 },
  visible: { opacity: 1, scale: 1, y: 0 },
};

const stagger = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.08,
      delayChildren: 0.05,
    },
  },
};

const panelTransition = {
  duration: 0.55,
  ease: easeOutExpo,
};

export default function HomePage() {
  const [activeTab, setActiveTab] = useState(tabs[0]);

  return (
    <main className="landing-light min-h-screen w-full overflow-hidden bg-background text-foreground">
      <section className="relative min-h-screen">
        <motion.div
          initial={{ y: -36, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.55, ease: easeOutExpo }}
          className="flex h-9 items-center justify-center bg-black px-4 text-center text-sm font-semibold text-white"
        >
          Ask more from commerce data. Pilot Platform.
          <motion.span animate={{ x: [0, 4, 0] }} transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut" }}>
            <ArrowRight className="ml-2 h-4 w-4" />
          </motion.span>
        </motion.div>

        <motion.header
          initial={{ y: -18, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.08, duration: 0.55, ease: easeOutExpo }}
          className="border-b border-border bg-surface"
        >
          <div className="mx-auto flex h-20 max-w-6xl items-center justify-between px-5">
            <motion.div whileHover={{ y: -1 }} whileTap={{ scale: 0.98 }}>
              <Link href="/" className="flex items-center gap-2 text-[28px] font-semibold tracking-tight">
              <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-foreground text-background">
                <Sparkles className="h-5 w-5" />
              </span>
              Pilot
              </Link>
            </motion.div>

            <nav className="hidden items-center gap-9 text-sm font-semibold text-muted-foreground md:flex">
              {navItems.map((item, index) => (
                <motion.a
                  key={item.label}
                  href={item.href}
                  whileHover={{ y: -2, color: "#111111" }}
                  className="inline-flex items-center gap-1.5 transition-colors hover:text-foreground"
                >
                  {item.label}
                  {index < 2 ? <ChevronDown className="h-3.5 w-3.5" /> : null}
                </motion.a>
              ))}
            </nav>

            <div className="flex items-center gap-2 text-sm font-semibold">
              <motion.div whileHover={{ y: -2 }} whileTap={{ scale: 0.98 }}>
                <Link
                  href="/dashboard"
                  className="hidden h-10 items-center rounded-lg border border-border bg-surface px-4 shadow-sm transition-colors hover:bg-muted sm:inline-flex"
                >
                  Sign in
                </Link>
              </motion.div>
              <motion.div whileHover={{ y: -2 }} whileTap={{ scale: 0.98 }}>
                <Link
                  href="#contact"
                  className="inline-flex h-10 items-center rounded-lg bg-foreground px-4 text-background shadow-sm transition-colors hover:bg-foreground/90"
                >
                  Get clients
                </Link>
              </motion.div>
            </div>
          </div>
        </motion.header>

        <div className="relative border-b border-border">
          <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,var(--border)_1px,transparent_1px),linear-gradient(to_bottom,var(--border)_1px,transparent_1px)] bg-[size:290px_148px] opacity-40" />

          <div className="relative mx-auto max-w-6xl px-5 pb-16 pt-9">
            <motion.div
              variants={stagger}
              initial="hidden"
              animate="visible"
              className="mx-auto max-w-3xl text-center"
            >
              <motion.p variants={reveal} transition={panelTransition} className="text-xs font-semibold uppercase text-muted-foreground">
                Introducing Pilot Platform
              </motion.p>
              <motion.h1
                variants={reveal}
                transition={{ ...panelTransition, delay: 0.05 }}
                className="mt-5 text-[44px] font-semibold leading-[0.98] tracking-tight sm:text-[72px]"
              >
                Commerce intelligence magic.
              </motion.h1>
              <motion.p
                variants={reveal}
                transition={{ ...panelTransition, delay: 0.1 }}
                className="mx-auto mt-5 max-w-xl text-base leading-7 text-muted-foreground"
              >
                Connect WooCommerce, Google Ads, and GA4. Centralize orders, customers, products, campaigns, sessions,
                and metrics in one intelligent SaaS command center.
              </motion.p>

              <motion.div variants={reveal} transition={{ ...panelTransition, delay: 0.15 }} className="mt-6 flex items-center justify-center">
                <Link
                  href="#contact"
                  className="inline-flex h-9 items-center gap-2 rounded-lg bg-foreground px-4 text-sm font-semibold text-background shadow-sm transition-all hover:-translate-y-0.5 hover:bg-foreground/90"
                >
                  Request a growth audit
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </motion.div>
            </motion.div>
          </div>
        </div>

        <div className="relative">
          <div className="pointer-events-none absolute inset-x-0 top-0 h-64 bg-[linear-gradient(to_right,var(--border)_1px,transparent_1px),linear-gradient(to_bottom,var(--border)_1px,transparent_1px)] bg-[size:290px_148px] opacity-35" />

          <div className="relative mx-auto max-w-[1360px] px-5">
            <LayoutGroup>
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={panelTransition}
              className="grid border-x border-b border-border bg-surface/80 md:grid-cols-4"
            >
              {tabs.map((tab, index) => (
                <motion.button
                  key={tab}
                  type="button"
                  aria-pressed={activeTab === tab}
                  onClick={() => setActiveTab(tab)}
                  whileHover={{ backgroundColor: "#eef1ef" }}
                  whileTap={{ scale: 0.99 }}
                  className={`relative h-16 border-border text-sm font-semibold transition-all ${
                    index !== tabs.length - 1 ? "md:border-r" : ""
                  } ${activeTab === tab ? "bg-surface text-foreground" : "text-muted-foreground"}`}
                >
                  {tab}
                  {activeTab === tab ? (
                    <motion.span
                      layoutId="active-tab-line"
                      transition={{ type: "spring", stiffness: 420, damping: 34 }}
                      className="absolute inset-x-8 bottom-0 h-0.5 rounded-full bg-foreground"
                    />
                  ) : null}
                </motion.button>
              ))}
            </motion.div>
            </LayoutGroup>

            <ProductMockup activeTab={activeTab} />
          </div>
        </div>
      </section>

      <PlatformSection />
      <DataModelSection />
      <BuildFastSection />
      <ScaleSection />
      <ContactSection />
      <Footer />
    </main>
  );
}

function ProductMockup({ activeTab }: { activeTab: string }) {
  const [selectedPrompt, setSelectedPrompt] = useState("How much revenue did the store generate today?");

  return (
    <div className="mx-auto mt-8 max-w-[1280px]">
      <motion.div
        initial={{ opacity: 0, y: 42, scale: 0.97 }}
        whileInView={{ opacity: 1, y: 0, scale: 1 }}
        animate={{ y: [0, -8, 0] }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{
          opacity: { duration: 0.72, ease: easeOutExpo },
          scale: { duration: 0.72, ease: easeOutExpo },
          y: { duration: 7, repeat: Infinity, ease: "easeInOut" },
        }}
        className="rounded-[18px] border border-border bg-surface p-2 shadow-[0_26px_95px_rgba(17,17,17,0.14)]"
      >
        <div className="overflow-hidden rounded-xl border border-border bg-background">
          <div className="grid min-h-[620px] md:grid-cols-[292px_1fr]">
          <motion.aside
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, ease: easeOutExpo }}
            className="hidden border-r border-border bg-sidebar px-4 py-4 md:block"
          >
            <div className="mb-5 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-foreground text-sm font-semibold text-background">
                  S
                </div>
                <button className="inline-flex items-center gap-1 text-sm font-semibold">
                  Starox Store
                  <ChevronDown className="h-3.5 w-3.5 text-muted-foreground" />
                </button>
              </div>
              <div className="h-4 w-4 rounded border border-border" />
            </div>

            <div className="mb-3 grid grid-cols-[1fr_auto] gap-2">
              <button className="flex h-8 items-center gap-2 rounded-md border border-border bg-surface px-2 text-xs font-semibold shadow-sm">
                <Sparkles className="h-3.5 w-3.5" />
                Quick Actions
              </button>
              <button className="flex h-8 w-8 items-center justify-center rounded-md border border-border bg-surface shadow-sm">
                <Search className="h-3.5 w-3.5" />
              </button>
            </div>

            <nav className="space-y-1">
              {sidebarItems.map((item, index) => (
                <motion.div
                  key={item.label}
                  initial={{ opacity: 0, x: -10 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.035, duration: 0.32 }}
                  whileHover={{ x: 4 }}
                  className={`flex h-8 items-center gap-2 rounded-md px-2 text-sm ${
                    item.active ? "bg-muted font-semibold text-foreground" : "text-muted-foreground"
                  }`}
                >
                  <item.icon className="h-3.5 w-3.5" />
                  {item.label}
                </motion.div>
              ))}
            </nav>

            <div className="mt-5">
              <p className="mb-2 px-2 text-xs font-semibold text-muted-foreground">Favorites</p>
              <div className="space-y-1">
                {favorites.map((item) => (
                  <motion.div key={item} whileHover={{ x: 4 }} className="flex h-8 items-center gap-2 rounded-md px-2 text-sm text-muted-foreground">
                    <Zap className="h-3.5 w-3.5" />
                    {item}
                  </motion.div>
                ))}
              </div>
            </div>

            <div className="mt-5">
              <p className="mb-2 px-2 text-xs font-semibold text-muted-foreground">Reports</p>
              <div className="grid gap-1">
                {records.map((item) => (
                  <div
                    key={item.name}
                    className={`flex h-8 items-center justify-between rounded-md px-2 text-sm ${
                      item.muted ? "text-muted-foreground/35" : "text-muted-foreground"
                    }`}
                  >
                    <span>{item.name}</span>
                    <span className="text-xs">{item.value}</span>
                  </div>
                ))}
              </div>
            </div>
            </motion.aside>

            <section className="bg-surface">
            <div className="flex h-14 items-center justify-between border-b border-border px-5">
              <div className="flex items-center gap-2 text-sm font-semibold">
                <Home className="h-4 w-4 text-muted-foreground" />
                Home
              </div>
              <div className="flex items-center gap-5 text-sm text-muted-foreground">
                <span className="hidden items-center gap-1.5 sm:inline-flex">
                  <Settings className="h-4 w-4" />
                  Configure
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <HelpCircle className="h-4 w-4" />
                  Help
                </span>
              </div>
            </div>

            <AnimatePresence mode="wait">
              <motion.div
                key={activeTab}
                initial={{ opacity: 0, y: 18, filter: "blur(6px)" }}
                animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                exit={{ opacity: 0, y: -14, filter: "blur(6px)" }}
                transition={{ duration: 0.36, ease: easeOutExpo }}
              >
                <MockupContent activeTab={activeTab} selectedPrompt={selectedPrompt} onPromptChange={setSelectedPrompt} />
              </motion.div>
            </AnimatePresence>
            </section>
          </div>
        </div>
      </motion.div>
      <div className="mx-auto hidden h-8 w-[46%] rounded-b-[28px] border-x border-b border-border bg-surface shadow-[0_20px_50px_rgba(17,17,17,0.08)] lg:block" />
    </div>
  );
}

function MockupContent({
  activeTab,
  selectedPrompt,
  onPromptChange,
}: {
  activeTab: string;
  selectedPrompt: string;
  onPromptChange: (prompt: string) => void;
}) {
  if (activeTab === "Data model") {
    return (
      <div className="animate-fade-up px-5 py-8 lg:px-10">
        <div className="mb-6 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-xs font-semibold uppercase text-muted-foreground">Tenant data model</p>
            <h2 className="mt-2 text-2xl font-semibold">Every commerce object connected.</h2>
          </div>
          <span className="rounded-full bg-accent px-3 py-1 text-xs font-semibold text-success">Live schema</span>
        </div>

        <div className="relative grid gap-3 lg:grid-cols-3">
          {modelObjects.slice(0, 6).map((object, index) => (
            <div
              key={object.name}
              className="interactive-card rounded-xl border border-border bg-background p-4"
              style={{ animationDelay: `${index * 70}ms` }}
            >
              <div className="mb-4 flex items-center justify-between">
                <div>
                  <p className="font-semibold">{object.name}</p>
                  <p className="mt-1 text-xs text-muted-foreground">{object.type}</p>
                </div>
                <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-muted text-xs font-semibold">
                  {index + 1}
                </span>
              </div>
              <div className="grid gap-2">
                {object.fields.slice(0, 3).map((field) => (
                  <div key={field} className="rounded-md border border-border bg-surface px-3 py-2 text-xs text-muted-foreground">
                    {field}
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        <div className="mt-5 rounded-xl border border-border bg-background p-4">
          <div className="h-2 rounded-full bg-muted">
            <div className="animate-shimmer-line h-2 rounded-full bg-foreground/10" />
          </div>
          <p className="mt-3 text-sm text-muted-foreground">
            Tenant ID links orders, products, contacts, campaigns, sessions, and AI briefings without mixing customer data.
          </p>
        </div>
      </div>
    );
  }

  if (activeTab === "Workflows") {
    const workflowSteps = [
      ["Trigger", "Stock drops below threshold", Package],
      ["Condition", "Product margin is healthy", BarChart3],
      ["Action", "Create replenishment task", CheckCircle2],
      ["Copilot", "Explain impact to the merchant", Brain],
    ];

    return (
      <div className="animate-fade-up px-5 py-8 lg:px-10">
        <div className="mb-6">
          <p className="text-xs font-semibold uppercase text-muted-foreground">Automation engine</p>
          <h2 className="mt-2 text-2xl font-semibold">Workflows that move by themselves.</h2>
        </div>

        <div className="grid gap-3">
          {workflowSteps.map(([label, text, Icon], index) => (
            <div key={label as string} className="interactive-card grid grid-cols-[auto_1fr_auto] items-center gap-4 rounded-xl border border-border bg-background p-4">
              <div className="animate-soft-pulse flex h-10 w-10 items-center justify-center rounded-xl bg-accent text-accent-foreground">
                <Icon className="h-5 w-5" />
              </div>
              <div>
                <p className="text-xs font-semibold uppercase text-muted-foreground">{label as string}</p>
                <p className="mt-1 text-sm font-semibold">{text as string}</p>
              </div>
              <span className="text-xs font-semibold text-muted-foreground">0{index + 1}</span>
            </div>
          ))}
        </div>

        <div className="mt-5 grid gap-3 sm:grid-cols-3">
          {["Slack alert", "BullMQ job", "Daily briefing"].map((item) => (
            <button key={item} className="rounded-xl border border-border bg-surface p-4 text-left text-sm font-semibold transition-all hover:-translate-y-1 hover:bg-muted">
              {item}
            </button>
          ))}
        </div>
      </div>
    );
  }

  if (activeTab === "Reporting") {
    return (
      <div className="animate-fade-up px-5 py-8 lg:px-10">
        <div className="mb-6 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-xs font-semibold uppercase text-muted-foreground">Revenue intelligence</p>
            <h2 className="mt-2 text-2xl font-semibold">$31,860 today</h2>
          </div>
          <span className="rounded-full bg-accent px-3 py-1 text-xs font-semibold text-success">+18.2%</span>
        </div>

        <div className="grid gap-3 sm:grid-cols-3">
          <Metric icon={<CircleDollarSign className="h-4 w-4" />} label="Revenue" value="$31.8k" />
          <Metric icon={<ShoppingCart className="h-4 w-4" />} label="Orders" value="183" />
          <Metric icon={<BarChart3 className="h-4 w-4" />} label="ROAS" value="4.8x" />
        </div>

        <div className="mt-5 rounded-xl border border-border bg-background p-5">
          <div className="mb-5 flex gap-2 text-xs font-semibold text-muted-foreground">
            {["7D", "30D", "3M", "6M", "12M"].map((range, index) => (
              <button key={range} className={`rounded-md px-2 py-1 transition-colors hover:bg-muted ${index === 1 ? "bg-muted text-foreground" : ""}`}>
                {range}
              </button>
            ))}
          </div>
          <div className="flex h-64 items-end gap-2">
            {[42, 56, 49, 72, 66, 84, 78, 92, 74, 88, 96, 82].map((height, index) => (
              <div key={index} className="flex flex-1 flex-col justify-end gap-1">
                <div
                  className="animate-bar-grow rounded-t-md bg-foreground/75"
                  style={{ height: `${height}%`, animationDelay: `${index * 55}ms` }}
                />
                <div
                  className="animate-bar-grow rounded-t-md bg-info/35"
                  style={{ height: `${Math.max(12, height / 3)}%`, animationDelay: `${index * 45}ms` }}
                />
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  const promptOptions = [
    "How much revenue did the store generate today?",
    "Which Google Ads campaigns are wasting budget?",
    "Which products have low stock risk?",
  ];

  return (
    <div className="animate-fade-up mx-auto max-w-[760px] px-5 py-14">
      <h2 className="text-xl font-semibold">Good morning, Starox</h2>

      <div className="mt-5 rounded-xl border border-info/40 bg-background shadow-[0_12px_35px_rgba(37,99,235,0.12)] transition-all hover:-translate-y-1 hover:shadow-[0_18px_46px_rgba(37,99,235,0.18)]">
        <div className="min-h-[104px] px-5 py-4 text-sm">
          <span className="typing-caret text-foreground">{selectedPrompt}</span>
        </div>
        <div className="flex items-center justify-between px-4 pb-4">
          <div className="flex items-center gap-2 text-xs font-semibold text-muted-foreground">
            <Brain className="h-3.5 w-3.5 text-info" />
            Auto
          </div>
          <button className="animate-soft-pulse flex h-8 w-8 items-center justify-center rounded-lg bg-info text-white transition-transform hover:scale-105">
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>
      </div>

      <div className="mt-3 flex flex-wrap justify-center gap-2">
        {promptOptions.map((prompt, index) => (
          <Suggestion
            key={prompt}
            icon={index === 0 ? <Database className="h-3.5 w-3.5 text-info" /> : index === 1 ? <Mail className="h-3.5 w-3.5 text-danger" /> : <Package className="h-3.5 w-3.5 text-warning" />}
            label={index === 0 ? "Today revenue" : index === 1 ? "Ad waste" : "Stock risks"}
            onClick={() => onPromptChange(prompt)}
          />
        ))}
      </div>

      <div className="mt-8 grid gap-5 lg:grid-cols-[1fr_190px]">
        <div>
          <div className="mb-4 flex items-center justify-between">
            <p className="text-sm font-semibold text-muted-foreground">Briefings</p>
            <p className="text-xs text-muted-foreground">Today, May 1</p>
          </div>

          <div className="space-y-3">
            {briefingRows.map((row, index) => (
              <button
                key={row.title}
                className={`interactive-card grid w-full grid-cols-[auto_1fr_auto] items-center gap-3 rounded-lg p-2 text-left text-sm ${
                  row.faded ? "text-muted-foreground/45 line-through" : "text-foreground"
                }`}
                onClick={() => onPromptChange(index === 0 ? promptOptions[1] : index === 1 ? promptOptions[2] : promptOptions[0])}
              >
                <span className={`h-2 w-2 rounded-full ${row.dot}`} />
                <span className="font-medium">{row.title}</span>
                <span className="text-xs text-muted-foreground">{row.time}</span>
              </button>
            ))}
          </div>

          <div className="animate-fade-up mt-5 rounded-xl border border-border bg-background p-4">
            <div className="flex items-center gap-2">
              <span className="animate-soft-pulse h-2 w-2 rounded-full bg-success" />
              <p className="text-sm font-semibold">Pilot recommendation</p>
            </div>
            <p className="mt-2 text-sm leading-6 text-muted-foreground">
              Reduce spend on low-ROAS campaigns and restock your top product before the weekend spike.
            </p>
            <div className="mt-4 grid gap-2 text-xs text-muted-foreground">
              <span>Revenue: $31,860</span>
              <span>ROAS: 4.8x</span>
              <span>Low stock: 7 SKUs</span>
            </div>
          </div>
        </div>

        <div className="hidden rounded-xl border border-border bg-background p-4 lg:block">
          <p className="text-xs font-semibold uppercase text-muted-foreground">Live metrics</p>
          <div className="mt-4 space-y-4">
            <Metric icon={<CircleDollarSign className="h-4 w-4" />} label="Revenue" value="$31.8k" />
            <Metric icon={<ShoppingCart className="h-4 w-4" />} label="Orders" value="183" />
            <Metric icon={<BarChart3 className="h-4 w-4" />} label="ROAS" value="4.8x" />
          </div>
        </div>
      </div>
    </div>
  );
}

function Suggestion({ icon, label, onClick }: { icon: React.ReactNode; label: string; onClick?: () => void }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="inline-flex items-center gap-1.5 rounded-md border border-border bg-background px-3 py-1.5 text-xs font-semibold text-muted-foreground shadow-sm transition-all hover:-translate-y-0.5 hover:bg-muted hover:text-foreground"
    >
      {icon}
      {label}
    </button>
  );
}

function Metric({ icon, label, value }: { icon: React.ReactNode; label: string; value: string }) {
  return (
    <motion.div whileHover={{ y: -3, scale: 1.01 }} className="rounded-lg border border-border bg-surface p-3">
      <div className="flex items-center gap-2 text-muted-foreground">
        {icon}
        <span className="text-xs font-semibold">{label}</span>
      </div>
      <p className="mt-2 text-lg font-semibold">{value}</p>
    </motion.div>
  );
}

function PlatformSection() {
  return (
    <motion.section
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.16 }}
      variants={stagger}
      id="platform"
      className="border-t border-border bg-background px-5 py-28"
    >
      <div className="mx-auto max-w-6xl">
        <SectionTitle
          number="01"
          eyebrow="Powerful platform"
          title="E-commerce at full throttle."
          text="Execute the store operating plan with precision. Sync data, deploy AI, automate alerts, and build detailed reports in one platform."
        />

        <motion.div variants={stagger} className="mt-16 grid gap-5 lg:grid-cols-2">
          {platformFeatures.map((feature, index) => (
            <motion.article
              key={feature.title}
              variants={fadeScale}
              transition={panelTransition}
              whileHover={{ y: -6, boxShadow: "0 18px 48px rgba(17, 17, 17, 0.09)" }}
              className="rounded-2xl border border-border bg-surface p-5 shadow-sm"
            >
              <div className="mb-6 flex items-start justify-between">
                <motion.div whileHover={{ rotate: -6, scale: 1.05 }} className="flex h-10 w-10 items-center justify-center rounded-xl bg-muted">
                  <feature.icon className="h-5 w-5" />
                </motion.div>
                <span className="text-xs font-semibold text-muted-foreground">0{index + 1}</span>
              </div>
              <h3 className="text-xl font-semibold">{feature.title}</h3>
              <p className="mt-3 max-w-lg text-sm leading-6 text-muted-foreground">{feature.text}</p>
              <a href="#" className="mt-5 inline-flex items-center gap-2 text-sm font-semibold">
                {feature.action}
                <ArrowRight className="h-4 w-4" />
              </a>
              <FeatureVisual index={index} />
            </motion.article>
          ))}
        </motion.div>

        <TrialStrip />
      </div>
    </motion.section>
  );
}

function FeatureVisual({ index }: { index: number }) {
  if (index === 0) {
    return (
      <div className="mt-6 rounded-xl border border-border bg-background p-4">
        <div className="grid gap-3 text-sm">
          {["When stock drops below threshold", "Check product margin", "Create replenishment task"].map((item, itemIndex) => (
            <motion.div
              key={item}
              initial={{ opacity: 0, x: -12 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: itemIndex * 0.08, duration: 0.4 }}
              whileHover={{ x: 4 }}
              className="flex items-center gap-3 rounded-lg border border-border bg-surface p-3"
            >
              <span className="flex h-6 w-6 items-center justify-center rounded-full bg-muted text-xs font-semibold">
                {itemIndex + 1}
              </span>
              <span className="font-medium">{item}</span>
            </motion.div>
          ))}
        </div>
      </div>
    );
  }

  if (index === 1) {
    return (
      <div className="mt-6 rounded-xl border border-border bg-background p-4">
        <div className="space-y-3">
          <motion.div initial={{ opacity: 0, y: 10 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="rounded-lg bg-surface p-3 text-sm font-medium">
            Does this campaign waste budget?
          </motion.div>
          <motion.div initial={{ opacity: 0, y: 10 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.12 }} className="rounded-lg border border-info/30 bg-info/5 p-3 text-sm leading-6 text-muted-foreground">
            Yes. ROAS fell to 1.2x while spend rose 34%. Reduce bids and review search terms.
          </motion.div>
        </div>
      </div>
    );
  }

  if (index === 2) {
    return (
      <div className="mt-6 grid grid-cols-2 gap-3 rounded-xl border border-border bg-background p-4 sm:grid-cols-3">
        {["Woo", "Ads", "GA4", "Stripe", "SQL", "CH"].map((source, itemIndex) => (
          <motion.div
            key={source}
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: itemIndex * 0.04, duration: 0.35 }}
            whileHover={{ y: -3 }}
            className="rounded-lg border border-border bg-surface p-3 text-center text-sm font-semibold"
          >
            {source}
          </motion.div>
        ))}
      </div>
    );
  }

  return (
    <div className="mt-6 rounded-xl border border-border bg-background p-4">
      <div className="mb-4 flex gap-2 text-xs font-semibold text-muted-foreground">
        {["7D", "30D", "3M", "12M"].map((range, itemIndex) => (
          <span key={range} className={`rounded-md px-2 py-1 ${itemIndex === 1 ? "bg-muted text-foreground" : ""}`}>
            {range}
          </span>
        ))}
      </div>
      <div className="flex h-40 items-end gap-2">
        {[38, 56, 48, 72, 66, 84, 78, 92, 86].map((height, itemIndex) => (
          <motion.div
            key={itemIndex}
            initial={{ scaleY: 0.1 }}
            whileInView={{ scaleY: 1 }}
            viewport={{ once: true }}
            transition={{ delay: itemIndex * 0.035, duration: 0.5, ease: easeOutExpo }}
            className="flex-1 origin-bottom rounded-t-md bg-foreground/15"
            style={{ height: `${height}%` }}
          />
        ))}
      </div>
    </div>
  );
}

function DataModelSection() {
  return (
    <motion.section
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.16 }}
      variants={stagger}
      id="resources"
      className="border-t border-border bg-surface px-5 py-28"
    >
      <div className="mx-auto max-w-6xl">
        <SectionTitle
          number="02"
          eyebrow="Adaptive model"
          title="Your business model, reflected in your platform."
          text="Pilot is shaped around tenants, memberships, orders, products, contacts, campaigns, sessions, metrics, and briefings. The data model stays flexible as each merchant grows."
        />

        <motion.div variants={fadeScale} transition={panelTransition} className="mt-16 rounded-2xl border border-border bg-background p-3 shadow-sm">
          <motion.div variants={stagger} className="grid gap-3 md:grid-cols-2 lg:grid-cols-3">
            {modelObjects.map((object) => (
              <motion.div
                key={object.name}
                variants={fadeScale}
                whileHover={{ y: -5, scale: 1.01 }}
                className="rounded-xl border border-border bg-surface p-4"
              >
                <div className="mb-4 flex items-center justify-between">
                  <div>
                    <p className="font-semibold">{object.name}</p>
                    <p className="mt-1 text-xs text-muted-foreground">{object.type}</p>
                  </div>
                  <div className="h-8 w-8 rounded-lg border border-border bg-background" />
                </div>
                <div className="grid gap-2">
                  {object.fields.map((field) => (
                    <motion.div key={field} whileHover={{ x: 3 }} className="rounded-md bg-muted px-3 py-2 text-sm text-muted-foreground">
                      {field}
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            ))}
          </motion.div>
        </motion.div>

        <motion.div variants={stagger} className="mt-12 grid gap-5 lg:grid-cols-3">
          <MiniPanel icon={<Users className="h-5 w-5" />} title="Multi-tenant memberships" text="Users can belong to multiple organizations and switch context safely." />
          <MiniPanel icon={<LockKeyhole className="h-5 w-5" />} title="Encrypted credentials" text="Integration tokens are stored separately and protected for every tenant." />
          <MiniPanel icon={<Database className="h-5 w-5" />} title="Analytics-ready records" text="Operational data flows into fast metrics for dashboards and copilot answers." />
        </motion.div>
      </div>
    </motion.section>
  );
}

function BuildFastSection() {
  return (
    <motion.section
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.2 }}
      variants={stagger}
      id="customers"
      className="border-t border-border bg-background px-5 py-28"
    >
      <div className="mx-auto grid max-w-6xl gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
        <motion.div variants={reveal} transition={panelTransition}>
          <p className="text-xs font-semibold uppercase text-muted-foreground">03 / data enrichment</p>
          <h2 className="mt-5 text-4xl font-semibold leading-tight sm:text-5xl">Build fast.</h2>
          <p className="mt-5 max-w-md text-base leading-7 text-muted-foreground">
            Connect the store stack and let Pilot start building a living performance layer from orders, campaigns,
            sessions, product stock, and customer history.
          </p>
          <motion.div variants={stagger} className="mt-8 flex flex-wrap gap-2">
            {syncEvents.map((event) => (
              <motion.span key={event} variants={fadeScale} whileHover={{ y: -2 }} className="rounded-full border border-border bg-surface px-3 py-1 text-xs font-semibold text-muted-foreground">
                {event}
              </motion.span>
            ))}
          </motion.div>
        </motion.div>

        <motion.div variants={fadeScale} transition={panelTransition} className="rounded-2xl border border-border bg-surface p-3 shadow-sm">
          <div className="rounded-xl border border-border bg-background p-5">
            <div className="mb-5 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-accent text-accent-foreground">
                  <RefreshCw className="h-5 w-5" />
                </div>
                <div>
                  <p className="font-semibold">Live sync pipeline</p>
                  <p className="text-xs text-muted-foreground">Redis + BullMQ jobs</p>
                </div>
              </div>
              <span className="rounded-full bg-accent px-3 py-1 text-xs font-semibold text-success">Healthy</span>
            </div>
            <div className="grid gap-3">
              {[
                ["WooCommerce", "1,248 orders imported", "bg-success"],
                ["Google Ads", "$8,420 spend normalized", "bg-info"],
                ["GA4", "92k sessions attached", "bg-warning"],
                ["Copilot", "3 briefings generated", "bg-danger"],
              ].map(([name, detail, color], index) => (
                <motion.div
                  key={name}
                  initial={{ opacity: 0, x: 18 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.08, duration: 0.42 }}
                  whileHover={{ x: 5 }}
                  className="grid grid-cols-[auto_1fr_auto] items-center gap-3 rounded-xl border border-border bg-surface p-3"
                >
                  <motion.span animate={{ scale: [1, 1.35, 1] }} transition={{ duration: 1.7, repeat: Infinity, delay: index * 0.25 }} className={`h-2.5 w-2.5 rounded-full ${color}`} />
                  <div>
                    <p className="text-sm font-semibold">{name}</p>
                    <p className="mt-0.5 text-xs text-muted-foreground">{detail}</p>
                  </div>
                  <CheckCircle2 className="h-4 w-4 text-success" />
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </motion.section>
  );
}

function ScaleSection() {
  return (
    <motion.section
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.16 }}
      variants={stagger}
      id="pricing"
      className="border-t border-border bg-surface px-5 py-28"
    >
      <div className="mx-auto max-w-6xl">
        <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:items-end">
          <motion.div variants={reveal} transition={panelTransition}>
            <p className="text-xs font-semibold uppercase text-muted-foreground">04 / growth + security</p>
            <h2 className="mt-5 text-4xl font-semibold leading-tight sm:text-5xl">
              The system of action for modern e-commerce.
            </h2>
          </motion.div>
          <motion.p variants={reveal} transition={{ ...panelTransition, delay: 0.08 }} className="max-w-xl text-base leading-7 text-muted-foreground">
            Pilot is built for SaaS scale: tenant isolation, audit logs, billing quotas, health checks, API keys,
            background syncs, and high-speed analytics for every merchant.
          </motion.p>
        </div>

        <motion.div variants={stagger} className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {scaleStats.map(([value, label]) => (
            <motion.div key={label} variants={fadeScale} whileHover={{ y: -5 }} className="rounded-2xl border border-border bg-background p-6 shadow-sm">
              <motion.p initial={{ opacity: 0, y: 12 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-3xl font-semibold">
                {value}
              </motion.p>
              <p className="mt-3 text-sm font-medium text-muted-foreground">{label}</p>
            </motion.div>
          ))}
        </motion.div>

        <motion.div variants={stagger} className="mt-8 grid gap-4 lg:grid-cols-3">
          <MiniPanel icon={<ShieldCheck className="h-5 w-5" />} title="Tenant isolation" text="Every table and workflow respects organization context." />
          <MiniPanel icon={<Megaphone className="h-5 w-5" />} title="Actionable alerts" text="Surface budget waste, stock risks, anomalies, and retention chances." />
          <MiniPanel icon={<TrendingUp className="h-5 w-5" />} title="Growth reporting" text="Track ROAS, MER, sessions, revenue, and product performance together." />
        </motion.div>

        <motion.div variants={fadeScale} transition={panelTransition} className="mt-16 rounded-2xl border border-border bg-foreground p-8 text-background shadow-sm lg:flex lg:items-center lg:justify-between">
          <div>
            <p className="text-sm font-semibold text-background/70">Pilot Platform</p>
            <h2 className="mt-3 max-w-2xl text-3xl font-semibold leading-tight">
              Start with a workspace that already understands commerce data.
            </h2>
          </div>
          <Link
            href="#contact"
            className="mt-8 inline-flex h-10 items-center gap-2 rounded-lg bg-background px-4 text-sm font-semibold text-foreground lg:mt-0"
          >
            Talk to us
            <ArrowRight className="h-4 w-4" />
          </Link>
        </motion.div>
      </div>
    </motion.section>
  );
}

function ContactSection() {
  const [status, setStatus] = useState<"idle" | "sending" | "success" | "error">("idle");
  const [feedback, setFeedback] = useState("");

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setStatus("sending");
    setFeedback("");

    const form = event.currentTarget;
    const formData = new FormData(form);
    const payload = Object.fromEntries(formData.entries());

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(payload),
      });

      const result = await response.json().catch(() => ({}));

      if (!response.ok) {
        throw new Error(result.error || "Unable to send request.");
      }

      form.reset();
      setStatus("success");
      setFeedback("Request saved in Supabase. We can now follow up with this lead.");
    } catch (error) {
      setStatus("error");
      setFeedback(error instanceof Error ? error.message : "Unable to send request.");
    }
  }

  return (
    <motion.section
      id="contact"
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.18 }}
      variants={stagger}
      className="border-t border-border bg-background px-5 py-28"
    >
      <div className="mx-auto grid max-w-6xl gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:items-start">
        <motion.div variants={reveal} transition={panelTransition}>
          <p className="text-xs font-semibold uppercase text-muted-foreground">Contact / demo request</p>
          <h2 className="mt-5 text-4xl font-semibold leading-tight sm:text-5xl">
            Capture leads who are ready to grow.
          </h2>
          <p className="mt-5 max-w-md text-base leading-7 text-muted-foreground">
            The goal of this landing page is simple: attract e-commerce operators, qualify their business need, and save
            every serious request in Supabase so you can follow up fast.
          </p>

          <div className="mt-8 grid gap-3">
            {[
              "WooCommerce and GA4 integration audit",
              "Google Ads waste and ROAS review",
              "Lead saved instantly in Supabase",
            ].map((item, index) => (
              <motion.div
                key={item}
                variants={fadeScale}
                whileHover={{ x: 5 }}
                className="flex items-center gap-3 rounded-xl border border-border bg-surface p-3 text-sm font-semibold shadow-sm"
              >
                <span className="flex h-7 w-7 items-center justify-center rounded-full bg-accent text-xs text-success">
                  {index + 1}
                </span>
                {item}
              </motion.div>
            ))}
          </div>
        </motion.div>

        <motion.div variants={fadeScale} transition={panelTransition} className="rounded-2xl border border-border bg-surface p-3 shadow-sm">
          <form onSubmit={handleSubmit} className="rounded-xl border border-border bg-background p-5">
            <div className="mb-6 flex items-center justify-between">
              <div>
                <p className="text-sm font-semibold">Book a Pilot Platform demo</p>
                <p className="mt-1 text-xs text-muted-foreground">Tell us where growth is blocked and we will reply with next steps.</p>
              </div>
              <motion.div
                animate={{ rotate: [0, -8, 8, 0] }}
                transition={{ duration: 3.2, repeat: Infinity, ease: "easeInOut" }}
                className="flex h-10 w-10 items-center justify-center rounded-xl bg-foreground text-background"
              >
                <Mail className="h-5 w-5" />
              </motion.div>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <Field label="Name" name="name" placeholder="Your name" />
              <Field label="Work email" name="email" placeholder="you@company.com" type="email" />
              <Field label="Phone" name="phone" placeholder="+33 6 00 00 00 00" type="tel" />
              <Field label="Company" name="company" placeholder="Store or agency" />
              <Field label="Website" name="website" placeholder="https://store.com" />
              <SelectField label="Monthly revenue" name="monthlyRevenue" options={revenueRanges} />
            </div>

            <input
              type="text"
              name="companySize"
              tabIndex={-1}
              autoComplete="off"
              className="hidden"
            />

            <div className="mt-4">
              <label className="text-xs font-semibold uppercase text-muted-foreground">What do you need?</label>
              <div className="mt-2 grid gap-2 sm:grid-cols-2">
                {contactNeeds.map((need) => (
                  <label key={need} className="interactive-card flex cursor-pointer items-center gap-3 rounded-xl border border-border bg-surface p-3 text-sm font-semibold">
                    <input type="radio" name="need" value={need} className="h-4 w-4 accent-black" defaultChecked={need === contactNeeds[0]} />
                    {need}
                  </label>
                ))}
              </div>
            </div>

            <div className="mt-4">
              <label className="text-xs font-semibold uppercase text-muted-foreground">When do you want help?</label>
              <div className="mt-2 grid gap-2 sm:grid-cols-3">
                {timelineOptions.map((timeline) => (
                  <label key={timeline} className="interactive-card flex cursor-pointer items-center gap-3 rounded-xl border border-border bg-surface p-3 text-sm font-semibold">
                    <input type="radio" name="timeline" value={timeline} className="h-4 w-4 accent-black" defaultChecked={timeline === timelineOptions[0]} />
                    {timeline}
                  </label>
                ))}
              </div>
            </div>

            <div className="mt-4">
              <label htmlFor="message" className="text-xs font-semibold uppercase text-muted-foreground">
                Message
              </label>
              <textarea
                id="message"
                name="message"
                rows={5}
                placeholder="Tell us what tools you use and what you want Pilot to solve first."
                className="mt-2 w-full resize-none rounded-xl border border-border bg-surface px-3 py-3 text-sm outline-none transition-colors placeholder:text-muted-foreground focus:border-foreground"
              />
            </div>

            <div className="mt-5 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <button
                type="submit"
                disabled={status === "sending"}
                className="inline-flex h-11 items-center justify-center gap-2 rounded-lg bg-foreground px-5 text-sm font-semibold text-background shadow-sm transition-all hover:-translate-y-0.5 hover:bg-foreground/90 disabled:cursor-not-allowed disabled:opacity-60"
              >
                {status === "sending" ? "Sending..." : "Send request"}
                <ArrowRight className="h-4 w-4" />
              </button>
              <p className="text-xs leading-5 text-muted-foreground">
                This creates a qualified lead in Supabase for follow-up.
              </p>
            </div>

            <AnimatePresence>
              {status === "success" || status === "error" ? (
                <motion.div
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  className={`mt-5 rounded-xl border p-4 text-sm font-semibold ${
                    status === "success"
                      ? "border-success/25 bg-accent text-success"
                      : "border-danger/25 bg-danger/5 text-danger"
                  }`}
                >
                  {feedback}
                </motion.div>
              ) : null}
            </AnimatePresence>
          </form>
        </motion.div>
      </div>
    </motion.section>
  );
}

function Field({
  label,
  name,
  placeholder,
  type = "text",
}: {
  label: string;
  name: string;
  placeholder: string;
  type?: string;
}) {
  return (
    <label className="block">
      <span className="text-xs font-semibold uppercase text-muted-foreground">{label}</span>
      <input
        required={name === "name" || name === "email"}
        type={type}
        name={name}
        placeholder={placeholder}
        className="mt-2 h-11 w-full rounded-xl border border-border bg-surface px-3 text-sm outline-none transition-colors placeholder:text-muted-foreground focus:border-foreground"
      />
    </label>
  );
}

function SelectField({
  label,
  name,
  options,
}: {
  label: string;
  name: string;
  options: string[];
}) {
  return (
    <label className="block">
      <span className="text-xs font-semibold uppercase text-muted-foreground">{label}</span>
      <select
        name={name}
        defaultValue={options[0]}
        className="mt-2 h-11 w-full rounded-xl border border-border bg-surface px-3 text-sm outline-none transition-colors focus:border-foreground"
      >
        {options.map((option) => (
          <option key={option} value={option}>
            {option}
          </option>
        ))}
      </select>
    </label>
  );
}

function Footer() {
  const columns = [
    ["Platform", "Overview", "Orders", "Products", "Analytics", "Copilot"],
    ["Operations", "Tenants", "Integrations", "Billing", "Audit logs", "Health"],
    ["Resources", "Docs", "Security", "Status", "Support", "Contact"],
  ];

  return (
    <motion.footer
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.65 }}
      className="border-t border-border bg-black px-5 py-14 text-white"
    >
      <div className="mx-auto grid max-w-6xl gap-12 lg:grid-cols-[1fr_2fr]">
        <motion.div initial={{ opacity: 0, y: 22 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={panelTransition}>
          <div className="flex items-center gap-2 text-xl font-semibold">
            <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-white text-black">
              <Sparkles className="h-4 w-4" />
            </span>
            Pilot
          </div>
          <p className="mt-5 max-w-sm text-sm leading-6 text-white/60">
            A SaaS command center for WooCommerce, Google Ads, GA4, analytics, and AI business briefings.
          </p>
        </motion.div>
        <motion.div variants={stagger} initial="hidden" whileInView="visible" viewport={{ once: true }} className="grid gap-8 sm:grid-cols-3">
          {columns.map(([heading, ...links]) => (
            <motion.div key={heading} variants={reveal} transition={panelTransition}>
              <p className="text-sm font-semibold">{heading}</p>
              <div className="mt-4 grid gap-3 text-sm text-white/60">
                {links.map((link) => (
                  <a key={link} href="#" className="transition-colors hover:text-white">
                    {link}
                  </a>
                ))}
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
      <div className="mx-auto mt-12 flex max-w-6xl flex-col gap-3 border-t border-white/10 pt-6 text-xs text-white/45 sm:flex-row sm:items-center sm:justify-between">
        <p>© 2026 Pilot Platform. All rights reserved.</p>
        <div className="flex gap-5">
          <a href="#">Terms</a>
          <a href="#">Privacy</a>
          <a href="#">LLMs</a>
        </div>
      </div>
    </motion.footer>
  );
}

function SectionTitle({
  number,
  eyebrow,
  title,
  text,
}: {
  number: string;
  eyebrow: string;
  title: string;
  text: string;
}) {
  return (
    <motion.div variants={stagger} className="grid gap-8 lg:grid-cols-[220px_1fr]">
      <motion.p variants={reveal} transition={panelTransition} className="text-xs font-semibold uppercase text-muted-foreground">
        [{number}] {eyebrow}
      </motion.p>
      <motion.div variants={reveal} transition={{ ...panelTransition, delay: 0.05 }}>
        <h2 className="max-w-3xl text-4xl font-semibold leading-tight sm:text-5xl">{title}</h2>
        <p className="mt-5 max-w-2xl text-base leading-7 text-muted-foreground">{text}</p>
      </motion.div>
    </motion.div>
  );
}

function TrialStrip() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={panelTransition}
      className="mt-12 grid overflow-hidden rounded-2xl border border-border bg-surface shadow-sm lg:grid-cols-[1fr_1.2fr]"
    >
      <div className="border-b border-border p-7 lg:border-b-0 lg:border-r">
        <h3 className="text-2xl font-semibold">Start with a 14-day free trial.</h3>
        <Link href="/dashboard" className="mt-5 inline-flex items-center gap-2 text-sm font-semibold">
          Start for free
          <ArrowRight className="h-4 w-4" />
        </Link>
      </div>
      <div className="grid grid-cols-6 gap-2 p-7">
        {Array.from({ length: 18 }).map((_, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, scale: 0.88 }}
            whileInView={{ opacity: 0.25 + (index % 6) * 0.1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.02, duration: 0.32 }}
            className="h-9 rounded-md border border-border bg-background"
          />
        ))}
      </div>
    </motion.div>
  );
}

function MiniPanel({ icon, title, text }: { icon: React.ReactNode; title: string; text: string }) {
  return (
    <motion.div variants={fadeScale} whileHover={{ y: -5, boxShadow: "0 16px 40px rgba(17, 17, 17, 0.08)" }} className="rounded-2xl border border-border bg-background p-5 shadow-sm">
      <motion.div whileHover={{ rotate: 6, scale: 1.06 }} className="mb-5 flex h-10 w-10 items-center justify-center rounded-xl bg-muted">{icon}</motion.div>
      <p className="font-semibold">{title}</p>
      <p className="mt-3 text-sm leading-6 text-muted-foreground">{text}</p>
    </motion.div>
  );
}
