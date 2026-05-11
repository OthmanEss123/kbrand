import { NextResponse } from "next/server";

type ContactPayload = {
  name?: string;
  email?: string;
  phone?: string;
  company?: string;
  website?: string;
  need?: string;
  monthlyRevenue?: string;
  timeline?: string;
  message?: string;
  companySize?: string;
};

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function clean(value: unknown, maxLength = 500) {
  if (typeof value !== "string") {
    return "";
  }

  return value.trim().slice(0, maxLength);
}

export async function POST(request: Request) {
  let payload: ContactPayload;

  try {
    payload = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON payload." }, { status: 400 });
  }

  const lead = {
    name: clean(payload.name, 120),
    email: clean(payload.email, 180).toLowerCase(),
    phone: clean(payload.phone, 80),
    company: clean(payload.company, 160),
    website: clean(payload.website, 240),
    need: clean(payload.need, 160),
    monthly_revenue: clean(payload.monthlyRevenue, 120),
    timeline: clean(payload.timeline, 120),
    message: clean(payload.message, 1200),
    company_size: clean(payload.companySize, 120),
    source: "landing_page",
  };

  if (payload.companySize) {
    return NextResponse.json({ ok: true });
  }

  if (!lead.name || !emailPattern.test(lead.email)) {
    return NextResponse.json({ error: "Name and a valid email are required." }, { status: 400 });
  }

  const supabaseUrl = process.env.SUPABASE_URL ?? process.env.NEXT_PUBLIC_SUPABASE_URL;
  const supabaseKey = process.env.SUPABASE_SERVICE_ROLE_KEY;

  if (!supabaseUrl || !supabaseKey) {
    return NextResponse.json(
      { error: "Supabase is not configured. Add SUPABASE_URL and SUPABASE_SERVICE_ROLE_KEY." },
      { status: 503 },
    );
  }

  const response = await fetch(`${supabaseUrl.replace(/\/$/, "")}/rest/v1/contact_leads`, {
    method: "POST",
    headers: {
      apikey: supabaseKey,
      Authorization: `Bearer ${supabaseKey}`,
      "Content-Type": "application/json",
      Prefer: "return=minimal",
    },
    body: JSON.stringify(lead),
  });

  if (!response.ok) {
    const detail = await response.text();

    return NextResponse.json(
      { error: "Supabase insert failed.", detail },
      { status: 502 },
    );
  }

  return NextResponse.json({ ok: true });
}
