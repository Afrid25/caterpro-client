"use client";

import { useState } from "react";
import { Dialog } from "@base-ui/react/dialog";
import { SlidersHorizontal, X } from "lucide-react";
import { cn } from "cn";
import { Button, buttonVariants } from "@/components/ui/button";
import { PackageFilters } from "./PackageFilters";

const ID_PREFIX = "sheet";

/** The filters for phones, from the bottom of the screen. The button stays visible while scrolling. */
export function FilterSheet({ activeCount, ...filterProps }) {
  const [isOpen, setIsOpen] = useState(false);
  const label = activeCount ? `Filters (${activeCount})` : "Filters";

  return (
    <Dialog.Root open={isOpen} onOpenChange={setIsOpen}>
      <Dialog.Trigger className={cn(buttonVariants({ variant: "outline" }), "w-full")}>
        <SlidersHorizontal aria-hidden="true" />
        {label}
      </Dialog.Trigger>
      <Dialog.Portal>
        <Dialog.Backdrop className="fixed inset-0 z-50 bg-foreground/50 transition-opacity duration-300 data-ending-style:opacity-0 data-starting-style:opacity-0 motion-reduce:transition-none" />
        <Dialog.Popup className="fixed inset-x-0 bottom-0 z-50 flex max-h-[85dvh] flex-col rounded-t-xl bg-background outline-none transition-transform duration-300 ease-out data-ending-style:translate-y-full data-starting-style:translate-y-full motion-reduce:transition-none">
          <div className="flex items-center justify-between border-b py-2 pr-2 pl-4">
            <Dialog.Title className="text-lg font-semibold">Filters</Dialog.Title>
            <Dialog.Close aria-label="Close" className={buttonVariants({ variant: "ghost", size: "icon" })}>
              <X aria-hidden="true" className="size-6" />
            </Dialog.Close>
          </div>
          <div className="overflow-y-auto overscroll-contain p-4">
            <PackageFilters
              {...filterProps}
              idPrefix={ID_PREFIX}
              hasPriceButton={false}
              onPriceApplied={() => setIsOpen(false)}
            />
          </div>
          <div className="border-t p-4 pb-[calc(1rem+env(safe-area-inset-bottom))]">
            {/* Sends the price form, so typed limits count too. A wrong limit keeps the sheet open. */}
            <Button type="submit" form={`${ID_PREFIX}-price`} className="w-full">
              Show results
            </Button>
          </div>
        </Dialog.Popup>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
