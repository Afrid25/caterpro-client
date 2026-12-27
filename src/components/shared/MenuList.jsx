import { FOOD_CATEGORIES } from "@/lib/constants";
import { cn } from "cn";
import { PlatePhoto } from "./PlatePhoto";

function MenuItem({ item }) {
  return (
    <li className="flex items-center gap-4">
      {item.image && <PlatePhoto src={item.image} sizes="64px" className="w-16 shrink-0" />}
      <div className="min-w-0">
        <p className="font-medium break-words">{item.name}</p>
        <p className="text-sm break-words text-muted-foreground">{item.description}</p>
      </div>
    </li>
  );
}

/** A menu in the order it is eaten. Groups without items are left out. `listClassName` sets columns. */
export function MenuList({ items, headingLevel: Heading = "h3", className, listClassName }) {
  const groups = FOOD_CATEGORIES.map((category) => ({
    category,
    items: items.filter(({ foodCategory }) => foodCategory === category),
  })).filter((group) => group.items.length > 0);

  return (
    <div className={cn("grid gap-6", className)}>
      {groups.map((group) => (
        <section key={group.category}>
          <Heading className="border-b pb-2 text-lg font-semibold">{group.category}</Heading>
          <ul className={cn("mt-4 grid gap-4", listClassName)}>
            {group.items.map((item) => (
              <MenuItem key={item.id} item={item} />
            ))}
          </ul>
        </section>
      ))}
    </div>
  );
}
