"use client";

import { useEffect, useId, useState, useSyncExternalStore } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { AnimatePresence, motion } from "motion/react";
import { Calendar, Car, Clock, LoaderCircle, MapPin, MapPinned, MessageCircle, MessageSquare, Phone, User } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { siteConfig } from "@/config/site";
import { services } from "@/data/services";
import { bookingSchema, isPickupInFuture, localDateString, vehicleOptions, type BookingData, type BookingInput } from "@/lib/validations";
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

const { minNoticeMinutes, recommendedNoticeHours, enableWhatsApp } = siteConfig.booking;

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
      whatsapp: "",
      pickup: "",
      dropoff: "",
      date: "",
      time: "",
      vehicle: defaultVehicle,
      service: defaultService,
      notes: "",
      company: "",
    },
  });

  // Pre-select vehicle / service from the query string (writes to the form store, not React state).
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const v = params.get("vehicle");
    const s = params.get("service");
    if (v && vehicleOptions.some((o) => o.value === v)) setValue("vehicle", v);
    if (s && services.some((o) => o.slug === s)) setValue("service", s);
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
        <Field pid={pid} tone={tone} error={errors.name?.message as string | undefined} name="name" icon={User} label="Full name">
          <input type="text" placeholder="Full Name" autoComplete="name" {...register("name")} {...a11y("name")} />
        </Field>
        <Field pid={pid} tone={tone} error={errors.phone?.message as string | undefined} name="phone" icon={Phone} label="Contact number">
          <input type="tel" placeholder="Contact Number" autoComplete="tel" inputMode="tel" {...register("phone")} {...a11y("phone")} />
        </Field>
        <Field pid={pid} tone={tone} error={errors.whatsapp?.message as string | undefined} name="whatsapp" icon={MessageCircle} label="WhatsApp number (if different)">
          <input type="tel" placeholder="WhatsApp Number" inputMode="tel" {...register("whatsapp")} {...a11y("whatsapp")} />
        </Field>

        <Field pid={pid} tone={tone} error={errors.pickup?.message as string | undefined} name="pickup" icon={MapPin} label="Pickup location">
          <input type="text" placeholder="Pickup Location" autoComplete="street-address" {...register("pickup")} {...a11y("pickup")} />
        </Field>
        <Field pid={pid} tone={tone} error={errors.dropoff?.message as string | undefined} name="dropoff" icon={MapPinned} label="Destination">
          <input type="text" placeholder="Destination" {...register("dropoff")} {...a11y("dropoff")} />
        </Field>
        <Field pid={pid} tone={tone} error={errors.vehicle?.message as string | undefined} name="vehicle" icon={Car} label="Vehicle type">
          <select {...register("vehicle")} {...a11y("vehicle")}>
            {vehicleOptions.map((o) => (
              <option key={o.value} value={o.value}>
                {o.label}
              </option>
            ))}
          </select>
        </Field>

        <Field pid={pid} tone={tone} error={errors.date?.message as string | undefined} name="date" icon={Calendar} label="Booking date">
          <input type="date" min={minDate} {...register("date")} {...a11y("date")} />
        </Field>
        <Field pid={pid} tone={tone} error={errors.time?.message as string | undefined} name="time" icon={Clock} label="Preferred pickup time">
          <input type="time" {...register("time")} {...a11y("time")} />
        </Field>
        <p className="booking-form__hint">Please book at least {recommendedNoticeHours} hours in advance whenever possible.</p>

        <Field pid={pid} tone={tone} error={errors.notes?.message as string | undefined} name="notes" icon={MessageSquare} label="Additional requirements" className="booking-form__full">
          <textarea
            placeholder="Additional Requirements (vehicle make & model, manual or automatic, extra stops…)"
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
        Submitting sends a booking <strong>request</strong>. Your booking will be confirmed only after our team verifies the driver&rsquo;s availability and the agreed-upon fare.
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
