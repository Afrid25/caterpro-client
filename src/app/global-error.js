"use client";

import { ErrorPage } from "@/components/shared/ErrorPage";
import "./globals.css";

/** Only when the root layout itself fails, so it brings its own document and styles. */
export default function GlobalError({ error, retry }) {
  return (
    <html lang="en">
      <body>
        <title>Something went wrong | CaterPro</title>
        <main>
          <ErrorPage error={error} retry={retry} />
        </main>
      </body>
    </html>
  );
}
