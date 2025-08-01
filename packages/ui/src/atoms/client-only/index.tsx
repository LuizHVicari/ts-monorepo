"use client";

import { JSX } from "react";

export default function ClientOnly({
  children,
}: {
  children: React.ReactNode;
}): JSX.Element {
  return <>{children}</>;
}
