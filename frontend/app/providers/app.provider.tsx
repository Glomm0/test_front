"use client";
import { appStarted } from "@/features/app/app";
import { loadStatsFx } from "@/shared/api/get-stats";
import { loadTransactionsFx } from "@/shared/api/get-transactions";
import { createEvent, createStore, sample } from "effector";
import { useEffect, useState } from "react";


export function AppProvider({ children }: { children: React.ReactNode }) {
  useEffect(() => {
    appStarted();
  }, []);

  sample({
    clock: appStarted,
    target: loadTransactionsFx,
  });

  sample({
    clock: appStarted,
    target: loadStatsFx,
  });
  return <>{children}</>;
}
