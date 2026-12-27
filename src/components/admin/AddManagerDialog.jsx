"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { ConfirmDialog } from "@/components/shared/ConfirmDialog";
import { FormField } from "@/components/shared/FormField";
import { Button } from "@/components/ui/button";
import { apiFetch } from "@/lib/api";
import { getManagerErrors } from "@/lib/schemas/manager";
import { MANAGERS_PATH } from "./managerTabs";

const START_VALUES = { email: "", businessName: "", contactNumber: "", address: "", description: "" };

/** Makes a registered customer a manager without an application. The server finds them by email. */
export function AddManagerDialog({ className }) {
  const router = useRouter();
  const [isOpen, setIsOpen] = useState(false);
  const [values, setValues] = useState(START_VALUES);
  const [errors, setErrors] = useState({});

  function handleOpen() {
    setValues(START_VALUES);
    setErrors({});
    setIsOpen(true);
  }

  async function handleConfirm() {
    const found = getManagerErrors(values);
    setErrors(found);
    if (Object.keys(found).length > 0) throw new Error("Please check the highlighted fields.");

    try {
      const { data } = await apiFetch("/managers", { method: "POST", body: values });
      toast.success(`${data.businessName} is a partner now.`);
      router.push(`${MANAGERS_PATH}/${data.userId}`);
    } catch (error) {
      setErrors(error.fields ?? {});
      throw error;
    }
  }

  const getProps = (name) => ({
    id: `manager-${name}`,
    value: values[name],
    error: errors[name],
    onChange: (event) => setValues((current) => ({ ...current, [name]: event.target.value })),
  });

  return (
    <>
      <Button onClick={handleOpen} className={className}>
        Add manager
      </Button>
      <ConfirmDialog
        isOpen={isOpen}
        onOpenChange={setIsOpen}
        title="Add a manager"
        description="The person needs a CaterPro customer account first. They cannot book as a customer afterwards."
        confirmLabel="Add manager"
        confirmVariant="default"
        onConfirm={handleConfirm}
      >
        <div className="grid gap-5">
          <FormField type="email" label="Email of the account" autoComplete="off" {...getProps("email")} />
          <FormField label="Business name" maxLength={80} {...getProps("businessName")} />
          <FormField type="tel" label="Contact number" hint="Such as 01712345678" {...getProps("contactNumber")} />
          <FormField label="Business address" maxLength={200} {...getProps("address")} />
          <FormField
            as="textarea"
            label="About the business"
            hint="At least 20 characters. Customers see this."
            maxLength={1000}
            {...getProps("description")}
          />
        </div>
      </ConfirmDialog>
    </>
  );
}
