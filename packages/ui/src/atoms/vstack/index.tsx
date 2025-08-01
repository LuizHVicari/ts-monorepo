import { ReactNode, HTMLAttributes, JSX } from "react";
import Stack, { StackConfig } from "@workspace/ui/atoms/stack";

interface VStackProps
  extends Omit<HTMLAttributes<HTMLDivElement>, "className"> {
  children: ReactNode;
  spacing?: number | string;
  align?: "start" | "center" | "end" | "stretch";
  justify?: "start" | "center" | "end" | "between" | "around" | "evenly";
  wrap?: boolean;
  className?: string;
}

const vStackConfig: StackConfig = {
  direction: "column",
  defaultSpacing: 4,
};

export default function VStack(props: VStackProps): JSX.Element {
  return <Stack {...props} config={vStackConfig} />;
}
