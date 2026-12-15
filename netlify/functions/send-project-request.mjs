const RESEND_ENDPOINT = "https://api.resend.com/emails";

function escapeHtml(value = "") {
  return String(value).replace(/[&<>"']/g, (char) => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
  }[char]));
}

function clean(value, fallback = "Not provided") {
  if (Array.isArray(value)) return value.length ? value.map(String).join(", ") : fallback;
  if (value === undefined || value === null || String(value).trim() === "") return fallback;
  return String(value);
}

function rows(items) {
  return items.map(([label, value]) => `
    <tr>
      <td style="padding:11px 14px;border-bottom:1px solid #e9edf4;color:#667085;font-size:13px;width:36%;vertical-align:top;">${escapeHtml(label)}</td>
      <td style="padding:11px 14px;border-bottom:1px solid #e9edf4;color:#182230;font-size:14px;line-height:1.55;vertical-align:top;">${escapeHtml(clean(value))}</td>
    </tr>`).join("");
}

function section(title, items) {
  return `
    <h2 style="margin:28px 0 10px;color:#15284b;font-size:15px;letter-spacing:.04em;text-transform:uppercase;">${escapeHtml(title)}</h2>
    <table role="presentation" cellpadding="0" cellspacing="0" width="100%" style="border:1px solid #e9edf4;border-radius:10px;border-collapse:separate;border-spacing:0;overflow:hidden;background:#fff;">
      ${rows(items)}
    </table>`;
}

function buildEmail(payload) {
  const name = clean(payload.fullName, "New client");
  const typeAnswers = payload.typeAnswers || {};
  const typePrompts = payload.typePrompts || [];
  const conditional = Object.entries(typeAnswers).map(([key, value]) => [
    typePrompts[Number(key)] || `Project-specific question ${Number(key) + 1}`,
    Array.isArray(value) ? value.join(", ") : value
  ]);
  const submitted = payload.submittedAt ? new Date(payload.submittedAt) : new Date();
  const date = Number.isNaN(submitted.getTime()) ? new Date().toLocaleString() : submitted.toLocaleString("en-NG", { dateStyle: "medium", timeStyle: "short", timeZone: "Africa/Lagos" });
  const report = [
    section("Client details", [
      ["Client name", payload.fullName], ["Business / organisation", payload.businessName],
      ["Email", payload.email], ["Phone / WhatsApp", payload.phone],
      ["Location", payload.address], ["Industry", payload.industry],
      ["Existing website", payload.existingWebsite], ["Social links", payload.socialLinks]
    ]),
    section("Project overview", [
      ["Website type", payload.websiteTypeLabel || payload.websiteType],
      ["Project goals", payload.goals], ["Target audience", payload.audience],
      ["Project objective", payload.objective || payload.customDescription],
      ["Reference websites", payload.referenceLinks]
    ]),
    conditional.length ? section("Website-specific requirements", conditional) : "",
    section("Pages and functionality", [
      ["Requested pages", payload.pages], ["Selected features", payload.selectedFeatures],
      ["Other requirements", payload.otherFeatures], ["Payment integration", payload.paymentRequired],
      ["Payment providers", payload.paymentProviders]
    ]),
    section("Content and design", [
      ["Available materials", payload.materials], ["Content writing support", payload.contentWriting],
      ["Logo / graphic design", payload.graphics], ["Preferred colours", payload.colours],
      ["Design style", payload.designStyle], ["Design elements to avoid", payload.avoid]
    ]),
    section("Domain, hosting and delivery", [
      ["Owns domain", payload.ownsDomain], ["Domain name", payload.domainName],
      ["Owns hosting", payload.ownsHosting], ["Hosting assistance", payload.hostingHelp],
      ["Preferred domain extension", payload.domainExtension], ["Preferred start", payload.startDate],
      ["Launch deadline", payload.deadline], ["Content readiness", payload.contentStatus],
      ["Additional information", payload.additional]
    ])
  ].join("");

  const html = `<!doctype html><html><body style="margin:0;padding:24px 10px;background:#f3f5f9;font-family:Arial,Helvetica,sans-serif;color:#182230;">
    <div style="max-width:700px;margin:0 auto;background:#ffffff;border:1px solid #e7ebf2;border-radius:16px;overflow:hidden;">
      <div style="padding:28px 30px;background:#101b35;color:#ffffff;">
        <div style="font-size:12px;letter-spacing:.16em;text-transform:uppercase;color:#b9c8e8;font-weight:bold;">Praisetech Creative Hub</div>
        <h1 style="font-size:24px;line-height:1.25;margin:12px 0 6px;color:#ffffff;">Website project request</h1>
        <p style="font-size:14px;margin:0;color:#d8e1f2;">A new client enquiry has been submitted.</p>
      </div>
      <div style="padding:26px 30px;">
        <p style="margin:0 0 8px;font-size:15px;">Hello Praisetech team,</p>
        <p style="margin:0;color:#475467;font-size:14px;line-height:1.6;">You have received a new website project request from <strong style="color:#182230;">${escapeHtml(name)}</strong>. Review the details below and follow up with the client.</p>
        <div style="margin:20px 0;padding:14px 16px;background:#f5f7fb;border-radius:10px;border-left:4px solid #345b9a;">
          <div style="font-size:11px;color:#667085;text-transform:uppercase;letter-spacing:.08em;">Quotation status</div>
          <div style="font-size:15px;font-weight:bold;color:#15284b;margin-top:4px;">Pending review</div>
          <div style="font-size:12px;color:#667085;margin-top:5px;">Submitted ${escapeHtml(date)}</div>
        </div>
        ${report}
        <p style="margin:26px 0 0;color:#667085;font-size:12px;line-height:1.6;">This report was generated automatically from the client's submitted answers. You can reply directly to this email to contact the client.</p>
      </div>
      <div style="padding:18px 30px;background:#f8f9fc;border-top:1px solid #e9edf4;color:#667085;font-size:11px;">Praisetech Creative Hub · Website Project Intake</div>
    </div>
  </body></html>`;
  const text = [
    "PRAISETECH CREATIVE HUB — WEBSITE PROJECT REQUEST",
    "Client: " + name,
    "Email: " + clean(payload.email),
    "Phone: " + clean(payload.phone),
    "Website type: " + clean(payload.websiteTypeLabel || payload.websiteType),
    "Quotation status: Pending review",
    "Submitted: " + date,
    "",
    "PROJECT DETAILS",
    ...Object.entries(payload).filter(([key]) => !["submittedAt", "typeAnswers"].includes(key)).map(([key, value]) => key + ": " + clean(value))
  ].join("\n");
  return { html, text, name };
}

