import { Resend } from "resend";
import { SITE_CONFIG } from "@/lib/seo/site";
import type { EnquiryInput } from "@/lib/validations/enquiry";

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

export interface SendEnquiryEmailResult {
  sent: boolean;
  reason?: string;
  id?: string;
}

export async function sendEnquiryNotification(
  enquiry: EnquiryInput,
): Promise<SendEnquiryEmailResult> {
  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey || apiKey === "re_your_resend_api_key") {
    return { sent: false, reason: "resend-unconfigured" };
  }

  const from =
    process.env.RESEND_FROM_EMAIL || "NMG Engineering <onboarding@resend.dev>";
  const to = process.env.ENQUIRY_NOTIFY_EMAIL || SITE_CONFIG.email;

  const resend = new Resend(apiKey);

  const subject = `New Quotation Request: ${enquiry.service_interest || "General Enquiry"} — ${enquiry.full_name}`;

  const text = [
    `New quotation enquiry submitted for ${SITE_CONFIG.legalName}`,
    "",
    `Name: ${enquiry.full_name}`,
    `Email: ${enquiry.email}`,
    `Phone / WhatsApp: ${enquiry.phone}`,
    `Company: ${enquiry.company || "N/A"}`,
    `Location: ${enquiry.location || "N/A"}`,
    `Service Interest: ${enquiry.service_interest || "N/A"}`,
    `Source Page: ${enquiry.source_page || "/request-quotation"}`,
    "",
    "Message:",
    enquiry.message,
  ].join("\n");

  const html = `
    <div style="font-family: Inter, Arial, sans-serif; color: #0B1726; line-height: 1.5;">
      <h2 style="margin: 0 0 12px;">New Quotation Enquiry</h2>
      <p style="margin: 0 0 16px; color: #475569;">${escapeHtml(SITE_CONFIG.legalName)}</p>
      <table style="border-collapse: collapse; width: 100%; max-width: 600px;">
        <tr><td style="padding: 6px 8px; font-weight: 600;">Name</td><td style="padding: 6px 8px;">${escapeHtml(enquiry.full_name)}</td></tr>
        <tr><td style="padding: 6px 8px; font-weight: 600;">Email</td><td style="padding: 6px 8px;">${escapeHtml(enquiry.email)}</td></tr>
        <tr><td style="padding: 6px 8px; font-weight: 600;">Phone / WhatsApp</td><td style="padding: 6px 8px;">${escapeHtml(enquiry.phone)}</td></tr>
        <tr><td style="padding: 6px 8px; font-weight: 600;">Company</td><td style="padding: 6px 8px;">${escapeHtml(enquiry.company || "N/A")}</td></tr>
        <tr><td style="padding: 6px 8px; font-weight: 600;">Location</td><td style="padding: 6px 8px;">${escapeHtml(enquiry.location || "N/A")}</td></tr>
        <tr><td style="padding: 6px 8px; font-weight: 600;">Service</td><td style="padding: 6px 8px;">${escapeHtml(enquiry.service_interest || "N/A")}</td></tr>
      </table>
      <h3 style="margin: 16px 0 6px;">Message</h3>
      <p style="white-space: pre-wrap; margin: 0;">${escapeHtml(enquiry.message)}</p>
    </div>
  `;

  try {
    const { data, error } = await resend.emails.send({
      from,
      to: [to],
      replyTo: enquiry.email,
      subject,
      text,
      html,
    });

    if (error) {
      return { sent: false, reason: error.message };
    }

    return { sent: true, id: data?.id };
  } catch (err) {
    return {
      sent: false,
      reason: err instanceof Error ? err.message : "Unknown Resend error",
    };
  }
}
