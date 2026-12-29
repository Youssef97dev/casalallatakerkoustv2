"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { FaWhatsapp, FaCheckCircle, FaSpinner } from "react-icons/fa";
import { siteConfig } from "@/data/siteConfig";

const BOOKING_ENDPOINT = "https://casalallatakerkoust.com/api/booking.php";
const VALID_EXPERIENCE_IDS = ["restaurant", "daypass", "stay", "event"];

// Returns local YYYY-MM-DD date string to prevent timezone off-by-one issues
function getLocalISODate(offsetDays = 0) {
  const date = new Date();
  date.setHours(12, 0, 0, 0);
  date.setDate(date.getDate() + offsetDays);
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

function addDaysToISO(isoDate, days) {
  if (!isoDate) return getLocalISODate(days);
  const [y, m, d] = isoDate.split("-").map(Number);
  const date = new Date(y, m - 1, d, 12, 0, 0);
  date.setDate(date.getDate() + days);
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

function formatReadableDate(isoDate, locale) {
  if (!isoDate) return "";
  const [y, m, d] = isoDate.split("-").map(Number);
  const date = new Date(y, m - 1, d, 12, 0, 0);
  return new Intl.DateTimeFormat(locale === "fr" ? "fr-FR" : "en-GB", {
    weekday: "short",
    day: "numeric",
    month: "long",
    year: "numeric",
  }).format(date);
}

const BookingForm = ({ content, locale }) => {
  const copy = content.form;
  const todayISO = useMemo(() => getLocalISODate(0), []);
  const statusRef = useRef(null);

  const [formState, setFormState] = useState({
    experienceType: "restaurant",
    date: getLocalISODate(1),
    checkOutDate: getLocalISODate(2),
    timeSlot: copy.restaurantSlots[0].value,
    roomPreference: copy.roomOptions[0].value,
    adults: 2,
    children: 0,
    fullName: "",
    email: "",
    phone: "",
    notes: "",
    websiteHp: "", // Honeypot anti-spam field
  });

  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState("");
  const [confirmedRequest, setConfirmedRequest] = useState(null);

  // Support optional ?type=restaurant|daypass|stay|event query parameter
  useEffect(() => {
    if (typeof window === "undefined") return;
    const params = new URLSearchParams(window.location.search);
    const requestedType = params.get("type");
    if (!requestedType || !VALID_EXPERIENCE_IDS.includes(requestedType)) return;

    const frameId = window.requestAnimationFrame(() => {
      const defaultSlot = getDefaultSlotForExperience(requestedType, copy);
      setFormState((prev) => ({
        ...prev,
        experienceType: requestedType,
        timeSlot: defaultSlot,
      }));
    });

    return () => window.cancelAnimationFrame(frameId);
  }, [copy]);

  function getDefaultSlotForExperience(expId, formCopy) {
    if (expId === "restaurant") return formCopy.restaurantSlots[0].value;
    if (expId === "daypass") return formCopy.dayPassSlots[1].value;
    if (expId === "event") return formCopy.eventSlots[0].value;
    return "";
  }

  const activeExperience = useMemo(
    () =>
      copy.experiences.find((item) => item.id === formState.experienceType) ||
      copy.experiences[0],
    [copy.experiences, formState.experienceType]
  );

  const activeTimeSlots = useMemo(() => {
    if (formState.experienceType === "restaurant") return copy.restaurantSlots;
    if (formState.experienceType === "daypass") return copy.dayPassSlots;
    if (formState.experienceType === "event") return copy.eventSlots;
    return [];
  }, [copy, formState.experienceType]);

  const minCheckOutISO = useMemo(
    () => addDaysToISO(formState.date || todayISO, 1),
    [formState.date, todayISO]
  );

  const maxAdults = formState.experienceType === "event" ? 150 : 30;

  const handleExperienceChange = (nextId) => {
    const nextSlot = getDefaultSlotForExperience(nextId, copy);
    setFormState((prev) => {
      const nextCheckOut =
        prev.checkOutDate && prev.checkOutDate > prev.date
          ? prev.checkOutDate
          : addDaysToISO(prev.date || todayISO, 1);
      return {
        ...prev,
        experienceType: nextId,
        timeSlot: nextSlot,
        checkOutDate: nextCheckOut,
      };
    });
    setErrors((prev) => {
      const updated = { ...prev };
      delete updated.timeSlot;
      delete updated.checkOutDate;
      return updated;
    });
    setSubmitError("");
  };

  const handleFieldChange = (field, value) => {
    setFormState((prev) => {
      const next = { ...prev, [field]: value };
      // Automatically keep check-out date strictly after check-in date
      if (
        field === "date" &&
        prev.experienceType === "stay" &&
        value &&
        (!prev.checkOutDate || prev.checkOutDate <= value)
      ) {
        next.checkOutDate = addDaysToISO(value, 1);
      }
      return next;
    });
    if (errors[field]) {
      setErrors((prev) => {
        const updated = { ...prev };
        delete updated[field];
        return updated;
      });
    }
    if (submitError) setSubmitError("");
  };

  const adjustGuests = (field, delta) => {
    setFormState((prev) => {
      const minVal = field === "adults" ? 1 : 0;
      const maxVal = field === "adults" ? maxAdults : 20;
      const nextVal = Math.min(maxVal, Math.max(minVal, prev[field] + delta));
      return { ...prev, [field]: nextVal };
    });
    if (errors[field]) {
      setErrors((prev) => {
        const updated = { ...prev };
        delete updated[field];
        return updated;
      });
    }
  };

  const validateForm = () => {
    const nextErrors = {};

    if (!formState.date) {
      nextErrors.date = copy.errors.dateRequired;
    } else if (formState.date < todayISO) {
      nextErrors.date = copy.errors.datePast;
    }

    if (formState.experienceType === "stay") {
      if (!formState.checkOutDate) {
        nextErrors.checkOutDate = copy.errors.checkOutRequired;
      } else if (formState.date && formState.checkOutDate <= formState.date) {
        nextErrors.checkOutDate = copy.errors.checkOutBeforeCheckIn;
      }
    } else if (!formState.timeSlot) {
      nextErrors.timeSlot = copy.errors.timeRequired;
    }

    if (Number(formState.adults) < 1) {
      nextErrors.adults = copy.errors.adultsMin;
    }

    if (!formState.fullName.trim()) {
      nextErrors.fullName = copy.errors.fullNameRequired;
    }

    const emailTrimmed = formState.email.trim();
    if (!emailTrimmed) {
      nextErrors.email = copy.errors.emailRequired;
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(emailTrimmed)) {
      nextErrors.email = copy.errors.emailInvalid;
    }

    const phoneTrimmed = formState.phone.trim();
    const digitsOnly = phoneTrimmed.replace(/\D/g, "");
    if (!phoneTrimmed) {
      nextErrors.phone = copy.errors.phoneRequired;
    } else if (digitsOnly.length < 8 || digitsOnly.length > 16) {
      nextErrors.phone = copy.errors.phoneInvalid;
    }

    return nextErrors;
  };

  const buildWhatsAppLink = (payload) => {
    const expLabel =
      copy.experiences.find((item) => item.id === payload.experienceType)
        ?.label || payload.experienceType;
    const readableDate = formatReadableDate(payload.date, locale);
    const readableCheckOut =
      payload.experienceType === "stay"
        ? formatReadableDate(payload.checkOutDate, locale)
        : "";
    const guestSummary =
      payload.children > 0
        ? `${payload.adults} ${copy.adultsLabel}, ${payload.children} ${copy.childrenLabel}`
        : `${payload.adults} ${copy.adultsLabel}`;

    const lines = [
      copy.confirmation.whatsappMessageHeader,
      `- ${copy.confirmation.experienceRow}: ${expLabel}`,
      payload.experienceType === "stay"
        ? `- ${copy.confirmation.datesRow}: ${readableDate} -> ${readableCheckOut}`
        : `- ${copy.confirmation.dateRow}: ${readableDate}`,
    ];

    if (payload.experienceType === "stay") {
      lines.push(`- ${copy.confirmation.roomRow}: ${payload.roomPreference}`);
    } else {
      lines.push(`- ${copy.confirmation.timeRow}: ${payload.timeSlot}`);
    }

    lines.push(`- ${copy.confirmation.guestsRow}: ${guestSummary}`);
    lines.push(`- ${copy.confirmation.guestRow}: ${payload.fullName.trim()}`);
    lines.push(`- Email: ${payload.email.trim()}`);
    lines.push(`- WhatsApp / Tel: ${payload.phone.trim()}`);

    if (payload.notes.trim()) {
      lines.push(`- ${copy.confirmation.notesRow}: ${payload.notes.trim()}`);
    }

    const cleanPhone = siteConfig.whatsappNumber.replace(/[^\d]/g, "");
    return `https://wa.me/${cleanPhone}?text=${encodeURIComponent(
      lines.join("\n")
    )}`;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitError("");

    const validationErrors = validateForm();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      const firstErrorKey = Object.keys(validationErrors)[0];
      const firstEl = document.getElementById(`booking-${firstErrorKey}`);
      if (firstEl) {
        firstEl.focus();
      }
      return;
    }

    setErrors({});
    setIsSubmitting(true);

    const snapshot = { ...formState };

    // Anti-spam honeypot: bots filling hidden field get a silent success without hitting PHP
    if (snapshot.websiteHp.trim() !== "") {
      setTimeout(() => {
        setIsSubmitting(false);
        setConfirmedRequest(snapshot);
      }, 450);
      return;
    }

    try {
      const formData = new FormData();
      formData.append("experience", activeExperience.label);
      formData.append("experienceId", snapshot.experienceType);
      formData.append("date", formatReadableDate(snapshot.date, locale));
      if (snapshot.experienceType === "stay") {
        formData.append(
          "checkOut",
          formatReadableDate(snapshot.checkOutDate, locale)
        );
        formData.append("roomPreference", snapshot.roomPreference);
      } else {
        formData.append("timeSlot", snapshot.timeSlot);
      }
      formData.append("adults", String(snapshot.adults));
      formData.append("children", String(snapshot.children));
      formData.append("name", snapshot.fullName.trim());
      formData.append("email", snapshot.email.trim());
      formData.append("phone", snapshot.phone.trim());
      formData.append("notes", snapshot.notes.trim());
      formData.append("locale", locale);
      formData.append("website", snapshot.websiteHp);

      const response = await fetch(BOOKING_ENDPOINT, {
        method: "POST",
        body: formData,
      });

      if (!response.ok) {
        throw new Error(`HTTP ${response.status}`);
      }

      const result = await response.json();
      if (!result || result.success !== true) {
        throw new Error(result?.error || "Booking request failed");
      }

      setConfirmedRequest(snapshot);
      if (statusRef.current) {
        statusRef.current.scrollIntoView({
          behavior: "smooth",
          block: "nearest",
        });
      }
    } catch {
      setSubmitError(copy.errors.serverError);
    } finally {
      setIsSubmitting(false);
    }
  };

  const resetForm = () => {
    setConfirmedRequest(null);
    setSubmitError("");
    setErrors({});
    setFormState((prev) => ({
      ...prev,
      notes: "",
    }));
  };

  const getTimeFieldLabel = () => {
    if (formState.experienceType === "daypass") return copy.arrivalWindowLabel;
    if (formState.experienceType === "event") return copy.eventWindowLabel;
    return copy.timeLabel;
  };

  const inputBaseClass =
    "w-full min-h-[44px] rounded-lg border bg-white px-3.5 py-2.5 text-sm text-casa-black placeholder:text-casa-black/45 transition-colors focus:outline-none focus:ring-2 focus:ring-casa-scarlet/15";

  return (
    <div
      id="booking-form"
      className="scroll-mt-24 rounded-2xl border border-[#DFD5C7] bg-[#FAF7F2] p-5 sm:p-8 lg:p-10 shadow-[0_14px_40px_rgba(66,65,68,0.06)]"
    >
      {/* Live status container for screen readers & visible confirmations */}
      <div ref={statusRef} aria-live="polite" aria-atomic="true">
        {confirmedRequest ? (
          <div className="space-y-6">
            <div className="flex flex-col items-start gap-3">
              <span className="inline-flex items-center gap-2 rounded-full bg-casa-scarlet/10 px-3.5 py-1 text-[11px] uppercase tracking-[0.2em] font-medium text-casa-scarlet">
                <FaCheckCircle aria-hidden="true" />
                {copy.confirmation.eyebrow}
              </span>
              <h2 className="font-canela text-2xl sm:text-3xl text-casa-black leading-snug">
                {copy.confirmation.title}
              </h2>
              <p className="text-sm text-casa-black/80 font-light leading-relaxed">
                {copy.confirmation.subtitle}
              </p>
            </div>

            {/* Guest Request Summary */}
            <div className="rounded-xl border border-[#E4DACB] bg-white/85 p-5 space-y-3 text-sm">
              <h3 className="font-canela text-lg text-casa-scarlet border-b border-[#EDE5D9] pb-2">
                {copy.confirmation.summaryTitle}
              </h3>
              <dl className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-3 text-sm">
                <div>
                  <dt className="text-[11px] uppercase tracking-wider text-casa-black/55">
                    {copy.confirmation.experienceRow}
                  </dt>
                  <dd className="font-medium text-casa-black mt-0.5">
                    {
                      copy.experiences.find(
                        (item) => item.id === confirmedRequest.experienceType
                      )?.label
                    }
                  </dd>
                </div>

                <div>
                  <dt className="text-[11px] uppercase tracking-wider text-casa-black/55">
                    {confirmedRequest.experienceType === "stay"
                      ? copy.confirmation.datesRow
                      : copy.confirmation.dateRow}
                  </dt>
                  <dd className="font-medium text-casa-black mt-0.5">
                    {confirmedRequest.experienceType === "stay"
                      ? `${formatReadableDate(
                          confirmedRequest.date,
                          locale
                        )} → ${formatReadableDate(
                          confirmedRequest.checkOutDate,
                          locale
                        )}`
                      : formatReadableDate(confirmedRequest.date, locale)}
                  </dd>
                </div>

                <div>
                  <dt className="text-[11px] uppercase tracking-wider text-casa-black/55">
                    {confirmedRequest.experienceType === "stay"
                      ? copy.confirmation.roomRow
                      : copy.confirmation.timeRow}
                  </dt>
                  <dd className="font-medium text-casa-black mt-0.5">
                    {confirmedRequest.experienceType === "stay"
                      ? confirmedRequest.roomPreference
                      : confirmedRequest.timeSlot}
                  </dd>
                </div>

                <div>
                  <dt className="text-[11px] uppercase tracking-wider text-casa-black/55">
                    {copy.confirmation.guestsRow}
                  </dt>
                  <dd className="font-medium text-casa-black mt-0.5">
                    {confirmedRequest.adults} {copy.adultsLabel}
                    {confirmedRequest.children > 0
                      ? `, ${confirmedRequest.children} ${copy.childrenLabel}`
                      : ""}
                  </dd>
                </div>

                <div>
                  <dt className="text-[11px] uppercase tracking-wider text-casa-black/55">
                    {copy.confirmation.guestRow}
                  </dt>
                  <dd className="font-medium text-casa-black mt-0.5">
                    {confirmedRequest.fullName}
                  </dd>
                </div>

                <div>
                  <dt className="text-[11px] uppercase tracking-wider text-casa-black/55">
                    {copy.confirmation.contactRow}
                  </dt>
                  <dd className="font-medium text-casa-black mt-0.5 break-all">
                    {confirmedRequest.phone} · {confirmedRequest.email}
                  </dd>
                </div>

                {confirmedRequest.notes.trim() && (
                  <div className="sm:col-span-2">
                    <dt className="text-[11px] uppercase tracking-wider text-casa-black/55">
                      {copy.confirmation.notesRow}
                    </dt>
                    <dd className="font-light text-casa-black/85 mt-0.5 whitespace-pre-line">
                      {confirmedRequest.notes}
                    </dd>
                  </div>
                )}
              </dl>
            </div>

            {/* Secondary WhatsApp CTA pre-filled with exact booking details */}
            <div className="rounded-xl bg-[#EDE5D9]/65 border border-casa-scarlet/15 p-4 sm:p-5 space-y-3">
              <p className="text-xs sm:text-sm font-light text-casa-black/85">
                {copy.confirmation.whatsappHint}
              </p>
              <div className="flex flex-col sm:flex-row gap-3">
                <a
                  href={buildWhatsAppLink(confirmedRequest)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2.5 min-h-[46px] rounded-full bg-casa-scarlet px-6 py-3 text-xs uppercase tracking-[0.18em] font-medium text-casa-background hover:bg-[#822f1c] transition-colors"
                >
                  <FaWhatsapp className="text-base" aria-hidden="true" />
                  {copy.confirmation.whatsappButton}
                </a>
                <button
                  type="button"
                  onClick={resetForm}
                  className="inline-flex items-center justify-center min-h-[46px] rounded-full border border-casa-scarlet/45 px-6 py-3 text-xs uppercase tracking-[0.18em] font-medium text-casa-scarlet hover:bg-casa-scarlet/5 transition-colors cursor-pointer"
                >
                  {copy.confirmation.newRequestButton}
                </button>
              </div>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} noValidate className="space-y-6">
            {/* Form Card Header */}
            <div className="space-y-1.5 border-b border-[#E7DEC9] pb-5">
              <p className="text-[11px] uppercase tracking-[0.22em] text-casa-scarlet font-medium">
                {copy.cardEyebrow}
              </p>
              <h2 className="font-canela text-2xl sm:text-3xl text-casa-black">
                {copy.cardTitle}
              </h2>
              <p className="text-sm font-light text-casa-black/75">
                {copy.cardSubtitle}
              </p>
            </div>

            {/* Honeypot field hidden from human visitors */}
            <div
              className="absolute -left-[9999px] h-0 w-0 overflow-hidden"
              aria-hidden="true"
            >
              <label htmlFor="booking-website-hp">Website</label>
              <input
                id="booking-website-hp"
                name="website_hp"
                type="text"
                tabIndex={-1}
                autoComplete="off"
                value={formState.websiteHp}
                onChange={(e) => handleFieldChange("websiteHp", e.target.value)}
              />
            </div>

            {/* 1. Experience Type (Segmented Pills) */}
            <fieldset className="space-y-2.5">
              <legend className="text-xs uppercase tracking-[0.18em] font-medium text-casa-black/85">
                {copy.experienceLabel}
              </legend>
              <div
                role="radiogroup"
                aria-label={copy.experienceLabel}
                className="grid grid-cols-1 sm:grid-cols-2 gap-2.5"
              >
                {copy.experiences.map((exp) => {
                  const selected = formState.experienceType === exp.id;
                  return (
                    <button
                      key={exp.id}
                      type="button"
                      role="radio"
                      aria-checked={selected}
                      onClick={() => handleExperienceChange(exp.id)}
                      className={`text-left min-h-[56px] rounded-xl border px-4 py-3 transition-all cursor-pointer ${
                        selected
                          ? "border-casa-scarlet bg-casa-scarlet text-casa-background shadow-xs"
                          : "border-[#DDD3C3] bg-white/80 text-casa-black hover:border-casa-scarlet/50 hover:bg-white"
                      }`}
                    >
                      <span className="block text-sm font-medium leading-snug">
                        {exp.label}
                      </span>
                      <span
                        className={`block text-xs mt-0.5 font-light ${
                          selected
                            ? "text-casa-background/85"
                            : "text-casa-black/65"
                        }`}
                      >
                        {exp.shortDesc}
                      </span>
                    </button>
                  );
                })}
              </div>
            </fieldset>

            {/* 2 & 3. Date + Conditional Time / Arrival Window / Check-out */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label
                  htmlFor="booking-date"
                  className="block text-xs uppercase tracking-[0.16em] font-medium text-casa-black/85 mb-1.5"
                >
                  {formState.experienceType === "stay"
                    ? copy.checkInLabel
                    : copy.dateLabel}{" "}
                  <span className="text-casa-scarlet" aria-hidden="true">
                    *
                  </span>
                </label>
                <input
                  id="booking-date"
                  name="date"
                  type="date"
                  min={todayISO}
                  required
                  value={formState.date}
                  onChange={(e) => handleFieldChange("date", e.target.value)}
                  aria-invalid={Boolean(errors.date)}
                  aria-describedby={
                    errors.date ? "booking-date-error" : undefined
                  }
                  className={`${inputBaseClass} ${
                    errors.date
                      ? "border-casa-scarlet"
                      : "border-[#D8CEBE] focus:border-casa-scarlet"
                  }`}
                />
                {errors.date && (
                  <p
                    id="booking-date-error"
                    className="mt-1.5 text-xs text-casa-scarlet"
                  >
                    {errors.date}
                  </p>
                )}
              </div>

              {formState.experienceType === "stay" ? (
                <div>
                  <label
                    htmlFor="booking-checkOutDate"
                    className="block text-xs uppercase tracking-[0.16em] font-medium text-casa-black/85 mb-1.5"
                  >
                    {copy.checkOutLabel}{" "}
                    <span className="text-casa-scarlet" aria-hidden="true">
                      *
                    </span>
                  </label>
                  <input
                    id="booking-checkOutDate"
                    name="checkOutDate"
                    type="date"
                    min={minCheckOutISO}
                    required
                    value={formState.checkOutDate}
                    onChange={(e) =>
                      handleFieldChange("checkOutDate", e.target.value)
                    }
                    aria-invalid={Boolean(errors.checkOutDate)}
                    aria-describedby={
                      errors.checkOutDate
                        ? "booking-checkOutDate-error"
                        : undefined
                    }
                    className={`${inputBaseClass} ${
                      errors.checkOutDate
                        ? "border-casa-scarlet"
                        : "border-[#D8CEBE] focus:border-casa-scarlet"
                    }`}
                  />
                  {errors.checkOutDate && (
                    <p
                      id="booking-checkOutDate-error"
                      className="mt-1.5 text-xs text-casa-scarlet"
                    >
                      {errors.checkOutDate}
                    </p>
                  )}
                </div>
              ) : (
                <div>
                  <label
                    htmlFor="booking-timeSlot"
                    className="block text-xs uppercase tracking-[0.16em] font-medium text-casa-black/85 mb-1.5"
                  >
                    {getTimeFieldLabel()}{" "}
                    <span className="text-casa-scarlet" aria-hidden="true">
                      *
                    </span>
                  </label>
                  <select
                    id="booking-timeSlot"
                    name="timeSlot"
                    required
                    value={formState.timeSlot}
                    onChange={(e) =>
                      handleFieldChange("timeSlot", e.target.value)
                    }
                    aria-invalid={Boolean(errors.timeSlot)}
                    aria-describedby={
                      errors.timeSlot ? "booking-timeSlot-error" : undefined
                    }
                    className={`${inputBaseClass} ${
                      errors.timeSlot
                        ? "border-casa-scarlet"
                        : "border-[#D8CEBE] focus:border-casa-scarlet"
                    }`}
                  >
                    {activeTimeSlots.map((slot) => (
                      <option key={slot.value} value={slot.value}>
                        {slot.label}
                      </option>
                    ))}
                  </select>
                  {errors.timeSlot && (
                    <p
                      id="booking-timeSlot-error"
                      className="mt-1.5 text-xs text-casa-scarlet"
                    >
                      {errors.timeSlot}
                    </p>
                  )}
                </div>
              )}
            </div>

            {/* Optional Room Preference when Stay is selected */}
            {formState.experienceType === "stay" && (
              <div>
                <label
                  htmlFor="booking-roomPreference"
                  className="block text-xs uppercase tracking-[0.16em] font-medium text-casa-black/85 mb-1.5"
                >
                  {copy.roomPreferenceLabel}
                </label>
                <select
                  id="booking-roomPreference"
                  name="roomPreference"
                  value={formState.roomPreference}
                  onChange={(e) =>
                    handleFieldChange("roomPreference", e.target.value)
                  }
                  className={`${inputBaseClass} border-[#D8CEBE] focus:border-casa-scarlet`}
                >
                  {copy.roomOptions.map((room) => (
                    <option key={room.value} value={room.value}>
                      {room.label}
                    </option>
                  ))}
                </select>
              </div>
            )}

            {/* 4. Number of Guests (Adults & Children Steppers) */}
            <div className="space-y-2">
              <span className="block text-xs uppercase tracking-[0.16em] font-medium text-casa-black/85">
                {copy.guestsLabel}
              </span>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {/* Adults Stepper */}
                <div className="flex items-center justify-between rounded-lg border border-[#D8CEBE] bg-white px-3.5 py-2 min-h-[52px]">
                  <label
                    htmlFor="booking-adults"
                    className="text-sm font-normal text-casa-black"
                  >
                    {copy.adultsLabel}
                  </label>
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => adjustGuests("adults", -1)}
                      disabled={formState.adults <= 1}
                      aria-label={`${copy.decreaseAria} ${copy.adultsLabel}`}
                      className="h-9 w-9 rounded-full border border-[#D8CEBE] text-casa-black flex items-center justify-center text-base hover:border-casa-scarlet hover:text-casa-scarlet disabled:opacity-35 transition-colors cursor-pointer"
                    >
                      −
                    </button>
                    <input
                      id="booking-adults"
                      name="adults"
                      type="number"
                      min={1}
                      max={maxAdults}
                      value={formState.adults}
                      onChange={(e) => {
                        const parsed = parseInt(e.target.value, 10);
                        handleFieldChange(
                          "adults",
                          Number.isNaN(parsed)
                            ? 1
                            : Math.min(maxAdults, Math.max(1, parsed))
                        );
                      }}
                      className="w-11 text-center text-sm font-medium text-casa-black bg-transparent focus:outline-none"
                    />
                    <button
                      type="button"
                      onClick={() => adjustGuests("adults", 1)}
                      disabled={formState.adults >= maxAdults}
                      aria-label={`${copy.increaseAria} ${copy.adultsLabel}`}
                      className="h-9 w-9 rounded-full border border-[#D8CEBE] text-casa-black flex items-center justify-center text-base hover:border-casa-scarlet hover:text-casa-scarlet disabled:opacity-35 transition-colors cursor-pointer"
                    >
                      +
                    </button>
                  </div>
                </div>

                {/* Children Stepper */}
                <div className="flex items-center justify-between rounded-lg border border-[#D8CEBE] bg-white px-3.5 py-2 min-h-[52px]">
                  <label
                    htmlFor="booking-children"
                    className="text-sm font-normal text-casa-black"
                  >
                    {copy.childrenLabel}
                  </label>
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => adjustGuests("children", -1)}
                      disabled={formState.children <= 0}
                      aria-label={`${copy.decreaseAria} ${copy.childrenLabel}`}
                      className="h-9 w-9 rounded-full border border-[#D8CEBE] text-casa-black flex items-center justify-center text-base hover:border-casa-scarlet hover:text-casa-scarlet disabled:opacity-35 transition-colors cursor-pointer"
                    >
                      −
                    </button>
                    <input
                      id="booking-children"
                      name="children"
                      type="number"
                      min={0}
                      max={20}
                      value={formState.children}
                      onChange={(e) => {
                        const parsed = parseInt(e.target.value, 10);
                        handleFieldChange(
                          "children",
                          Number.isNaN(parsed)
                            ? 0
                            : Math.min(20, Math.max(0, parsed))
                        );
                      }}
                      className="w-11 text-center text-sm font-medium text-casa-black bg-transparent focus:outline-none"
                    />
                    <button
                      type="button"
                      onClick={() => adjustGuests("children", 1)}
                      disabled={formState.children >= 20}
                      aria-label={`${copy.increaseAria} ${copy.childrenLabel}`}
                      className="h-9 w-9 rounded-full border border-[#D8CEBE] text-casa-black flex items-center justify-center text-base hover:border-casa-scarlet hover:text-casa-scarlet disabled:opacity-35 transition-colors cursor-pointer"
                    >
                      +
                    </button>
                  </div>
                </div>
              </div>
              {errors.adults && (
                <p className="text-xs text-casa-scarlet">{errors.adults}</p>
              )}
            </div>

            {/* 5. Full Name */}
            <div>
              <label
                htmlFor="booking-fullName"
                className="block text-xs uppercase tracking-[0.16em] font-medium text-casa-black/85 mb-1.5"
              >
                {copy.fullNameLabel}{" "}
                <span className="text-casa-scarlet" aria-hidden="true">
                  *
                </span>
              </label>
              <input
                id="booking-fullName"
                name="fullName"
                type="text"
                autoComplete="name"
                required
                placeholder={copy.fullNamePlaceholder}
                value={formState.fullName}
                onChange={(e) => handleFieldChange("fullName", e.target.value)}
                aria-invalid={Boolean(errors.fullName)}
                aria-describedby={
                  errors.fullName ? "booking-fullName-error" : undefined
                }
                className={`${inputBaseClass} ${
                  errors.fullName
                    ? "border-casa-scarlet"
                    : "border-[#D8CEBE] focus:border-casa-scarlet"
                }`}
              />
              {errors.fullName && (
                <p
                  id="booking-fullName-error"
                  className="mt-1.5 text-xs text-casa-scarlet"
                >
                  {errors.fullName}
                </p>
              )}
            </div>

            {/* 6 & 7. Email + Phone / WhatsApp */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label
                  htmlFor="booking-email"
                  className="block text-xs uppercase tracking-[0.16em] font-medium text-casa-black/85 mb-1.5"
                >
                  {copy.emailLabel}{" "}
                  <span className="text-casa-scarlet" aria-hidden="true">
                    *
                  </span>
                </label>
                <input
                  id="booking-email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  required
                  placeholder={copy.emailPlaceholder}
                  value={formState.email}
                  onChange={(e) => handleFieldChange("email", e.target.value)}
                  aria-invalid={Boolean(errors.email)}
                  aria-describedby={
                    errors.email ? "booking-email-error" : undefined
                  }
                  className={`${inputBaseClass} ${
                    errors.email
                      ? "border-casa-scarlet"
                      : "border-[#D8CEBE] focus:border-casa-scarlet"
                  }`}
                />
                {errors.email && (
                  <p
                    id="booking-email-error"
                    className="mt-1.5 text-xs text-casa-scarlet"
                  >
                    {errors.email}
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="booking-phone"
                  className="block text-xs uppercase tracking-[0.16em] font-medium text-casa-black/85 mb-1.5"
                >
                  {copy.phoneLabel}{" "}
                  <span className="text-casa-scarlet" aria-hidden="true">
                    *
                  </span>
                </label>
                <input
                  id="booking-phone"
                  name="phone"
                  type="tel"
                  autoComplete="tel"
                  required
                  placeholder={copy.phonePlaceholder}
                  value={formState.phone}
                  onChange={(e) => handleFieldChange("phone", e.target.value)}
                  aria-invalid={Boolean(errors.phone)}
                  aria-describedby={
                    errors.phone ? "booking-phone-error" : "booking-phone-hint"
                  }
                  className={`${inputBaseClass} ${
                    errors.phone
                      ? "border-casa-scarlet"
                      : "border-[#D8CEBE] focus:border-casa-scarlet"
                  }`}
                />
                {errors.phone ? (
                  <p
                    id="booking-phone-error"
                    className="mt-1.5 text-xs text-casa-scarlet"
                  >
                    {errors.phone}
                  </p>
                ) : (
                  <p
                    id="booking-phone-hint"
                    className="mt-1.5 text-[11px] font-light text-casa-black/60"
                  >
                    {copy.phoneHelper}
                  </p>
                )}
              </div>
            </div>

            {/* 8. Special Requests / Dietary Notes */}
            <div>
              <label
                htmlFor="booking-notes"
                className="block text-xs uppercase tracking-[0.16em] font-medium text-casa-black/85 mb-1.5"
              >
                {copy.notesLabel}{" "}
                <span className="normal-case tracking-normal font-light text-casa-black/55">
                  {copy.notesOptional}
                </span>
              </label>
              <textarea
                id="booking-notes"
                name="notes"
                rows={3}
                placeholder={copy.notesPlaceholder}
                value={formState.notes}
                onChange={(e) => handleFieldChange("notes", e.target.value)}
                className="w-full rounded-lg border border-[#D8CEBE] bg-white px-3.5 py-2.5 text-sm text-casa-black placeholder:text-casa-black/45 transition-colors focus:border-casa-scarlet focus:outline-none focus:ring-2 focus:ring-casa-scarlet/15"
              />
            </div>

            {/* Graceful server-error fallback with direct pre-filled WhatsApp rescue CTA */}
            {submitError && (
              <div
                role="alert"
                className="rounded-xl border border-casa-scarlet/35 bg-casa-scarlet/6 p-4 space-y-3"
              >
                <p className="text-xs sm:text-sm text-casa-scarlet leading-relaxed">
                  {submitError}
                </p>
                <a
                  href={buildWhatsAppLink(formState)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 min-h-[44px] rounded-full bg-casa-scarlet px-5 py-2.5 text-xs uppercase tracking-[0.18em] font-medium text-casa-background hover:bg-[#822f1c] transition-colors"
                >
                  <FaWhatsapp className="text-base" aria-hidden="true" />
                  {copy.confirmation.whatsappButton}
                </a>
              </div>
            )}

            {/* 9. Submit Button */}
            <div className="pt-1 space-y-3">
              <button
                type="submit"
                disabled={isSubmitting}
                aria-busy={isSubmitting}
                className="w-full min-h-[50px] rounded-full bg-casa-scarlet px-7 py-3.5 text-xs sm:text-[13px] uppercase tracking-[0.22em] font-medium text-casa-background hover:bg-[#822f1c] disabled:opacity-70 transition-colors flex items-center justify-center gap-2.5 cursor-pointer"
              >
                {isSubmitting ? (
                  <>
                    <FaSpinner className="animate-spin" aria-hidden="true" />
                    {copy.submittingLabel}
                  </>
                ) : (
                  copy.submitLabel
                )}
              </button>

              <p className="text-center text-[11px] font-light text-casa-black/65 leading-relaxed">
                {copy.privacyNote}{" "}
                <Link
                  href={copy.privacyHref}
                  className="text-casa-scarlet underline underline-offset-2 hover:opacity-80"
                >
                  {copy.privacyLinkLabel}
                </Link>
                .
              </p>
            </div>
          </form>
        )}
      </div>
    </div>
  );
};

export default BookingForm;
