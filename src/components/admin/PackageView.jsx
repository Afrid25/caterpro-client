"use client";

import { useRouter } from "next/navigation";
import { Gallery } from "@/components/package-details/Gallery";
import { PackageSummary } from "@/components/package-details/PackageSummary";
import { Facts } from "@/components/shared/Facts";
import { MenuList } from "@/components/shared/MenuList";
import { StatusBadge } from "@/components/shared/StatusBadge";
import { formatDate } from "@/lib/format";
import { PackageActions } from "./PackageActions";
import { ADMIN_PACKAGES_PATH, getPackageStatus } from "./packagesList";
import { RecordScreen } from "./RecordScreen";

function Details({ item, onChanged }) {
  const router = useRouter();
  return (
    <div className="grid grid-cols-[minmax(0,1fr)] gap-6 lg:grid-cols-2 lg:items-start">
      <div className="grid grid-cols-[minmax(0,1fr)] gap-5">
        <Gallery images={item.images} name={item.name} />
        <section className="rounded-xl border p-5 shadow-card">
          <h2 className="mb-4 text-lg font-semibold">Menu</h2>
          <MenuList items={item.menuItems} />
        </section>
      </div>
      <div className="grid grid-cols-[minmax(0,1fr)] gap-5">
        <div>
          <PackageSummary item={item} />
          <StatusBadge status={getPackageStatus(item)} className="mt-4" />
          <div className="mt-5 flex flex-wrap gap-2 empty:hidden">
            <PackageActions item={item} onChanged={onChanged} onDeleted={() => router.replace(ADMIN_PACKAGES_PATH)} />
          </div>
        </div>
        <Facts
          title="About this package"
          facts={[
            ["Description", item.description],
            ["More information", item.additionalInfo],
            ["Bookings", String(item.bookingCount)],
            ["Added on", formatDate(item.createdAt)],
          ]}
        />
        <Facts
          title="Caterer"
          facts={[
            ["Business", item.manager?.businessName],
            ["Contact number", item.manager?.contactNumber],
            ["Address", item.manager?.address],
          ]}
        />
      </div>
    </div>
  );
}

/** Everything about one package, also when it is hidden or archived. */
export function PackageView() {
  return (
    <RecordScreen listPath={ADMIN_PACKAGES_PATH} listLabel="All packages" getApiPath={(id) => `/packages/${id}/manage`}>
      {({ record, refetch }) => <Details item={record} onChanged={refetch} />}
    </RecordScreen>
  );
}
