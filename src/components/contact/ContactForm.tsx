"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { LoaderCircle } from "lucide-react";
import { contactSchema, type ContactData, type ContactInput } from "@/lib/validations";

type Status = "idle" | "loading" | "sent" | "not-delivered" | "error";

export function ContactForm() {
  const [status, setStatus] = useState<Status>("idle");
  const [error, setErr] = useState("");
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<ContactInput, unknown, ContactData>({
    resolver: zodResolver(contactSchema),
    mode: "onTouched",
    defaultValues: { name: "", email: "", phone: "", subject: "", message: "", company: "" },
  });

  const onSubmit = async (data: ContactData) => {
    setStatus("loading");
    try {
      const res = await fetch("/api/contact", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(data) });
      const json = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(json.error ?? "Something went wrong.");
      setStatus(json.delivered ? "sent" : "not-delivered");
      if (json.delivered) reset();
    } catch (e) {
      setErr(e instanceof Error ? e.message : "Something went wrong.");
      setStatus("error");
    }
  };

  const f = (name: keyof ContactInput, label: string, el: React.ReactNode, full = false) => (
    <div className={`field${full ? " full" : ""}`}>
      <label className="field__label" htmlFor={`c-${name}`}>
        {label}
      </label>
      {el}
      {errors[name] && (
        <span className="field__error" id={`c-${name}-err`} role="alert">
          {errors[name]?.message}
        </span>
      )}
    </div>
  );
  const a = (name: keyof ContactInput) => ({
    id: `c-${name}`,
    className: "field__control",
    style: { paddingLeft: 16 },
    "aria-invalid": errors[name] ? true : undefined,
    "aria-describedby": errors[name] ? `c-${name}-err` : undefined,
  });

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate aria-label="Contact form">
      <div className="contact-form-grid">
        {f("name", "Your name *", <input type="text" autoComplete="name" {...register("name")} {...a("name")} />)}
        {f("email", "Email *", <input type="email" autoComplete="email" {...register("email")} {...a("email")} />)}
        {f("phone", "Phone", <input type="tel" autoComplete="tel" {...register("phone")} {...a("phone")} />)}
        {f("subject", "Subject *", <input type="text" {...register("subject")} {...a("subject")} />)}
        {f("message", "Message *", <textarea rows={6} {...register("message")} {...a("message")} />, true)}
        <input type="text" tabIndex={-1} autoComplete="off" className="hp-field" aria-hidden="true" {...register("company")} />
      </div>
      <button type="submit" className="dl-btn" style={{ marginTop: 20 }} disabled={status === "loading"}>
        {status === "loading" ? (
          <>
            <LoaderCircle size={18} className="animate-spin" aria-hidden="true" /> <span>Sending...</span>
          </>
        ) : (
          <span>Send Message</span>
        )}
      </button>
      <div aria-live="polite">
        {status === "sent" && <div className="form-alert form-alert--success">Thank you — your message has been sent. We will reply as soon as possible.</div>}
        {status === "not-delivered" && (
          <div className="form-alert form-alert--info">
            Your message is valid, but the contact form is <strong>not connected yet</strong>, so it was not delivered. Please email or call us
            directly.
          </div>
        )}
        {status === "error" && <div className="form-alert form-alert--error">{error}</div>}
      </div>
    </form>
  );
}
