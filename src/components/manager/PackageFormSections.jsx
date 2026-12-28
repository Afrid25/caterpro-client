"use client";

import { Controller } from "react-hook-form";
import { FormField } from "@/components/shared/FormField";
import { MAX_GUESTS, MAX_PRICE } from "@/lib/constants";
import { PhotosField } from "./PhotosField";

export function FormSection({ title, hint, children }) {
  return (
    <section className="grid gap-5 rounded-xl border bg-card p-4 shadow-card md:p-6">
      <div>
        <h2 className="text-lg font-semibold">{title}</h2>
        {hint && <p className="mt-1 text-sm text-muted-foreground">{hint}</p>}
      </div>
      {children}
    </section>
  );
}

export function BasicsSection({ form, categories }) {
  const { errors } = form.formState;
  return (
    <FormSection title="Basics">
      <FormField id="name" label="Package name" error={errors.name?.message} {...form.register("name")} />
      <FormField
        as="select"
        id="categoryId"
        label="Category"
        error={errors.categoryId?.message}
        {...form.register("categoryId")}
      >
        <option value="">Choose one</option>
        {categories.map(({ id, name }) => (
          <option key={id} value={id}>
            {name}
          </option>
        ))}
      </FormField>
      <FormField
        id="shortDescription"
        label="Short description"
        hint="One sentence for the package card."
        error={errors.shortDescription?.message}
        {...form.register("shortDescription")}
      />
      <FormField
        as="textarea"
        id="description"
        label="Full description"
        error={errors.description?.message}
        {...form.register("description")}
      />
    </FormSection>
  );
}

export function PhotosSection({ form, onUploadingChange, isUploading }) {
  const error = form.formState.errors.images;
  return (
    <FormSection title="Photos" hint="Up to 5 photos. The first one is shown on the package card.">
      <Controller
        control={form.control}
        name="images"
        render={({ field }) => (
          <PhotosField
            value={field.value}
            onChange={(urls) => {
              field.onChange(urls);
              form.clearErrors("images");
            }}
            onUploadingChange={onUploadingChange}
            isUploading={isUploading}
            error={error?.message ?? error?.root?.message ?? error?.find?.(Boolean)?.message}
          />
        )}
      />
    </FormSection>
  );
}

export function PriceSection({ form }) {
  const { errors } = form.formState;
  return (
    <FormSection title="Price and guests">
      <div className="grid gap-5 md:grid-cols-2">
        <FormField
          id="pricePerPerson"
          type="number"
          inputMode="numeric"
          min={1}
          max={MAX_PRICE}
          label="Price per person (৳)"
          hint="This is the final price. Customers cannot change it."
          error={errors.pricePerPerson?.message}
          {...form.register("pricePerPerson", { valueAsNumber: true })}
        />
        <FormField
          id="minGuests"
          type="number"
          inputMode="numeric"
          min={1}
          max={MAX_GUESTS}
          label="Minimum guests"
          error={errors.minGuests?.message}
          {...form.register("minGuests", { valueAsNumber: true })}
        />
      </div>
    </FormSection>
  );
}

export function ExtraSection({ form }) {
  return (
    <FormSection title="Extra information and availability">
      <FormField
        as="textarea"
        id="additionalInfo"
        label="Extra information (optional)"
        hint="For example what you need at the venue."
        error={form.formState.errors.additionalInfo?.message}
        {...form.register("additionalInfo")}
      />
      <label className="flex min-h-11 items-center gap-3 font-medium">
        <input type="checkbox" className="size-5 shrink-0 accent-primary" {...form.register("isAvailable")} />
        Customers can book this package now
      </label>
    </FormSection>
  );
}
