"use client";

import { useRef, useState, type FormEvent } from "react";
import { formNeeds, formText, readEnquiry, type EnquiryErrors, type EnquiryValues } from "@/content/enquiry-form";
import { site } from "@/content/site";
import { track } from "@/lib/track";
import { WhatsAppDraft } from "./WhatsAppDraft";

/** `draft` is the WhatsApp message offered when something broke on our side. */
export type FormState = { step: "ready" | "sending" | "sent"; errors: EnquiryErrors; notice: string; draft?: string };
type Answer = { result: string; errors?: EnquiryErrors };

/** Works as a plain form without JavaScript. With it, errors appear beside the fields and nothing typed is lost. */
const empty: FormState = { step: "ready", errors: {}, notice: "" };

/** `initial` shows one state on the private kit page. `id` keeps two forms on that page apart. */
export function EnquiryForm({ initial = empty, id = "" }: { initial?: FormState; id?: string }) {
  const [state, setState] = useState<FormState>(initial);
  const form = useRef<HTMLFormElement | null>(null);

  function fail(errors: EnquiryErrors, notice: string) {
    setState({ step: "ready", errors, notice });
    const first = Object.keys(errors)[0];
    if (first) form.current?.querySelector<HTMLElement>(`[name="${first}"]`)?.focus();
  }

  /** Something broke on our side, so the visitor gets another way to reach us. */
  const failOurs = () => setState({ step: "ready", errors: {}, notice: `${formText.notSent.title} ${formText.notSent.text}`, draft: typed() });

  function typed(): string {
    const { name, need, message } = readEnquiry(new FormData(form.current ?? undefined)).values;
    return `Hello, I am ${name}. ${need}: ${message}`.slice(0, 700);
  }

  async function send(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (state.step === "sending") return;
    const data = new FormData(e.currentTarget);
    const { errors } = readEnquiry(data);
    if (Object.keys(errors).length) return fail(errors, formText.check);

    setState({ step: "sending", errors: {}, notice: "" });
    try {
      const res = await fetch("/api/enquiry", { method: "POST", body: data, headers: { accept: "application/json" } });
      const answer = (await res.json().catch(() => ({ result: "failed" }))) as Answer;
      if (answer.result === "sent") {
        track("form_submit");
        setState({ step: "sent", errors: {}, notice: "" });
      } else if (answer.result === "invalid" && answer.errors) fail(answer.errors, formText.check);
      else if (answer.result === "too-many") fail({}, formText.tooMany);
      else failOurs();
    } catch {
      if (navigator.onLine) failOurs();
      else fail({}, formText.offline);
    }
  }

  if (state.step === "sent")
    return (
      <div className="form-sent" tabIndex={-1} ref={(el) => { if (initial.step !== "sent") el?.focus(); }}>
        <h2>{formText.sent.title}</h2>
        <p className="lead mt-3">{formText.sent.text}</p>
      </div>
    );

  const field = (name: keyof EnquiryValues) => ({
    id: `f-${name}${id}`,
    name,
    "aria-invalid": state.errors[name] ? true : undefined,
    "aria-describedby": state.errors[name] ? `e-${name}${id}` : undefined,
  });
  const error = (name: keyof EnquiryValues) => state.errors[name] && <p id={`e-${name}${id}`} className="field-error">{state.errors[name]}</p>;

  return (
    <form
      className="form"
      method="post"
      action="/api/enquiry"
      onSubmit={send}
      ref={(el) => {
        form.current = el;
        // Our own messages replace the browser's once the script is running.
        if (el) el.noValidate = true;
      }}
      onInput={() => state.draft && setState({ ...state, draft: typed() })}
    >
      <div>
        <label htmlFor={`f-name${id}`}>Your name</label>
        <input {...field("name")} type="text" autoComplete="name" required minLength={2} maxLength={80} />
        {error("name")}
      </div>
      <div>
        <label htmlFor={`f-phone${id}`}>Phone or WhatsApp number</label>
        <input {...field("phone")} type="tel" inputMode="tel" autoComplete="tel" required maxLength={25} />
        {error("phone")}
      </div>
      <div>
        <label htmlFor={`f-email${id}`}>Email <span>(optional)</span></label>
        <input {...field("email")} type="email" autoComplete="email" maxLength={120} />
        {error("email")}
      </div>
      <div>
        <label htmlFor={`f-need${id}`}>What do you need?</label>
        <select {...field("need")} required defaultValue="">
          <option value="" disabled>Choose one</option>
          {formNeeds.map((n) => (
            <option key={n}>{n}</option>
          ))}
        </select>
        {error("need")}
      </div>
      <div className="wide">
        <label htmlFor={`f-message${id}`}>Tell us about it</label>
        <textarea {...field("message")} rows={5} required minLength={10} maxLength={2000} />
        {error("message")}
      </div>
      <div className="trap" aria-hidden="true">
        <label htmlFor={`f-company-site${id}`}>Leave this empty</label>
        <input id={`f-company-site${id}`} name="company_site" type="text" tabIndex={-1} autoComplete="off" />
      </div>
      <div className="wide form-foot">
        <button type="submit" className="btn btn-ink" disabled={state.step === "sending"}>{state.step === "sending" ? "Sending…" : "Send message"}</button>
        <p>We use your details only to reply to you.</p>
      </div>
      <p className="wide form-notice" role="alert">{state.notice}</p>
      {state.draft && site.whatsapp && (
        <p className="wide">
          <WhatsAppDraft message={state.draft}>{formText.whatsapp}</WhatsAppDraft>
        </p>
      )}
    </form>
  );
}
