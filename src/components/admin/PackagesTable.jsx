import Link from "next/link";
import { DataTable } from "@/components/shared/DataTable";
import { PlatePhoto } from "@/components/shared/PlatePhoto";
import { StatusBadge } from "@/components/shared/StatusBadge";
import { buttonVariants } from "@/components/ui/button";
import { formatTaka } from "@/lib/format";
import { PackageActions } from "./PackageActions";
import { ADMIN_PACKAGES_PATH, getPackageStatus } from "./packagesList";

function getColumns(onChanged) {
  return [
    {
      key: "name",
      header: "Package",
      isCardTitle: true,
      render: ({ name, image, manager }) => (
        <span className="flex items-center gap-3 md:max-w-64">
          <PlatePhoto src={image} sizes="48px" className="size-12 shrink-0" />
          <span className="min-w-0">
            <span className="block break-words">{name}</span>
            <span className="block text-sm font-normal break-words text-muted-foreground">{manager?.businessName}</span>
          </span>
        </span>
      ),
    },
    {
      key: "price",
      header: "Price and category",
      render: ({ pricePerPerson, category }) => (
        <div>
          <p>{formatTaka(pricePerPerson)} per person</p>
          <p className="text-sm text-muted-foreground">{category?.name}</p>
        </div>
      ),
    },
    { key: "bookingCount", header: "Bookings", render: ({ bookingCount }) => bookingCount },
    { key: "status", header: "Status", render: (item) => <StatusBadge status={getPackageStatus(item)} /> },
    {
      key: "actions",
      header: "",
      align: "right",
      render: (item) => (
        // Two by two on a tablet, so the buttons do not cover the other columns.
        <div className="mt-2 flex flex-wrap gap-2 md:mt-0 md:ml-auto md:max-w-44 md:justify-end xl:max-w-none xl:flex-nowrap">
          <Link
            href={`${ADMIN_PACKAGES_PATH}/${item.id}`}
            aria-label={`Details of ${item.name}`}
            className={buttonVariants({ variant: "outline" })}
          >
            Details
          </Link>
          <PackageActions item={item} onChanged={onChanged} onDeleted={onChanged} />
        </div>
      ),
    },
  ];
}

/** Packages of any caterer. `rows` are ManagedPackage. `onChanged` must load them again. */
export function PackagesTable({ rows, onChanged }) {
  return <DataTable caption="Packages" columns={getColumns(onChanged)} rows={rows} />;
}
