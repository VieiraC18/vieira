"use client";

import { useEffect } from "react";
import { getAttribution } from "@/lib/attribution";

export function AppEnhancements() {
  useEffect(() => {
    getAttribution();
    if ("serviceWorker" in navigator && process.env.NODE_ENV === "production") {
      void navigator.serviceWorker
        .register("/sw.js", { scope: "/", updateViaCache: "none" })
        .catch(() => undefined);
    }
    const available = (event: Event) => {
      event.preventDefault();
    };
    window.addEventListener("beforeinstallprompt", available);
    return () => {
      window.removeEventListener("beforeinstallprompt", available);
    };
  }, []);
  return null;
}
