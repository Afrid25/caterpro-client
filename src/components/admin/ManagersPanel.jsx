"use client";

import Link from "next/link";
import { Store } from "lucide-react";
import { DataTable } from "@/components/shared/DataTable";
import { PlatePhoto } from "@/components/shared/PlatePhoto";
import { TabbedList } from "@/components/shared/TabbedList";
import { buttonVariants } from "@/components/ui/button";
import { ManagerActions } from "./ManagerActions";
import { MANAGERS_PATH, managersList } from "./managerTabs";

const SEARCH = { id: "manager-search", label: "Search managers", placeholder: "Business, name or email" };

function getColumns(onChanged) {
  return [
    {
      key: "businessName",
      header: "Business",
      isCardTitle: true,
      render: ({ businessName, image }) => (
        <span className="flex items-center gap-3 md:max-w-64">
          <PlatePhoto src={image} sizes="40px" className="size-10 shrink-0" />
          <span className="min-w-0 break-words">{businessName}</span>
        </span>
      ),
    },
    {
      key: "user",
      header: "Person",
      render: ({ user }) => (
        <div className="md:max-w-64">
          <p className="break-words">{user.name}</p>
          <p className="text-sm break-all text-muted-foreground">{user.email}</p>
        </div>
      ),
    },
    {
      key: "actions",
      header: "",
      align: "right",
      render: (manager) => (
        <div className="mt-2 flex flex-wrap gap-2 md:mt-0 md:flex-nowrap md:justify-end">
          <Link
            href={`${MANAGERS_PATH}/${manager.userId}`}
            aria-label={`Details of ${manager.businessName}`}
            className={buttonVariants({ variant: "outline" })}
          >
            Details
          </Link>
          <ManagerActions manager={manager} onChanged={onChanged} />
        </div>
      ),
    },
  ];
}

/** Applications and managers. */
export function ManagersPanel() {
  return (
    <TabbedList list={managersList} label="Manager lists" search={SEARCH} Icon={Store}>
      {({ rows, tab, refetch }) => (
        <DataTable
          caption={tab.label}
          columns={getColumns(refetch)}
          rows={rows}
          getRowId={(row) => row.userId}
        />
      )}
    </TabbedList>
  );
}
