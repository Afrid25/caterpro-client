"use client";

import { useState } from "react";
import { FormField } from "@/components/shared/FormField";
import { Button } from "@/components/ui/button";
import { MAX_PRICE } from "@/lib/constants";
import { readNumber } from "./packageQuery";

function CategoryFilter({ id, value, categories, onChange }) {
  const isUnknown = value && !categories.some(({ slug }) => slug === value);
  return (
    <FormField as="select" id={id} label="Category" value={value} onChange={(event) => onChange(event.target.value)}>
      <option value="">All categories</option>
      {isUnknown && <option value={value}>This category is gone</option>}
      {categories.map(({ slug, name, packageCount }) => (
        <option key={slug} value={slug}>
          {name} ({packageCount})
        </option>
      ))}
    </FormField>
  );
}

/** Gives `{ minPrice, maxPrice }`, or an error message. An empty box means no limit. */
function readPrices(formData) {
  const texts = ["minPrice", "maxPrice"].map((name) => String(formData.get(name)).trim());
  const [minPrice, maxPrice] = texts.map((text) => readNumber(text, 0, MAX_PRICE));
  if (texts.some((text, index) => text && [minPrice, maxPrice][index] === null)) {
    return { error: `Use whole numbers from 0 to ${MAX_PRICE.toLocaleString("en-US")}.` };
  }
  if (minPrice !== null && maxPrice !== null && minPrice > maxPrice) {
    return { error: "The lowest price is above the highest price." };
  }
  return { prices: { minPrice, maxPrice } };
}

function PriceFilter({ id, minPrice, maxPrice, onApply, hasButton }) {
  const [error, setError] = useState("");

  function handleSubmit(event) {
    event.preventDefault();
    const { prices, error: message = "" } = readPrices(new FormData(event.currentTarget));
    setError(message);
    if (prices) onApply(prices);
  }

  // A browser hides letters in a number input from the form, so these are text inputs.
  const inputProps = { inputMode: "numeric", autoComplete: "off", maxLength: 6 };
  return (
    <form id={id} noValidate onSubmit={handleSubmit}>
      <fieldset>
        <legend className="mb-2 font-medium">Price per person (৳)</legend>
        <div className="grid grid-cols-2 gap-3">
          <FormField
            id={`${id}-min`}
            name="minPrice"
            label="Lowest"
            className="text-sm"
            defaultValue={minPrice ?? ""}
            {...inputProps}
          />
          <FormField
            id={`${id}-max`}
            name="maxPrice"
            label="Highest"
            className="text-sm"
            defaultValue={maxPrice ?? ""}
            {...inputProps}
          />
        </div>
        {error && (
          <p role="alert" className="mt-2 text-sm font-medium text-destructive">
            {error}
          </p>
        )}
      </fieldset>
      {hasButton && (
        <Button type="submit" variant="outline" className="mt-3 w-full">
          Apply price
        </Button>
      )}
    </form>
  );
}

/**
 * The category at once, the price with its button. Without `hasPriceButton`, another button
 * sends the price form through its id, `<idPrefix>-price`.
 */
export function PackageFilters({ idPrefix, view, categories, onChange, onPriceApplied, hasPriceButton = true }) {
  const { category, minPrice, maxPrice } = view;

  function handlePrice(prices) {
    if (prices.minPrice !== minPrice || prices.maxPrice !== maxPrice) onChange(prices);
    onPriceApplied?.();
  }

  return (
    <div className="grid gap-5">
      <CategoryFilter
        id={`${idPrefix}-category`}
        value={category}
        categories={categories}
        onChange={(slug) => onChange({ category: slug })}
      />
      <PriceFilter
        // New limits in the address, for example after Back, fill the boxes again.
        key={`${minPrice}-${maxPrice}`}
        id={`${idPrefix}-price`}
        minPrice={minPrice}
        maxPrice={maxPrice}
        onApply={handlePrice}
        hasButton={hasPriceButton}
      />
    </div>
  );
}
