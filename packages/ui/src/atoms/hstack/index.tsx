import { ReactNode, HTMLAttributes, JSX } from "react";
import Stack, { StackConfig } from "@workspace/ui/atoms/stack";

interface HStackProps
  extends Omit<HTMLAttributes<HTMLDivElement>, "className"> {
  children: ReactNode;
  spacing?: number | string;
  align?: "start" | "center" | "end" | "stretch";
  justify?: "start" | "center" | "end" | "between" | "around" | "evenly";
  wrap?: boolean;
  className?: string;
}

const hStackConfig: StackConfig = {
  direction: "row",
  defaultSpacing: 4,
};

export default function HStack(props: HStackProps): JSX.Element {
  return <Stack {...props} config={hStackConfig} />;
}
