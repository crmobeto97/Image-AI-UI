"use client";

import { useEffect, useState } from "react";
import { v4 as uuidv4 } from "uuid";

const STORAGE_KEY = "unique_token";

/** Anonymous per-browser session id; null until mounted on the client. */
export function useSessionToken(): string | null {
  const [token, setToken] = useState<string | null>(null);

  useEffect(() => {
    let value: string | null = null;
    try {
      value = window.localStorage.getItem(STORAGE_KEY);
      if (!value) {
        value = uuidv4();
        window.localStorage.setItem(STORAGE_KEY, value);
      }
    } catch {
      value = value ?? uuidv4();
    }
    setToken(value);
  }, []);

  return token;
}
