"use client";

import {
  init,
  mockTelegramEnv,
  retrieveLaunchParams,
} from "@telegram-apps/sdk";
const noInsets = {
  left: 0,
  top: 0,
  bottom: 0,
  right: 0,
} as const;
const themeParams = {
  accent_text_color: "#6ab2f2",
  bg_color: "#17212b",
  button_color: "#5288c1",
  button_text_color: "#ffffff",
  destructive_text_color: "#ec3942",
  header_bg_color: "#17212b",
  hint_color: "#708499",
  link_color: "#6ab3f3",
  secondary_bg_color: "#232e3c",
  section_bg_color: "#17212b",
  section_header_text_color: "#6ab3f3",
  subtitle_text_color: "#708499",
  text_color: "#f5f5f5",
} as const;
let isInitialized = false;

export function initTelegram() {
  if (isInitialized) return;

  if (process.env.NODE_ENV === "development") {
    mockTelegramEnv({
      launchParams: {
        tgWebAppThemeParams: themeParams,
        tgWebAppData: new URLSearchParams([
          [
            "user",
            JSON.stringify({
              id: 789012345,
              first_name: "Pavel",
              nickname: "username",
              photo_url: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR2JFyVMUGB2hCmAhFXOdCydqzgsCHd2BAzEA&s"
            }),
          ],
          ["hash", ""],
          ["signature", ""],
          ["auth_date", Date.now().toString()],
        ]),
        tgWebAppStartParam: "debug",
        tgWebAppVersion: "8",
        tgWebAppPlatform: "tdesktop",
      },
    });
  }

  init();

  isInitialized = true;
}

export function getTelegramUser() {
  const initData = retrieveLaunchParams();
    console.log(retrieveLaunchParams())
  return initData?.tgWebAppData?.user;
}
