"use client";

import type { ReactNode } from "react";
import { track } from "@/lib/analytics";

export function AppBetaLink({
  className = "",
  title,
  children,
}: {
  className?: string;
  title?: string;
  children: ReactNode;
}) {
  return (
    <a
      href="/downloads/Platik-1.0.1-android-arm64.apk"
      download="Platik-1.0.1-android-arm64.apk"
      className={className}
      title={title}
      onClick={() => track("app_beta_click", { source: "landing" })}
    >
      {children}
    </a>
  );
}
