"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm, useWatch } from "react-hook-form";
import { toast } from "sonner";
import { ErrorState } from "@/components/shared/ErrorState";
import { Button } from "@/components/ui/button";
import { apiFetch } from "@/lib/api";
import { EVENT_TYPES } from "@/lib/constants";
import { getDhakaDate } from "@/lib/dates";
import { showFieldErrors } from "@/lib/formErrors";
import { createBookingFormSchema, getTotalError } from "@/lib/schemas/booking";
import { BookingFields } from "./BookingFields";
import { getSentRequestHref } from "./bookingPaths";
import { PackageGone } from "./PackageGone";
import { getLiveTotal, TotalBar, TotalPanel } from "./TotalPanel";


// The package was hidden, removed or switched off while the form was open.
const PACKAGE_GONE_CODES = ["PACKAGE_UNAVAILABLE", "NOT_FOUND"];

/** `plan` holds what the visitor already chose on the pages before. */
function getStartValues({ category, minGuests }, plan) {
  return {
    eventType: EVENT_TYPES.includes(category?.name) ? category.name : "",
    eventDate: plan.eventDate > getDhakaDate() ? plan.eventDate : "",
    location: "",
    guests: Math.max(plan.guests ?? 0, minGuests),
    specialRequirements: "",
  };
}

/** False when a price changed meanwhile, or when an earlier try had already arrived with other values. */
function isSameRequest(booking, values, total) {
  const names = ["eventType", "eventDate", "location", "guests", "specialRequirements"];
  return booking.total === total && names.every((name) => booking[name] === values[name]);
}

/** Sends one booking request for `item`. The body holds no total: the server works it out. */
export function BookingForm({ item, plan }) {
  const router = useRouter();
  const [minDate] = useState(() => getDhakaDate(1));
  // One id for one request. A second click or a retry sends the same id, so the server saves one booking.
  const [requestId, setRequestId] = useState(() => crypto.randomUUID());
  const [isSent, setIsSent] = useState(false);
  const [sendError, setSendError] = useState(null);
  const form = useForm({
    resolver: zodResolver(createBookingFormSchema(item)),
    defaultValues: getStartValues(item, plan),
  });
  const { reset } = form;
  const { isSubmitting } = form.formState;
  const guests = useWatch({ control: form.control, name: "guests" });
  const total = getLiveTotal({ guests, pricePerPerson: item.pricePerPerson });

  // Next.js keeps a left page in memory. After a sent request, the next visit starts a new one.
  useEffect(() => {
    if (!isSent) return undefined;
    return () => {
      setRequestId(crypto.randomUUID());
      reset();
      setIsSent(false);
    };
  }, [isSent, reset]);

  async function handleSend(values) {
    setSendError(null);
    try {
      const { data } = await apiFetch("/bookings", {
        method: "POST",
        body: { ...values, requestId, packageId: item.id },
      });
      setIsSent(true);
      toast.success("Your request is sent.");
      router.push(getSentRequestHref(data.id, isSameRequest(data, values, total)));
    } catch (error) {
      if (!showFieldErrors(error, form)) setSendError(error);
    }
  }

  if (PACKAGE_GONE_CODES.includes(sendError?.code)) {
    return <PackageGone message={sendError.message} categoryName={item.category?.name} />;
  }

  const submit = form.handleSubmit(handleSend);
  const sendButton = {
    type: "submit",
    isLoading: isSubmitting,
    disabled: isSent || (total !== null && Boolean(getTotalError(total))),
    children: "Send request",
  };

  return (
    <form
      noValidate
      onSubmit={submit}
      className="grid grid-cols-[minmax(0,1fr)] gap-6 lg:grid-cols-[minmax(0,1fr)_22rem] lg:items-start lg:gap-10"
    >
      <fieldset disabled={isSubmitting || isSent} className="grid min-w-0 gap-5">
        <legend className="sr-only">Event details</legend>
        <BookingFields form={form} minGuests={item.minGuests} minDate={minDate} />
        {sendError && (
          <ErrorState title="Your request was not sent" error={sendError} onRetry={submit} isRetrying={isSubmitting} />
        )}
      </fieldset>
      <TotalPanel item={item} guests={guests} total={total}>
        <Button {...sendButton} className="w-full" />
      </TotalPanel>
      <TotalBar total={total}>
        <Button {...sendButton} />
      </TotalBar>
    </form>
  );
}
