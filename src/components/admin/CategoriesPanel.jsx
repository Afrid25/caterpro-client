"use client";

import { useState } from "react";
import { toast } from "sonner";
import { ConfirmDialog } from "@/components/shared/ConfirmDialog";
import { DataTable } from "@/components/shared/DataTable";
import { EmptyState } from "@/components/shared/EmptyState";
import { ErrorState } from "@/components/shared/ErrorState";
import { PlatePhoto } from "@/components/shared/PlatePhoto";
import { RowsSkeleton } from "@/components/shared/Skeletons";
import { Button } from "@/components/ui/button";
import { useApi } from "@/hooks/useApi";
import { apiFetch } from "@/lib/api";
import { CategoryDialog } from "./CategoryDialog";

/** The server refuses a category that any package uses, also a hidden one, and says how many. */
function DeleteCategory({ category, onDeleted }) {
  const [isOpen, setIsOpen] = useState(false);

  async function handleConfirm() {
    await apiFetch(`/categories/${category.id}`, { method: "DELETE" });
    toast.success(`${category.name} is deleted.`);
    onDeleted();
  }

  return (
    <>
      <Button variant="destructive" onClick={() => setIsOpen(true)} aria-label={`Delete ${category.name}`}>
        Delete
      </Button>
      <ConfirmDialog
        isOpen={isOpen}
        onOpenChange={setIsOpen}
        title={`Delete ${category.name}?`}
        description="You can delete it only when no package uses it. You cannot undo this."
        confirmLabel="Delete"
        onConfirm={handleConfirm}
      />
    </>
  );
}

function getColumns(onChanged) {
  return [
    {
      key: "name",
      header: "Category",
      isCardTitle: true,
      render: ({ name, image }) => (
        <span className="flex items-center gap-3">
          <PlatePhoto src={image} sizes="48px" className="size-12 shrink-0" />
          <span className="min-w-0 break-words">{name}</span>
        </span>
      ),
    },
    {
      key: "description",
      header: "Description",
      render: ({ description }) => <p className="break-words md:max-w-72">{description}</p>,
    },
    { key: "packageCount", header: "Visible packages", render: ({ packageCount }) => packageCount },
    {
      key: "actions",
      header: "",
      align: "right",
      render: (category) => (
        <div className="mt-2 flex flex-wrap gap-2 md:mt-0 md:flex-nowrap md:justify-end">
          <CategoryDialog category={category} onSaved={onChanged} />
          <DeleteCategory category={category} onDeleted={onChanged} />
        </div>
      ),
    },
  ];
}

export function CategoriesPanel() {
  const { data, error, isLoading, refetch } = useApi("/categories");

  if (error) return <ErrorState error={error} onRetry={refetch} isRetrying={isLoading} />;
  if (!data) return <RowsSkeleton />;
  return (
    <div className="grid grid-cols-[minmax(0,1fr)] gap-5">
      <CategoryDialog onSaved={refetch} className="md:w-fit" />
      {data.length ? (
        <DataTable caption="Categories" columns={getColumns(refetch)} rows={data} />
      ) : (
        <EmptyState message="There are no categories yet. Managers need one to add a package." />
      )}
    </div>
  );
}
