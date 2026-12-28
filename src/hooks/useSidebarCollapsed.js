"use client";

import { useSyncExternalStore } from "react";

export const SIDEBAR_KEY = "caterpro:sidebar";
export const COLLAPSED = "collapsed";

const listeners = new Set();
// The choice made since the page loaded. It also replaces localStorage when the browser blocks it.
let newChoice = null;

function readSaved() {
  try {
    return localStorage.getItem(SIDEBAR_KEY);
  } catch {
    return newChoice;
  }
}

function save(value) {
  newChoice = value;
  try {
    localStorage.setItem(SIDEBAR_KEY, value);
  } catch {
    // Blocked or full. `newChoice` holds the choice.
  }
  listeners.forEach((listener) => listener());
}

function subscribe(listener) {
  listeners.add(listener);
  // Another tab changed it.
  window.addEventListener("storage", listener);
  return () => {
    listeners.delete(listener);
    window.removeEventListener("storage", listener);
  };
}

const isSavedCollapsed = () => readSaved() === COLLAPSED;
const wasToggledHere = () => newChoice !== null;
const isFalseOnServer = () => false;

/**
 * `[isCollapsed, toggle, wasToggled]`: the user's choice for the sidebar on desktop, kept in this browser.
 * `wasToggled` is false until the button is used, so a page never opens with an animation.
 */
export function useSidebarCollapsed() {
  const isCollapsed = useSyncExternalStore(subscribe, isSavedCollapsed, isFalseOnServer);
  const wasToggled = useSyncExternalStore(subscribe, wasToggledHere, isFalseOnServer);
  const toggle = () => save(isCollapsed ? "expanded" : COLLAPSED);
  return [isCollapsed, toggle, wasToggled];
}
