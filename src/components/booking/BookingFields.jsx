import { FormField } from "@/components/shared/FormField";
import { EVENT_TYPES, MAX_GUESTS } from "@/lib/constants";

/** The inputs of a request. There is no field for a price: it is fixed. */
export function BookingFields({ form, minGuests, minDate }) {
  const { errors } = form.formState;

  return (
    <div className="grid gap-5 md:grid-cols-2">
      <FormField
        as="select"
        id="eventType"
        label="Event type"
        error={errors.eventType?.message}
        {...form.register("eventType")}
      >
        <option value="">Choose one</option>
        {EVENT_TYPES.map((type) => (
          <option key={type}>{type}</option>
        ))}
      </FormField>
      <FormField
        id="eventDate"
        label="Event date"
        type="date"
        min={minDate}
        error={errors.eventDate?.message}
        {...form.register("eventDate")}
      />
      <FormField
        id="guests"
        label="Number of guests"
        type="number"
        inputMode="numeric"
        min={minGuests}
        max={MAX_GUESTS}
        hint={`At least ${minGuests} guests.`}
        error={errors.guests?.message}
        {...form.register("guests", { valueAsNumber: true })}
      />
      <FormField
        id="location"
        label="Event location"
        hint="House or hall, road and area."
        autoComplete="off"
        maxLength={200}
        error={errors.location?.message}
        {...form.register("location")}
      />
      <FormField
        as="textarea"
        id="specialRequirements"
        label="Special instructions (optional)"
        hint="Allergies, serving time or anything the caterer should know."
        maxLength={1000}
        className="md:col-span-2"
        error={errors.specialRequirements?.message}
        {...form.register("specialRequirements")}
      />
    </div>
  );
}
