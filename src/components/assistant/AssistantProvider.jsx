"use client";

import { createContext, Suspense, use, useState } from "react";
import { AssistantDock } from "./AssistantDock";

const AssistantContext = createContext(null);

/** Gives `{ isOpen, setIsOpen }`, so a menu or a page can open the chat too. */
export const useAssistantPanel = () => use(AssistantContext);

/** The button and the panel stay in the root layout, so a chat goes on while the user opens packages. */
export function AssistantProvider({ children }) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <AssistantContext value={{ isOpen, setIsOpen }}>
      {children}
      <Suspense>
        <AssistantDock />
      </Suspense>
    </AssistantContext>
  );
}