async function sendEmail(apiKey, message) {
  const response = await fetch(RESEND_ENDPOINT, {
    method: "POST",
    headers: { Authorization: `Bearer ${apiKey}`, "Content-Type": "application/json" },
    body: JSON.stringify(message)
  });
  const result = await response.json().catch(() => ({}));
  if (!response.ok) {
    console.error("Resend API error:", response.status, result);
    throw new Error(result.message || "Email provider rejected the request.");
  }
  return result;
}

export default async (request) => {
  if (request.method !== "POST") return new Response("Method not allowed", { status: 405, headers: { Allow: "POST" } });
  const apiKey = process.env.RESEND_API_KEY;
  const from = process.env.PRAISETECH_FROM_EMAIL;
  const to = process.env.PRAISETECH_NOTIFICATION_EMAIL;
  if (!apiKey || !from || !to) {
    console.error("Missing RESEND_API_KEY, PRAISETECH_FROM_EMAIL or PRAISETECH_NOTIFICATION_EMAIL environment variable.");
    return Response.json({ error: "Email service is not configured yet." }, { status: 503 });
  }
  try {
    const body = await request.json();
    const payload = body?.payload;
    if (!payload || typeof payload !== "object" || !payload.email || !payload.fullName) {
      return Response.json({ error: "The submitted project details are incomplete." }, { status: 400 });
    }
    const { html, text, name } = buildEmail(payload);
    await sendEmail(apiKey, {
      from,
      to: [to],
      reply_to: payload.email,
      subject: `New website project request — ${name}`,
      html,
      text
    });
    return Response.json({ ok: true });
  } catch (error) {
    console.error("Project request email failed:", error);
    return Response.json({ error: "The project request could not be emailed. Please try again." }, { status: 502 });
  }
};
