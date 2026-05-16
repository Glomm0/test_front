import { createEffect, createStore, sample } from "effector";

const apiUrl = process.env.API_URL || "http://localhost:80/api";

export const $stats = createStore<any | null>(null);

export const loadStatsFx = createEffect(async () => {
  const response = await fetch(`${apiUrl}/fund/stats`);
  if (!response.ok) {
    throw new Error("Failed to fetch user");
  }
  return response.json();
});

sample({
  clock: loadStatsFx.doneData,
  target: $stats,
});
