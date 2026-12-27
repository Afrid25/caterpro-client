"use client";

import { useState } from "react";
import { FormField } from "@/components/shared/FormField";
import { Button } from "@/components/ui/button";
import { EVENT_TYPES, MAX_GUESTS } from "@/lib/constants";

const MIN_BUDGET = 100;
const MAX_BUDGET = 999999999;
const EMPTY = { eventType: "", guests: "", budget: "", preferences: "" };

function toNeeds({ eventType, guests, budget, preferences }) {
  return {
    ...(eventType && { eventType }),
    ...(guests && { guests: Number(guests) }),
    ...(budget && { budget: Number(budget) }),
    ...(preferences.trim() && { preferences: preferences.trim() }),
  };
}

/** The same needs as a message, so the chat shows what was asked. */
function toMessage({ eventType, guests, budget, preferences }) {
  const details = [
    eventType && `${eventType} event`,
    guests && `${guests} guests`,
    budget && `budget ${budget.toLocaleString("en-US")} BDT`,
    preferences && `food: ${preferences}`,
  ].filter(Boolean);
  return `Please suggest a package. ${details.join(", ")}.`;
}

/** For people who would rather fill in a form than write. Every field is optional. */
export function NeedsForm({ onSend }) {
  const [values, setValues] = useState(EMPTY);
  const needs = toNeeds(values);
  const fieldProps = (name) => ({
    id: `assistant-${name}`,
    value: values[name],
    onChange: (event) => setValues({ ...values, [name]: event.target.value }),
  });

  function handleSubmit(event) {
    event.preventDefault();
    onSend(toMessage(needs), needs);
  }

  return (
    <details className="rounded-lg border px-3">
      <summary className="flex min-h-11 cursor-pointer items-center rounded-lg font-semibold outline-none focus-visible:ring-3 focus-visible:ring-ring/50">
        Or fill in a short form
      </summary>
      <form onSubmit={handleSubmit} className="grid gap-4 pt-2 pb-4">
        <FormField as="select" label="Event type" {...fieldProps("eventType")}>
          <option value="">Any</option>
          {EVENT_TYPES.map((type) => (
            <option key={type}>{type}</option>
          ))}
        </FormField>
        <div className="grid grid-cols-2 gap-3">
          <FormField label="Guests" type="number" inputMode="numeric" min={1} max={MAX_GUESTS} step={1} {...fieldProps("guests")} />
          <FormField label="Total budget (৳)" type="number" inputMode="numeric" min={MIN_BUDGET} max={MAX_BUDGET} step={1} {...fieldProps("budget")} />
        </div>
        <FormField label="Food preferences" placeholder="Chicken, no beef" maxLength={200} {...fieldProps("preferences")} />
        <Button type="submit" variant="outline" disabled={Object.keys(needs).length === 0}>
          Find packages
        </Button>
      </form>
    </details>
  );
}
