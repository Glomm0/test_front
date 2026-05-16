"use client";

import { useEffect } from "react";
import { initTelegram } from "@/shared/telegram/init";

export function TelegramProvider({ children }: { children: React.ReactNode }) {
  useEffect(() => {
    initTelegram();
  }, []);

  return <>{children}</>;
}
