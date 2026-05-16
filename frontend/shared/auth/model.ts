import { createEffect, createStore, sample } from "effector";

import { getTelegramUser } from "@/shared/telegram/init";
import { appStarted } from "../../features/app/app";


export const $user = createStore<any | null>(null);

export const loadTelegramUserFx = createEffect(() => {
  const user = getTelegramUser();
  return user;
});


$user.on(loadTelegramUserFx.doneData, (_, user) => user);

sample({
  clock: appStarted,
  target: loadTelegramUserFx,
});
