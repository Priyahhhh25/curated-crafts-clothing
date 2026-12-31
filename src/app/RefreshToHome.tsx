
"use client";

import { useEffect } from "react";

export default function RefreshToHome() {
  useEffect(() => {
    const navigation = performance.getEntriesByType(
      "navigation"
    )[0] as PerformanceNavigationTiming | undefined;

    if (navigation?.type === "reload") {
      if (window.location.pathname !== "/") {
        window.location.replace("/");
        return;
      }

      window.scrollTo(0, 0);
    }

    window.history.scrollRestoration = "manual";
  }, []);

  return null;
}
