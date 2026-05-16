import { Transaction } from "@/entities/transaction";
import { combine, createEffect, createStore, sample } from "effector";

const apiUrl = process.env.API_URL || "http://localhost:80/api";

export const $transactions = createStore< Transaction[]| null>([]);

export const $usersSortedByPoints = combine(
  $transactions,
  (transactions) => {
    return [...new Map(transactions?.sort((a, b) => b?.user.points - a?.user.points).map((t) => [t.user.tgId,t.user])).values()]
  },
)
export const loadTransactionsFx = createEffect(async () => {
  const response = await fetch(`${apiUrl}/transaction-history`);
  if (!response.ok) {
    throw new Error("Failed to fetch user");
  }
  return response.json();
});

sample({
  clock: loadTransactionsFx.doneData,
  target: $transactions,
});
