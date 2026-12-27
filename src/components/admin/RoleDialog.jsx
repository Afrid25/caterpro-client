"use client";

import { useState } from "react";
import { toast } from "sonner";
import { ConfirmDialog } from "@/components/shared/ConfirmDialog";
import { FormField } from "@/components/shared/FormField";
import { Button } from "@/components/ui/button";
import { apiFetch } from "@/lib/api";

const ROLES = {
  manager: {
    label: "Manager",
    confirmLabel: "Make manager",
    description: "They can add packages and run events, and cannot book as a customer any more.",
  },
  admin: {
    label: "Admin",
    confirmLabel: "Make admin",
    description: "They will be able to manage the whole platform, and cannot book as a customer any more.",
  },
};

const NO_BUSINESS = { businessName: "", contactNumber: "" };

/** The server asks for these only when this customer never applied as a partner. */
function BusinessFields({ values, errors, onChange }) {
  const getProps = (name) => ({
    value: values[name],
    error: errors[name],
    onChange: (event) => onChange({ ...values, [name]: event.target.value }),
  });
  return (
    <>
      <FormField id="role-business" label="Business name" maxLength={80} {...getProps("businessName")} />
      <FormField
        id="role-contact"
        type="tel"
        label="Contact number"
        hint="Such as 01712345678"
        {...getProps("contactNumber")}
      />
    </>
  );
}

/** Makes a customer a manager or an admin. Other roles cannot be changed, so an admin always stays one. */
export function RoleDialog({ user, onChanged }) {
  const [isOpen, setIsOpen] = useState(false);
  const [role, setRole] = useState("manager");
  const [business, setBusiness] = useState(NO_BUSINESS);
  const [errors, setErrors] = useState(null);
  const { label, confirmLabel, description } = ROLES[role];
  const needsBusiness = role === "manager" && errors !== null;

  function handleOpenChange(isNextOpen) {
    setIsOpen(isNextOpen);
    setErrors(null);
    setBusiness(NO_BUSINESS);
  }

  async function handleConfirm() {
    try {
      await apiFetch(`/users/${user.id}/role`, {
        method: "PATCH",
        body: { role, ...(needsBusiness && business) },
      });
    } catch (error) {
      if (error.fields) setErrors(error.fields);
      throw error;
    }
    toast.success(`${user.name} is now ${role === "admin" ? "an admin" : "a manager"}.`);
    onChanged();
  }

  return (
    <>
      <Button variant="outline" onClick={() => setIsOpen(true)} aria-label={`Change the role of ${user.name}`}>
        Change role
      </Button>
      <ConfirmDialog
        isOpen={isOpen}
        onOpenChange={handleOpenChange}
        title={`Make ${user.name} ${role === "admin" ? "an" : "a"} ${label}?`}
        description={`${description} You cannot change this back here.`}
        confirmLabel={confirmLabel}
        confirmVariant="default"
        onConfirm={handleConfirm}
      >
        <div className="grid gap-4">
          <FormField as="select" id="role-choice" label="New role" value={role} onChange={(event) => setRole(event.target.value)}>
            {Object.entries(ROLES).map(([value, option]) => (
              <option key={value} value={value}>
                {option.label}
              </option>
            ))}
          </FormField>
          {needsBusiness && <BusinessFields values={business} errors={errors} onChange={setBusiness} />}
        </div>
      </ConfirmDialog>
    </>
  );
}
