import { origin } from "../site";

export type EnquiryDetails = {
  name: string;
  email: string;
  topic: string;
  company: string;
  role: string;
  message: string;
};

const escapes: Record<string, string> = {"&":"&amp;", "<":"&lt;", ">":"&gt;", '"':"&quot;", "'":"&#39;"};
const escape = (value: string) => value.replace(/[&<>"']/g, character => escapes[character]);
const oneLine = (value: string) => value.replace(/\s+/g, " ");

const sans = "font-family:'DM Sans',-apple-system,'Segoe UI',Helvetica,Arial,sans-serif";
const serif = "font-family:'Instrument Serif',Georgia,'Times New Roman',serif";

// Email clients ignore stylesheets and modern layout, so the markup uses tables and inline styles.
export function enquiryEmail({name, email, topic, company, role, message}: EnquiryDetails, received = new Date()) {
  const sent = received.toLocaleString("en-IN", {dateStyle:"long", timeStyle:"short", timeZone:"Asia/Kolkata"}) + " IST";
  const details = [
    ["Name", name],
    ["Email", email],
    ["Organisation", company],
    ["Designation", role],
    ["Received", sent],
  ].filter(([,value]) => value);
  const subject = oneLine(`${topic}: ${name}${company && `, ${company}`}`);
  const reply = `mailto:${encodeURIComponent(email)}?subject=${encodeURIComponent("Re: your enquiry to Infinitica")}`;

  const rows = details.map(([label, value]) => `
            <tr>
              <td valign="top" style="padding:12px 16px 12px 0;border-top:1px solid #e4e4ec;width:112px;${sans};font-size:14px;line-height:22px;color:#646796">${label}</td>
              <td valign="top" style="padding:12px 0;border-top:1px solid #e4e4ec;${sans};font-size:15px;line-height:22px;color:#1b1c2a;word-break:break-word">${escape(value)}</td>
            </tr>`).join("");

  const html = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width">
  <meta name="color-scheme" content="light">
  <title>${escape(subject)}</title>
</head>
<body style="margin:0;padding:0;background:#f1f2fa">
  <div style="display:none;max-height:0;overflow:hidden">${escape(oneLine(message).slice(0, 140))}</div>
  <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#f1f2fa">
    <tr><td align="center" style="padding:32px 12px">
      <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:600px;background:#ffffff;border-radius:18px;overflow:hidden">
        <tr><td bgcolor="#dcdcfa" style="padding:30px 32px 34px;background:#dcdcfa linear-gradient(180deg,#dae6ff,#c3cefa 40%,#e3dffa 65%,#ffdbbf)">
          <p style="margin:0 0 26px;${sans};font-size:17px;font-weight:600;color:#282828">Infinitica</p>
          <p style="margin:0 0 6px;${sans};font-size:14px;color:#505379">New enquiry from the website</p>
          <h1 style="margin:0;${serif};font-size:38px;line-height:42px;font-weight:400;letter-spacing:-.02em;color:#1b1c2a">${escape(topic)}</h1>
        </td></tr>
        <tr><td style="padding:30px 32px 8px">
          <p style="margin:0 0 8px;${sans};font-size:14px;color:#646796">Message</p>
          <p style="margin:0;${sans};font-size:16px;line-height:26px;color:#1b1c2a;word-break:break-word">${escape(message).replace(/\r?\n/g, "<br>")}</p>
        </td></tr>
        <tr><td style="padding:24px 32px 0">
          <table role="presentation" width="100%" cellpadding="0" cellspacing="0">${rows}
          </table>
        </td></tr>
        <tr><td style="padding:24px 32px 36px">
          <a href="${escape(reply)}" style="display:inline-block;padding:15px 26px;border-radius:40px;background:#171824;${sans};font-size:15px;font-weight:500;color:#ffffff;text-decoration:none">Reply to ${escape(name)}</a>
        </td></tr>
      </table>
      <p style="margin:20px 0 0;${sans};font-size:13px;line-height:20px;color:#646678">Sent from the enquiry form at <a href="${origin}/contact" style="color:#505379">infinitica.com/contact</a>.</p>
    </td></tr>
  </table>
</body>
</html>`;

  const text = [
    `New enquiry from the website: ${topic}`,
    message,
    details.map(([label, value]) => `${label}: ${value}`).join("\n"),
    `Reply to this email to answer ${name}.`,
  ].join("\n\n");

  return {subject, html, text};
}
