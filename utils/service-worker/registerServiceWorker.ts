/*
 * Copyright (c) 2023. Selldone® Business OS™
 *
 * Author: M.Pajuhaan
 * Web: https://selldone.com
 * ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
 *
 * All rights reserved. In the weave of time, where traditions and innovations intermingle, this content was crafted.
 * From the essence of thought, through the corridors of creativity, each word, and sentiment has been molded.
 * Not just to exist, but to inspire. Like an artist's stroke or a sculptor's chisel, every nuance is deliberate.
 * Our journey is not just about reaching a destination, but about creating a masterpiece.
 * Tread carefully, for you're treading on dreams.
 */

/* eslint-disable no-console */

export default function registerServiceWorker() {
  if (process.env.NODE_ENV !== "production" || typeof window === "undefined") return;

  async function register() {
    try {
      // Check availability when registration runs. Embedded browsers can hide it after startup.
      const serviceWorker = navigator.serviceWorker;
      if (typeof serviceWorker?.register !== "function") return;

      await serviceWorker.register("/service-worker.js", { scope: "/" });
    } catch (error) {
      console.error("Error during service worker registration:", error);
    }
  }

  if (document.readyState === "complete") {
    void register();
  } else {
    window.addEventListener("load", register, { once: true });
  }
}
