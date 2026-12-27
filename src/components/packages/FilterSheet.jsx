"use client";

import { useState } from "react";
import { Dialog } from "@base-ui/react/dialog";
import { SlidersHorizontal } from "lucide-react";
import { cn } from "cn";
import { BottomSheet } from "@/components/shared/BottomSheet";
import { Button, buttonVariants } from "@/components/ui/button";
import { PackageFilters } from "./PackageFilters";

const ID_PREFIX = "sheet";

/** The filters for phones, from the bottom of the screen. The button stays visible while scrolling. */
export function FilterSheet({ activeCount, ...filterProps }) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <BottomSheet
      isOpen={isOpen}
      onOpenChange={setIsOpen}
      title="Filters"
      trigger={
        <Dialog.Trigger className={cn(buttonVariants({ variant: "outline" }), "w-full")}>
          <SlidersHorizontal aria-hidden="true" />
          {activeCount ? `Filters (${activeCount})` : "Filters"}
        </Dialog.Trigger>
      }
      footer={
        // Sends the price form, so typed limits count too. A wrong limit keeps the sheet open.
        <Button type="submit" form={`${ID_PREFIX}-price`} className="w-full">
          Show results
        </Button>
      }
    >
      <PackageFilters
        {...filterProps}
        idPrefix={ID_PREFIX}
        hasPriceButton={false}
        onPriceApplied={() => setIsOpen(false)}
      />
    </BottomSheet>
  );
}
