import Link from "next/link";
import { DeletePackage } from "@/components/manager/DeletePackage";
import { ActionButton } from "@/components/shared/ActionButton";
import { buttonVariants } from "@/components/ui/button";
import { ADMIN_PACKAGES_PATH } from "./packagesList";

function VisibilityButton({ item, onChanged }) {
  const { id, name, isHidden } = item;
  return (
    <ActionButton
      // A new state is a new button, so nothing of the last dialog stays.
      key={String(isHidden)}
      id={id}
      label={isHidden ? "Show" : "Hide"}
      subject={name}
      title={isHidden ? `Show ${name} again?` : `Hide ${name}?`}
      description={
        isHidden
          ? "Customers can find and request it again."
          : "Customers cannot find or request it until you show it again. Bookings stay unchanged."
      }
      path={`/packages/${id}/visibility`}
      body={{ isHidden: !isHidden }}
      doneMessage={isHidden ? `${name} is visible again.` : `${name} is hidden.`}
      variant="outline"
      onChanged={onChanged}
    />
  );
}

/** What an admin can do with a package. An archived one is only kept for its old bookings. */
export function PackageActions({ item, onChanged, onDeleted }) {
  if (item.isArchived) return null;
  return (
    <>
      <Link
        href={`${ADMIN_PACKAGES_PATH}/${item.id}/edit`}
        aria-label={`Edit ${item.name}`}
        className={buttonVariants({ variant: "outline" })}
      >
        Edit
      </Link>
      <VisibilityButton item={item} onChanged={onChanged} />
      <DeletePackage item={item} onDeleted={onDeleted} />
    </>
  );
}
