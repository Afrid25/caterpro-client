"use client";

import { useState } from "react";
import { FileDown } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { apiDownload } from "@/lib/api";

const ACCEPTED = ["confirmed", "preparation", "in_progress", "completed"];
// Some browsers read the file a moment after the click.
const KEEP_FILE_MS = 60000;

function saveFile(file, name) {
  const url = URL.createObjectURL(file);
  const link = Object.assign(document.createElement("a"), { href: url, download: name });
  link.click();
  setTimeout(() => URL.revokeObjectURL(url), KEEP_FILE_MS);
}

/** Only for a booking that the caterer has accepted. The server checks who may download it. */
export function PdfButton({ booking }) {
  const [isLoading, setIsLoading] = useState(false);
  if (!ACCEPTED.includes(booking.status)) return null;

  async function handleDownload() {
    setIsLoading(true);
    try {
      const file = await apiDownload(`/bookings/${booking.id}/pdf`);
      saveFile(file, `caterpro-booking-${booking.id.slice(-8).toUpperCase()}.pdf`);
    } catch (error) {
      toast.error(error.message);
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <Button variant="outline" onClick={handleDownload} isLoading={isLoading}>
      <FileDown aria-hidden="true" />
      Download PDF
    </Button>
  );
}
