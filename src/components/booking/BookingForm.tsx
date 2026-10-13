"use client";

import { useEffect, useId, useState, useSyncExternalStore } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { AnimatePresence, motion } from "motion/react";
import { Calendar, Car, Clock, Settings2, LoaderCircle, Mail, MapPin, MapPinned, MessageSquare, Phone, Tag, User, Users } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { siteConfig } from "@/config/site";
import { bookingSchema, isPickupInFuture, localDateString, serviceOptions, transmissionOptions, vehicleOptions, type BookingData, type BookingInput } from "@/lib/validations";
import { buildBookingWhatsAppUrl } from "@/lib/whatsapp";
import { cn } from "@/lib/utils";
import { WhatsAppIcon } from "@/components/ui/Icons";
import { BookingSuccess, type BookingResult } from "./BookingSuccess";

interface BookingFormProps {
  tone?: "dark" | "light";
  /** Pre-select a vehicle (slug) — also read from ?vehicle= on mount */
  defaultVehicle?: string;
  defaultService?: string;
  idPrefix?: string;
}

type Status = { state: "idle" } | { state: "loading" } | { state: "success"; result: BookingResult } | { state: "error"; message: string };

const { maxPassengers, minNoticeMinutes, enableWhatsApp } = siteConfig.booking;

const noopSubscribe = () => () => {};


function Field({ name, icon: Icon, label, children, className, error, pid, tone }: {
  name: string;
  icon: LucideIcon;
  label: string;
  children: React.ReactNode;
  className?: string;
  error?: string;
  pid: string;
  tone: "dark" | "light";
}) {
  return (
    <div className={cn("field", tone === "dark" && "field--dark", className)}>
      <label htmlFor={pid + "-" + name} className="sr-only">
        {label}
      </label>
      <Icon className="field__icon" aria-hidden="true" />
      {children}
      {error && (
        <span className="field__error" id={pid + "-" + name + "-err"} role="alert">
          {error}
        </span>
      )}
    </div>
  );
}

