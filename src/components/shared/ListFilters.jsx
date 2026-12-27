"use client";

import { useState } from "react";
import { Dialog } from "@base-ui/react/dialog";
import { SlidersHorizontal } from "lucide-react";
import { Button, buttonVariants } from "@/components/ui/button";
import { isRealDate } from "@/lib/filteredList";
import { BottomSheet } from "./BottomSheet";
import { FormField } from "./FormField";

/** Keeps a half typed date in the field, and gives only a whole or an empty one to `onChange`. */
function DateFilter({ value, onChange, ...fieldProps }) {
  const [draft, setDraft] = useState({ value, text: value });
  // The address changed since the last key, so the draft is old.
  const text = draft.value === value ? draft.text : value;

  function handleChange(event) {
    const next = event.target.value;
    setDraft({ value, text: next });
    if (!next || isRealDate(next)) onChange(next);
  }

  return <FormField type="date" value={text} onChange={handleChange} {...fieldProps} />;
}

function Filter({ filter, id, value, options = [], onChange }) {
  const { label, type, all } = filter;
  if (type === "date") return <DateFilter id={id} label={label} value={value} onChange={onChange} />;
  return (
    <FormField as="select" id={id} label={label} value={value} onChange={(event) => onChange(event.target.value)}>
      <option value="">{all}</option>
      {options.map((option) => (
        <option key={option.value} value={option.value}>
          {option.label}
        </option>
      ))}
    </FormField>
  );
}

/** The filters in one row from tablet up, and in a bottom sheet on phones. `onChange(key, value)`. */
export function ListFilters({ filters, values, options = {}, onChange }) {
  const [isOpen, setIsOpen] = useState(false);
  const activeCount = Object.keys(values).length;

  const renderFilters = (idPrefix) =>
    filters.map((filter) => (
      <Filter
        key={filter.key}
        filter={filter}
        id={`${idPrefix}-${filter.key}`}
        value={values[filter.key] ?? ""}
        options={filter.options ?? options[filter.key]}
        onChange={(value) => onChange(filter.key, value)}
      />
    ));

  return (
    <>
      <div className="hidden gap-3 text-sm md:grid md:grid-cols-3">{renderFilters("filter")}</div>
      <div className="md:hidden">
        <BottomSheet
          isOpen={isOpen}
          onOpenChange={setIsOpen}
          title="Filters"
          trigger={
            <Dialog.Trigger className={buttonVariants({ variant: "outline", className: "w-full" })}>
              <SlidersHorizontal aria-hidden="true" />
              {activeCount ? `Filters (${activeCount})` : "Filters"}
            </Dialog.Trigger>
          }
          footer={
            <Button onClick={() => setIsOpen(false)} className="w-full">
              Show results
            </Button>
          }
        >
          <div className="grid gap-5">{renderFilters("sheet")}</div>
        </BottomSheet>
      </div>
    </>
  );
}
