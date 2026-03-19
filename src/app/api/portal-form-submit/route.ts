import { NextRequest, NextResponse } from "next/server";
import { createClient } from "@supabase/supabase-js";

type SubmitBody = {
  formSlug?: string;
  formId?: string;
  fields?: Record<string, unknown>;
  tracking?: {
    utm_source?: string | null;
    utm_medium?: string | null;
    utm_campaign?: string | null;
    utm_term?: string | null;
    utm_content?: string | null;
    cid?: string | null;
    visitor_id?: string | null;
    session_id?: string | null;
    submission_url?: string | null;
    referrer?: string | null;
  };
};

function createTimeoutFetch(timeoutMs: number) {
  return async (input: Parameters<typeof fetch>[0], init?: Parameters<typeof fetch>[1]) => {
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), timeoutMs);

    try {
      return await fetch(input, {
        ...init,
        signal: controller.signal,
      });
    } finally {
      clearTimeout(timeout);
    }
  };
}

function getPortalClient() {
  const supabaseUrl = process.env.NEXT_PUBLIC_PORTAL_SUPABASE_URL;
  const serviceRoleKey = process.env.PORTAL_SUPABASE_SERVICE_ROLE_KEY;

  if (!supabaseUrl || !serviceRoleKey) {
    throw new Error("Portal Supabase environment variables are missing.");
  }

  return createClient(supabaseUrl, serviceRoleKey, {
    auth: { persistSession: false },
    global: {
      fetch: createTimeoutFetch(10000),
    },
  });
}

export async function POST(req: NextRequest) {
  try {
    const body = (await req.json()) as SubmitBody;
    const organisationId = process.env.PORTAL_ORGANISATION_ID;
    const siteId = process.env.PORTAL_SITE_ID;

    if (!organisationId || !siteId) {
      return NextResponse.json(
        { ok: false, message: "Portal organisation/site configuration is missing." },
        { status: 500 },
      );
    }

    const fields = body.fields ?? {};
    const name = typeof fields.name === "string" ? fields.name.trim() : "";
    const phone = typeof fields.phone === "string" ? fields.phone.trim() : "";
    const email = typeof fields.email === "string" ? fields.email.trim() : "";
    const message = typeof fields.message === "string" ? fields.message.trim() : "";

    if (!name || !phone || !email || !message) {
      return NextResponse.json(
        { ok: false, message: "Please complete all required fields before sending your enquiry." },
        { status: 400 },
      );
    }

    const supabase = getPortalClient();
    let formId = body.formId;

    if (!formId) {
      const slug = body.formSlug ?? process.env.PORTAL_DEFAULT_FORM_SLUG;
      if (!slug) {
        return NextResponse.json({ ok: false, message: "Missing formId/formSlug." }, { status: 400 });
      }

      const { data: formRow, error: formError } = await supabase
        .from("website_forms")
        .select("id")
        .eq("organisation_id", organisationId)
        .eq("site_id", siteId)
        .eq("slug", slug)
        .eq("is_active", true)
        .maybeSingle();

      if (formError || !formRow) {
        return NextResponse.json(
          { ok: false, message: "Portal form configuration could not be found." },
          { status: 400 },
        );
      }

      formId = formRow.id;
    }

    const tracking = body.tracking ?? {};
    const submissionUrl = tracking.submission_url ?? "";
    const ipHeader = req.headers.get("x-forwarded-for");
    const ipAddress = ipHeader?.split(",")[0]?.trim() || null;
    const userAgent = req.headers.get("user-agent");

    const dataPayload = {
      ...fields,
      utm_source: tracking.utm_source ?? null,
      utm_medium: tracking.utm_medium ?? null,
      utm_campaign: tracking.utm_campaign ?? null,
      utm_term: tracking.utm_term ?? null,
      utm_content: tracking.utm_content ?? null,
      cid: tracking.cid ?? null,
      visitor_id: tracking.visitor_id ?? null,
      session_id: tracking.session_id ?? null,
      submission_url: submissionUrl,
    };

    const metadata = {
      submitted_at: new Date().toISOString(),
      referrer: tracking.referrer ?? null,
      landing_url: submissionUrl,
      utm_source: tracking.utm_source ?? null,
      utm_medium: tracking.utm_medium ?? null,
      utm_campaign: tracking.utm_campaign ?? null,
      utm_term: tracking.utm_term ?? null,
      utm_content: tracking.utm_content ?? null,
      cid: tracking.cid ?? null,
      visitor_id: tracking.visitor_id ?? null,
      session_id: tracking.session_id ?? null,
    };

    const { error } = await supabase.from("website_form_submissions").insert({
      organisation_id: organisationId,
      site_id: siteId,
      form_id: formId,
      data: dataPayload,
      source_url: submissionUrl,
      submission_url: submissionUrl,
      utm_source: tracking.utm_source ?? null,
      utm_medium: tracking.utm_medium ?? null,
      utm_campaign: tracking.utm_campaign ?? null,
      utm_term: tracking.utm_term ?? null,
      utm_content: tracking.utm_content ?? null,
      campaign_cid: tracking.cid ?? null,
      tracking_visitor_id: tracking.visitor_id ?? null,
      tracking_session_id: tracking.session_id ?? null,
      metadata,
      ip_address: ipAddress,
      user_agent: userAgent,
    });

    if (error) {
      return NextResponse.json(
        { ok: false, message: error.message || "Portal form submission failed." },
        { status: 500 },
      );
    }

    return NextResponse.json({
      ok: true,
      message:
        "Thanks for reaching out. Your enquiry has been captured for follow-up and the salon can use it to guide your next appointment.",
    });
  } catch (error) {
    const message = error instanceof Error ? error.message : "Unknown portal form submission error.";
    return NextResponse.json({ ok: false, message }, { status: 500 });
  }
}
