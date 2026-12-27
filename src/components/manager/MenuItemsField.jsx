"use client";

import { useFieldArray } from "react-hook-form";
import { Plus, Trash2 } from "lucide-react";
import { FieldError, FormField } from "@/components/shared/FormField";
import { Button } from "@/components/ui/button";
import { FOOD_CATEGORIES, MAX_MENU_ITEMS } from "@/lib/constants";

export const EMPTY_MENU_ITEM = { name: "", description: "", foodCategory: "", image: "" };

function MenuItemRow({ form, index, onRemove }) {
  const errors = form.formState.errors.menuItems?.[index];
  const name = `menuItems.${index}`;
  const id = `menu-item-${index}`;

  return (
    <li>
      <fieldset className="grid gap-4 rounded-xl border p-4 md:grid-cols-2">
        <legend className="px-1 font-medium">Item {index + 1}</legend>
        <FormField
          id={`${id}-name`}
          label="Name"
          error={errors?.name?.message}
          {...form.register(`${name}.name`)}
        />
        <FormField
          as="select"
          id={`${id}-category`}
          label="Food category"
          error={errors?.foodCategory?.message}
          {...form.register(`${name}.foodCategory`)}
        >
          <option value="">Choose one</option>
          {FOOD_CATEGORIES.map((category) => (
            <option key={category}>{category}</option>
          ))}
        </FormField>
        <FormField
          id={`${id}-description`}
          label="Short description"
          className="md:col-span-2"
          error={errors?.description?.message}
          {...form.register(`${name}.description`)}
        />
        <Button variant="ghost" onClick={onRemove} className="justify-self-start text-destructive md:col-start-2 md:justify-self-end">
          <Trash2 aria-hidden="true" />
          Remove item {index + 1}
        </Button>
      </fieldset>
    </li>
  );
}

/** Rows to add, edit and remove. They are saved together with the package. */
export function MenuItemsField({ form }) {
  const { fields, append, remove } = useFieldArray({ control: form.control, name: "menuItems" });
  const error = form.formState.errors.menuItems;

  return (
    <div className="grid gap-4">
      <ul className="grid gap-4">
        {fields.map((field, index) => (
          <MenuItemRow key={field.id} form={form} index={index} onRemove={() => remove(index)} />
        ))}
      </ul>
      <div>
        <Button variant="outline" disabled={fields.length >= MAX_MENU_ITEMS} onClick={() => append(EMPTY_MENU_ITEM)}>
          <Plus aria-hidden="true" />
          Add menu item
        </Button>
        <FieldError message={error?.root?.message ?? error?.message} />
      </div>
    </div>
  );
}
