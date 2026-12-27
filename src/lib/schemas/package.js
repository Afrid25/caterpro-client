import { z } from "zod";
import { FOOD_CATEGORIES, MAX_GUESTS, MAX_MENU_ITEMS, MAX_PACKAGE_PHOTOS, MAX_PRICE } from "@/lib/constants";

function text(label, min, max) {
  return z
    .string()
    .trim()
    .min(1, `Enter the ${label}.`)
    .min(min, `Use at least ${min} characters.`)
    .max(max, `Use at most ${max} characters.`);
}

// An empty number input gives NaN, which shows the first message.
function wholeNumber(label, max) {
  return z
    .number(`Enter the ${label}.`)
    .int("Use a whole number.")
    .min(1, "Use 1 or more.")
    .max(max, `Use at most ${max.toLocaleString("en-US")}.`);
}

const menuItemSchema = z.object({
  name: text("name", 2, 60),
  description: text("description", 3, 160),
  foodCategory: z.enum(FOOD_CATEGORIES, "Choose a food category."),
  image: z.string(),
});

/** Same limits as the server, which checks again. */
export const packageFormSchema = z.object({
  name: text("package name", 3, 80),
  shortDescription: text("short description", 10, 140),
  description: text("description", 30, 3000),
  categoryId: z.string().min(1, "Choose a category."),
  images: z
    .array(z.string())
    .min(1, "Add at least one photo.")
    .max(MAX_PACKAGE_PHOTOS, `Use at most ${MAX_PACKAGE_PHOTOS} photos.`),
  pricePerPerson: wholeNumber("price per person", MAX_PRICE),
  minGuests: wholeNumber("minimum guests", MAX_GUESTS),
  menuItems: z
    .array(menuItemSchema)
    .min(1, "Add at least one menu item.")
    .max(MAX_MENU_ITEMS, `Use at most ${MAX_MENU_ITEMS} menu items.`),
  additionalInfo: z.string().trim().max(1000, "Use at most 1000 characters."),
  isAvailable: z.boolean(),
});
