"use client";

import { useEffect } from "react";
import { useAppStore } from "@/lib/store/use-app-store";

export function StoreInitializer() {
  const initialize = useAppStore((s) => s.initialize);
  useEffect(() => {
    initialize();
  }, [initialize]);
  return null;
}