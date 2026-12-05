import { NextResponse } from "next/server";

type ContactRequestBody = {
  name?: unknown;
  email?: unknown;
  phone?: unknown;
  subject?: unknown;
  message?: unknown;
};

type GatewayResponse = {
  success?: boolean;
  data?: {
    id?: string;
    autoReply?: {
      enabled?: boolean;
      sent?: boolean;
    };
  };
  error?: {
    code?: string;
    message?: string;
  };
};

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const DEFAULT_GATEWAY_URL =
  "https://swan-mail-production.up.railway.app/api/v1/gateway/contact";
const DEFAULT_TO_EMAIL = "contact@vijayanainika.com";

function normalizeGatewayUrl(rawUrl: string | undefined): string {
  const trimmed = rawUrl?.trim();
  if (!trimmed) return DEFAULT_GATEWAY_URL;
  if (trimmed.endsWith("/api/v1/gateway/contact")) return trimmed;
  return `${trimmed.replace(/\/+$/, "")}/api/v1/gateway/contact`;
}

function asTrimmedString(value: unknown): string {
  return typeof value === "string" ? value.trim() : "";
}

export async function POST(request: Request) {
  const apiKey = process.env.SWAN_GATEWAY_API_KEY?.trim();
  if (!apiKey) {
    console.error("[contact-api] SWAN_GATEWAY_API_KEY is not configured.");
    return NextResponse.json(
      {
        success: false,
        error:
          "Contact service is temporarily unavailable. Please email us directly at contact@vijayanainika.com."
      },
      { status: 503 }
    );
  }

  let body: ContactRequestBody;
  try {
    body = (await request.json()) as ContactRequestBody;
  } catch {
    return NextResponse.json(
      { success: false, error: "Invalid request payload." },
      { status: 400 }
    );
  }

  const name = asTrimmedString(body.name);
  const email = asTrimmedString(body.email);
  const phone = asTrimmedString(body.phone);
  const subject = asTrimmedString(body.subject) || "General Inquiry";
  const message = asTrimmedString(body.message);

  if (!name || name.length > 120) {
    return NextResponse.json(
      { success: false, error: "Please enter a valid name (1-120 characters)." },
      { status: 400 }
    );
  }

  if (!email || !EMAIL_REGEX.test(email)) {
    return NextResponse.json(
      { success: false, error: "Please enter a valid email address." },
      { status: 400 }
    );
  }

  if (!message || message.length > 10000) {
    return NextResponse.json(
      {
        success: false,
        error: "Please enter a message (1-10,000 characters)."
      },
      { status: 400 }
    );
  }

  const gatewayUrl = normalizeGatewayUrl(process.env.SWANMAIL_GATEWAY_URL);
  const targetEmail = process.env.SWAN_GATEWAY_TO?.trim() || DEFAULT_TO_EMAIL;

  const metadata: Record<string, string> = {
    page: "/contact"
  };
  if (phone) {
    metadata.phone = phone;
  }

  try {
    const gatewayRes = await fetch(gatewayUrl, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "x-api-key": apiKey
      },
      body: JSON.stringify({
        name,
        email,
        subject,
        message,
        to: targetEmail,
        sourceApp: "vijayanainika-website",
        metadata,
        autoReply: true,
        autoReplySubject:
          "Thank you for contacting Vijayanainika Consulting Pvt Ltd.",
        autoReplyMessage: `Dear ${name},\n\nThank you for reaching out to Vijayanainika Consulting Pvt Ltd. We have received your message regarding "${subject}" and our consulting team will get back to you within one business day.\n\nBest regards,\nVijayanainika Consulting Pvt Ltd.\nwww.vijayanainika.com`
      }),
      signal: AbortSignal.timeout(15000)
    });

    let gatewayData: GatewayResponse | null = null;
    try {
      gatewayData = (await gatewayRes.json()) as GatewayResponse;
    } catch {
      gatewayData = null;
    }

    if (!gatewayRes.ok || !gatewayData?.success) {
      console.error("[contact-api] Gateway rejected request:", {
        status: gatewayRes.status,
        code: gatewayData?.error?.code,
        message: gatewayData?.error?.message
      });

      const status = gatewayRes.status === 400 ? 400 : 502;
      const clientMessage =
        gatewayRes.status === 400 && gatewayData?.error?.message
          ? gatewayData.error.message
          : "Unable to send your message right now. Please try again or email contact@vijayanainika.com.";

      return NextResponse.json(
        { success: false, error: clientMessage },
        { status }
      );
    }

    return NextResponse.json(
      {
        success: true,
        autoReplySent: Boolean(gatewayData.data?.autoReply?.sent)
      },
      { status: 200 }
    );
  } catch (err) {
    console.error("[contact-api] Network error calling SwanMail Gateway:", err);
    return NextResponse.json(
      {
        success: false,
        error:
          "Unable to reach the mail service right now. Please try again shortly or email contact@vijayanainika.com."
      },
      { status: 502 }
    );
  }
}
