"use client";

import { useSyncExternalStore } from "react";
import { DEFAULT_CURRENCY, isCurrency, type Currency } from "@/lib/currency";

// The visitor's currency is site-wide and saved in the browser. Pages are prerendered,
// so the server (and hydration) always renders DEFAULT_CURRENCY, then the saved one.
const STORAGE_KEY = "currency";
const EVENT = "currencychange";

function read(): Currency {
  try {
    const v = localStorage.getItem(STORAGE_KEY);
    return isCurrency(v) ? v : DEFAULT_CURRENCY;
  } catch {
    return DEFAULT_CURRENCY;
  }
}

function subscribe(onChange: () => void) {
  const onStorage = (e: StorageEvent) => e.key === STORAGE_KEY && onChange();
  window.addEventListener(EVENT, onChange);
  window.addEventListener("storage", onStorage); // other tabs
  return () => {
    window.removeEventListener(EVENT, onChange);
    window.removeEventListener("storage", onStorage);
  };
}

export function setCurrency(currency: Currency) {
  try {
    localStorage.setItem(STORAGE_KEY, currency);
  } catch {
    // Storage blocked: the choice still applies until the page reloads.
    memory = currency;
  }
  window.dispatchEvent(new Event(EVENT));
}

let memory: Currency | null = null;

export function useCurrency(): Currency {
  return useSyncExternalStore(subscribe, () => memory ?? read(), () => DEFAULT_CURRENCY);
}
