import nodemailer from "nodemailer";
import type { EnquiryValues } from "@/content/enquiry-form";

export class MailNotSetUp extends Error {}

export async function sendEnquiry(v: EnquiryValues): Promise<void> {
  const { SMTP_HOST, SMTP_PORT = "465", SMTP_USER, SMTP_PASSWORD, ENQUIRY_TO } = process.env;
  if (!SMTP_HOST || !SMTP_USER || !SMTP_PASSWORD || !ENQUIRY_TO) throw new MailNotSetUp("SMTP settings are missing");
  const port = Number(SMTP_PORT);
  const transport = nodemailer.createTransport({
    host: SMTP_HOST,
    port,
    secure: port === 465,
    requireTLS: port !== 465, // never send the password over an open line
    auth: { user: SMTP_USER, pass: SMTP_PASSWORD },
    connectionTimeout: 10_000,
    greetingTimeout: 10_000,
    socketTimeout: 15_000,
  });
  await transport.sendMail({
    from: { name: "Code Crew Labs website", address: SMTP_USER },
    to: ENQUIRY_TO,
    ...(v.email ? { replyTo: { name: v.name, address: v.email } } : {}),
    subject: `Website enquiry: ${v.need}, from ${v.name}`,
    text: [`Name: ${v.name}`, `Phone: ${v.phone}`, `Email: ${v.email || "not given"}`, `Needs: ${v.need}`, "", v.message].join("\n"),
  });
}
