import { NextResponse } from "next/server";

type ContactPayload = {
  name?: string;
  phone?: string;
  email?: string;
  serviceInterest?: string;
  message?: string;
};

export async function POST(request: Request) {
  const body = (await request.json()) as ContactPayload;

  if (!body.name || !body.phone || !body.email || !body.message) {
    return NextResponse.json(
      { ok: false, message: "Please complete all required fields before sending your enquiry." },
      { status: 400 },
    );
  }

  const portalEndpoint = process.env.PORTAL_FORM_ENDPOINT;
  const bearerToken = process.env.PORTAL_BEARER_TOKEN;

  if (portalEndpoint && bearerToken) {
    try {
      await fetch(portalEndpoint, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${bearerToken}`,
        },
        body: JSON.stringify({
          form: "consultation-request",
          data: body,
        }),
      });
    } catch {
      return NextResponse.json(
        {
          ok: false,
          message: "Your message could not be sent right now. Please try again in a moment.",
        },
        { status: 502 },
      );
    }
  }

  return NextResponse.json({
    ok: true,
    message:
      "Thanks for reaching out. Your enquiry has been captured for follow-up and the salon can use it to guide your next appointment.",
  });
}
