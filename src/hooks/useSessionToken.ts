"use client";

import { useSyncExternalStore } from "react";
import { v4 as uuidv4 } from "uuid";

const STORAGE_KEY = "unique_token";

let cachedToken: string | null = null;

/** Reads (or creates once) the anonymous session id stored in localStorage. */
function readToken(): string {
  if (cachedToken) return cachedToken;
  try {
    cachedToken = window.localStorage.getItem(STORAGE_KEY);
    if (!cachedToken) {
      cachedToken = uuidv4();
      window.localStorage.setItem(STORAGE_KEY, cachedToken);
    }
  } catch {
    cachedToken = cachedToken ?? uuidv4();
  }
  return cachedToken;
}

const subscribe = () => () => {};

/** Anonymous per-browser session id; null during server rendering and hydration. */
export function useSessionToken(): string | null {
  return useSyncExternalStore(subscribe, readToken, () => null);
}