export function BookingForm({ tone = "dark", defaultVehicle = "any", defaultService = "", idPrefix }: BookingFormProps) {
  const autoId = useId();
  const pid = idPrefix ?? autoId.replace(/:/g, "");
  const [status, setStatus] = useState<Status>({ state: "idle" });
  // Local "today" — undefined during SSR so server and client markup match.
  const minDate = useSyncExternalStore(noopSubscribe, localDateString, () => undefined);
  const [lastPayload, setLastPayload] = useState<BookingInput | null>(null);

  const {
    register,
    handleSubmit,
    setValue,
    setError,
    reset,
    formState: { errors },
  } = useForm<BookingInput, unknown, BookingData>({
    resolver: zodResolver(bookingSchema),
    mode: "onTouched",
    defaultValues: {
      name: "",
      phone: "",
      email: "",
      pickup: "",
      dropoff: "",
      date: "",
      time: "",
      vehicle: defaultVehicle,
      service: defaultService,
      passengers: 1,
      transmission: "automatic",
      notes: "",
      contactPreference: "whatsapp",
      company: "",
    },
  });

  // Pre-select vehicle / service from the query string (writes to the form store, not React state).
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const v = params.get("vehicle");
    const s = params.get("service");
    if (v && vehicleOptions.some((o) => o.value === v)) setValue("vehicle", v);
    if (s && serviceOptions.some((o) => o.value === s)) setValue("service", s);
  }, [setValue]);

  const checkFuture = (data: BookingData) => {
    if (!isPickupInFuture(data.date, data.time, minNoticeMinutes)) {
      setError("time", { message: `Please choose a pickup time at least ${minNoticeMinutes} minutes from now.` });
      return false;
    }
    return true;
  };

  const onSubmit = async (data: BookingData) => {
    if (!checkFuture(data)) return;
    setStatus({ state: "loading" });
    setLastPayload(data);
    try {
      const res = await fetch("/api/bookings", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      const json = await res.json().catch(() => ({}));
      if (!res.ok) {
        if (json.fieldErrors) {
          for (const [field, msgs] of Object.entries(json.fieldErrors as Record<string, string[]>)) {
            setError(field as keyof BookingInput, { message: msgs[0] });
          }
        }
        throw new Error(json.error ?? "We could not send your request. Please try again or call us.");
      }
      setStatus({ state: "success", result: json as BookingResult });
    } catch (err) {
      setStatus({ state: "error", message: err instanceof Error ? err.message : "Something went wrong." });
    }
  };

  const onWhatsApp = (data: BookingData) => {
    if (!checkFuture(data)) return;
    window.open(buildBookingWhatsAppUrl(data), "_blank", "noopener,noreferrer");
  };

  const fieldCls = cn("field", tone === "dark" && "field--dark");

  const a11y = (name: keyof BookingInput) => ({
    id: `${pid}-${name}`,
    "aria-invalid": errors[name] ? true : undefined,
    "aria-describedby": errors[name] ? `${pid}-${name}-err` : undefined,
    className: "field__control",
  });

  if (status.state === "success") {
    return (
      <BookingSuccess
        result={status.result}
        tone={tone}
        whatsappUrl={lastPayload && enableWhatsApp ? buildBookingWhatsAppUrl(lastPayload, status.result.id) : undefined}
        onReset={() => {
          reset();
          setStatus({ state: "idle" });
        }}
      />
    );
  }

  return (
    <form className={cn("booking-form", tone === "dark" ? "booking-form--dark" : "booking-form--light")} onSubmit={handleSubmit(onSubmit)} noValidate aria-label="Driver booking request">
      <div className="booking-form__grid">
        <Field pid={pid} tone={tone} error={errors.name?.message as string | undefined} name="name" icon={User} label="Your name">
          <input type="text" placeholder="Your Name" autoComplete="name" {...register("name")} {...a11y("name")} />
        </Field>
        <Field pid={pid} tone={tone} error={errors.phone?.message as string | undefined} name="phone" icon={Phone} label="Phone number">
          <input type="tel" placeholder="Phone" autoComplete="tel" inputMode="tel" {...register("phone")} {...a11y("phone")} />
        </Field>
        <Field pid={pid} tone={tone} error={errors.email?.message as string | undefined} name="email" icon={Mail} label="Email address (optional)">
          <input type="email" placeholder="Email (optional)" autoComplete="email" {...register("email")} {...a11y("email")} />
        </Field>

        <Field pid={pid} tone={tone} error={errors.pickup?.message as string | undefined} name="pickup" icon={MapPin} label="Pickup location">
          <input type="text" placeholder="Pickup: venue, hotel or address" autoComplete="street-address" {...register("pickup")} {...a11y("pickup")} />
        </Field>
        <Field pid={pid} tone={tone} error={errors.dropoff?.message as string | undefined} name="dropoff" icon={MapPinned} label="Drop-off location">
          <input type="text" placeholder="Drop-off: where are you going?" {...register("dropoff")} {...a11y("dropoff")} />
        </Field>
        <Field pid={pid} tone={tone} error={errors.vehicle?.message as string | undefined} name="vehicle" icon={Car} label="Your vehicle type">
          <select {...register("vehicle")} {...a11y("vehicle")}>
            {vehicleOptions.map((o) => (
              <option key={o.value} value={o.value}>
                {o.label}
              </option>
            ))}
          </select>
        </Field>

        <Field pid={pid} tone={tone} error={errors.date?.message as string | undefined} name="date" icon={Calendar} label="Pickup date">
          <input type="date" min={minDate} {...register("date")} {...a11y("date")} />
        </Field>
        <Field pid={pid} tone={tone} error={errors.time?.message as string | undefined} name="time" icon={Clock} label="Pickup time">
          <input type="time" {...register("time")} {...a11y("time")} />
        </Field>
        <Field pid={pid} tone={tone} error={errors.passengers?.message as string | undefined} name="passengers" icon={Users} label="Number of people travelling">
          <select {...register("passengers")} {...a11y("passengers")}>
            {Array.from({ length: maxPassengers }, (_, i) => i + 1).map((n) => (
              <option key={n} value={n}>
                {n} {n === 1 ? "Person" : "People"} travelling
              </option>
            ))}
          </select>
        </Field>

        <Field pid={pid} tone={tone} error={errors.transmission?.message as string | undefined} name="transmission" icon={Settings2} label="Transmission">
          <select {...register("transmission")} {...a11y("transmission")}>
            {transmissionOptions.map((o) => (
              <option key={o.value} value={o.value}>
                {o.label}
              </option>
            ))}
          </select>
        </Field>
        <Field pid={pid} tone={tone} error={errors.service?.message as string | undefined} name="service" icon={Tag} label="Service">
          <select {...register("service")} {...a11y("service")}>
            {serviceOptions.map((o) => (
              <option key={o.value} value={o.value}>
                {o.label}
              </option>
            ))}
          </select>
        </Field>
        <fieldset className={cn(fieldCls, "contact-pref")}>
          <legend>Confirm via:</legend>
          {(["phone", "email", "whatsapp"] as const).map((p) => (
            <label key={p}>
              <input type="radio" value={p} {...register("contactPreference")} />
              {p === "whatsapp" ? "WhatsApp" : p[0].toUpperCase() + p.slice(1)}
            </label>
          ))}
        </fieldset>

        <Field pid={pid} tone={tone} error={errors.notes?.message as string | undefined} name="notes" icon={MessageSquare} label="Additional requirements" className="booking-form__full">
          <textarea
            placeholder="Anything else? (car make & model, extra stops, return trip…)"
            rows={3}
            {...register("notes")}
            {...a11y("notes")}
            className="field__control"
            style={{ minHeight: 96 }}
          />
        </Field>
        <input type="text" tabIndex={-1} autoComplete="off" className="hp-field" aria-hidden="true" {...register("company")} />
      </div>

      <div className="booking-form__actions">
        <button type="submit" className="dl-btn" disabled={status.state === "loading"}>
          {status.state === "loading" ? (
            <>
              <LoaderCircle size={18} className="animate-spin" aria-hidden="true" /> <span>Please Wait...</span>
            </>
          ) : (
            <span>Book a Driver</span>
          )}
        </button>
        {enableWhatsApp && (
          <button type="button" className="dl-btn btn-wa" onClick={handleSubmit(onWhatsApp)}>
            <WhatsAppIcon size={18} /> <span>Send via WhatsApp</span>
          </button>
        )}
      </div>
      <p className="booking-form__note">
        Submitting sends a booking <strong>request</strong>. Your driver is confirmed only when our team contacts you with availability and the cost.
      </p>

      <AnimatePresence>
        {status.state === "error" && (
          <motion.div className="form-alert form-alert--error" role="alert" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}>
            {status.message}
          </motion.div>
        )}
      </AnimatePresence>
    </form>
  );
}
