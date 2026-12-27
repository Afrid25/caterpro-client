import { EMPTY_MENU_ITEM } from "./MenuItemsField";

/** What the form starts with. `item` is a ManagedPackage, or nothing for a new package. */
export function getStartValues(item) {
  return {
    name: item?.name ?? "",
    shortDescription: item?.shortDescription ?? "",
    description: item?.description ?? "",
    categoryId: item?.category?.id ?? "",
    images: item?.images ?? [],
    pricePerPerson: item?.pricePerPerson ?? NaN,
    minGuests: item?.minGuests ?? NaN,
    menuItems: item?.menuItems.map(({ name, description, foodCategory, image }) => ({
      name,
      description,
      foodCategory,
      image: image ?? "",
    })) ?? [EMPTY_MENU_ITEM],
    additionalInfo: item?.additionalInfo ?? "",
    isAvailable: item?.isAvailable ?? true,
  };
}

/** The API refuses an empty photo address, so an item without a photo has no `image`. */
export function toPackageBody({ menuItems, ...values }) {
  return {
    ...values,
    menuItems: menuItems.map(({ image, ...item }) => ({ ...item, ...(image && { image }) })),
  };
}
