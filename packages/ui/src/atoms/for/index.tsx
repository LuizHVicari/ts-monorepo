import { ReactNode } from "react";

interface ForProps<T> {
  each: T[];
  children: (item: T, index: number) => ReactNode;
  fallback?: ReactNode;
}

export default function For<T>({
  each,
  children,
  fallback = null,
}: ForProps<T>): ReactNode {
  if (!each || each.length === 0) {
    return fallback;
  }

  return each.map((item, index) => children(item, index));
}
