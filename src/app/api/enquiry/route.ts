import { readEnquiry } from "@/content/enquiry-form";
import { site } from "@/content/site";
import { MailNotSetUp, sendEnquiry } from "@/lib/mail";
import { tooMany } from "@/lib/rate-limit";

const MAX_BYTES = 30_000;

type Result = "sent" | "invalid" | "too-many" | "failed" | "refused";
const status: Record<Result, number> = { sent: 200, invalid: 400, "too-many": 429, failed: 502, refused: 403 };

/** Answers the page's script with JSON, and a plain form (no JavaScript) with a page. */
function reply(request: Request, result: Result, errors?: object): Response {
  if (request.headers.get("accept")?.includes("application/json")) return Response.json({ result, errors }, { status: status[result] });
  return new Response(null, { status: 303, headers: { location: result === "sent" ? "/contact/sent" : "/contact/not-sent" } });
}

function sameSite(request: Request): boolean {
  const origin = request.headers.get("origin");
  if (!origin) return true;
  const hosts = [request.headers.get("x-forwarded-host"), request.headers.get("host"), new URL(site.url).host];
  try {
    return hosts.includes(new URL(origin).host);
  } catch {
    return false;
  }
}

/** Stops reading once the message is larger than any real one could be. */
async function readBody(request: Request): Promise<Blob | null> {
  const parts: BlobPart[] = [];
  let size = 0;
  const reader = request.body?.getReader();
  while (reader) {
    const { done, value } = await reader.read();
    if (done) break;
    size += value.byteLength;
    if (size > MAX_BYTES) {
      await reader.cancel();
      return null;
    }
    parts.push(value);
  }
  return new Blob(parts);
}

export async function POST(request: Request): Promise<Response> {
  if (!sameSite(request)) return reply(request, "refused");
  const body = await readBody(request);
  if (!body) return reply(request, "refused");

  let data: FormData;
  try {
    data = await new Response(body, { headers: { "content-type": request.headers.get("content-type") ?? "" } }).formData();
  } catch {
    return reply(request, "invalid");
  }

  // People never see this field. A program that fills it in is told all is well, and nothing is sent.
  if (data.get("company_site")) return reply(request, "sent");

  const { values, errors } = readEnquiry(data);
  if (Object.keys(errors).length) return reply(request, "invalid", errors);

  const address = request.headers.get("x-forwarded-for")?.split(",")[0].trim() || "unknown";
  if (tooMany(address)) return reply(request, "too-many");

  try {
    await sendEnquiry(values);
    return reply(request, "sent");
  } catch (error) {
    // The message itself is never written to the log.
    const code = error instanceof MailNotSetUp ? "SMTP settings are missing" : ((error as { code?: string }).code ?? "unknown error");
    console.error(`Enquiry email failed: ${code}`);
    return reply(request, "failed");
  }
}
