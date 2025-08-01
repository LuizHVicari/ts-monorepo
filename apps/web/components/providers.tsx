"use client";

import * as React from "react";
import { ThemeProvider as NextThemesProvider } from "next-themes";

export function Providers({
  children,
}: {
  children: React.ReactNode;
}): React.JSX.Element {
  return (
    <NextThemesProvider
      disableTransitionOnChange
      enableColorScheme
      enableSystem
      attribute="class"
      defaultTheme="system"
    >
      {children}
    </NextThemesProvider>
  );
}
