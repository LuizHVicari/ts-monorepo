import { ReactNode, HTMLAttributes, JSX } from "react";
import { cn } from "@workspace/ui/lib/utils";

interface StackProps extends Omit<HTMLAttributes<HTMLDivElement>, "className"> {
  children: ReactNode;
  spacing?: number | string;
  align?: "start" | "center" | "end" | "stretch";
  justify?: "start" | "center" | "end" | "between" | "around" | "evenly";
  wrap?: boolean;
  className?: string;
}

export interface StackConfig {
  direction: "row" | "column";
  defaultSpacing?: number | string;
}

export default function Stack({
  children,
  spacing,
  align = "stretch",
  justify = "start",
  wrap = false,
  className,
  ...props
}: StackProps & { config: StackConfig }): JSX.Element {
  const { config } = props;
  const finalSpacing = spacing ?? config.defaultSpacing ?? 4;

  const flexDirection = config.direction === "row" ? "flex-row" : "flex-col";

  const alignItems = {
    start: "items-start",
    center: "items-center",
    end: "items-end",
    stretch: "items-stretch",
  }[align];

  const justifyContent = {
    start: "justify-start",
    center: "justify-center",
    end: "justify-end",
    between: "justify-between",
    around: "justify-around",
    evenly: "justify-evenly",
  }[justify];

  const gapClass =
    typeof finalSpacing === "number"
      ? `gap-${finalSpacing}`
      : `gap-[${finalSpacing}]`;

  const wrapClass = wrap ? "flex-wrap" : "";

  return (
    <div
      className={cn(
        "flex",
        flexDirection,
        alignItems,
        justifyContent,
        gapClass,
        wrapClass,
        className,
      )}
      {...props}
    >
      {children}
    </div>
  );
}
