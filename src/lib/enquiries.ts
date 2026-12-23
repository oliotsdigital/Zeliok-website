export interface EnquiryPayload {
  source: "Messages Chat" | "Contact Form";
  name: string;
  email: string;
  company?: string;
  topic: string;
  timeline?: string;
  budget?: string;
  needsNDA?: boolean;
  message: string;
}

export interface EnquiryResult {
  ok: boolean;
  error?: string;
}

/**
 * Submits a website enquiry to the configured Google Apps Script Web App URL.
 * Uses text/plain to send a CORS simple request so Google Apps Script accepts POSTs
 * from static exports without failing preflight OPTIONS checks.
 */
export async function submitEnquiryToGoogleSheet(
  payload: EnquiryPayload
): Promise<EnquiryResult> {
  const webhookUrl = process.env.NEXT_PUBLIC_GOOGLE_SHEETS_WEBHOOK_URL?.trim();

  if (!webhookUrl) {
    return {
      ok: false,
      error:
        "Google Sheets webhook is not configured. Set NEXT_PUBLIC_GOOGLE_SHEETS_WEBHOOK_URL in .env and restart/rebuild.",
    };
  }

  const body = JSON.stringify({
    timestamp: new Date().toISOString(),
    source: payload.source,
    name: payload.name.trim(),
    email: payload.email.trim(),
    company: payload.company?.trim() || "—",
    topic: payload.topic.trim(),
    timeline: payload.timeline?.trim() || "—",
    budget: payload.budget?.trim() || "—",
    needsNDA: payload.needsNDA ? "Yes" : "No",
    message: payload.message.trim() || "—",
    pageUrl: typeof window !== "undefined" ? window.location.href : "",
  });

  try {
    const response = await fetch(webhookUrl, {
      method: "POST",
      headers: {
        "Content-Type": "text/plain;charset=utf-8",
      },
      body,
    });

    if (!response.ok) {
      return {
        ok: false,
        error: `Failed to save enquiry (HTTP ${response.status}). Please try again.`,
      };
    }

    const text = await response.text();
    if (text) {
      try {
        const parsed = JSON.parse(text) as { status?: string; message?: string };
        if (parsed.status === "error") {
          return {
            ok: false,
            error: parsed.message || "Google Sheet script returned an error.",
          };
        }
      } catch {
        // Non-JSON 200 response from redirect is treated as success
      }
    }

    return { ok: true };
  } catch {
    return {
      ok: false,
      error: "Network error while sending enquiry. Please check your connection and try again.",
    };
  }
}
