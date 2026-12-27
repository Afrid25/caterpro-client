"use client";

import { useState } from "react";
import { CircleAlert, Info } from "lucide-react";
import { Button } from "@/components/ui/button";

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function getResult(email) {
  if (!email) return { isError: true, text: "Enter your email address." };
  if (!EMAIL_PATTERN.test(email)) {
    return { isError: true, text: "Enter a full email, like name@example.com." };
  }
  return { isError: false, text: "The newsletter is not open yet." };
}

/** UI only. Nothing is sent or saved, and the message says so. */
export function NewsletterForm() {
  const [result, setResult] = useState(null);
  const hasError = Boolean(result?.isError);
  const MessageIcon = hasError ? CircleAlert : Info;

  function handleSubmit(event) {
    event.preventDefault();
    const email = String(new FormData(event.currentTarget).get("email")).trim();
    setResult(getResult(email));
  }

  return (
    <form onSubmit={handleSubmit} noValidate>
      <label htmlFor="newsletter-email" className="mb-2 block text-background/80">
        Your email
      </label>
      <div className="flex gap-2">
        <input
          id="newsletter-email"
          name="email"
          type="email"
          autoComplete="email"
          onChange={() => setResult(null)}
          aria-invalid={hasError || undefined}
          aria-describedby="newsletter-message"
          className="h-11 w-full min-w-0 rounded-lg border border-input bg-background px-3 text-base text-foreground outline-none focus-visible:ring-3 focus-visible:ring-background/60 aria-invalid:border-destructive"
        />
        <Button type="submit" className="lg:pointer-fine:h-11 focus-visible:ring-background/60">
          Subscribe
        </Button>
      </div>
      <p
        id="newsletter-message"
        role="status"
        className="mt-2 flex min-h-6 items-start gap-2 text-sm font-medium"
      >
        {result && (
          <>
            <MessageIcon aria-hidden="true" className="mt-0.5 size-4 shrink-0" />
            {result.text}
          </>
        )}
      </p>
    </form>
  );
}
