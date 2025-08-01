import { Button } from "@workspace/ui/components/button.js";
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@workspace/ui/components/card.js";
import { JSX } from "react";

type Props = {
  title: string;
  submitButtonText: string;
  navigationButtonText: string;
  submitButtonOnClick: () => void;
  navigationButtonOnClick: () => void;
} & React.DetailedHTMLProps<
  React.HTMLAttributes<HTMLDivElement>,
  HTMLDivElement
>;

export default function AuthCard({
  title,
  children,
  submitButtonText,
  navigationButtonOnClick,
  navigationButtonText,
  submitButtonOnClick,
  ...props
}: Props): JSX.Element {
  return (
    <Card {...props} className="w-1/2 max-w-md bg-whi">
      <CardHeader>
        <CardTitle>{title}</CardTitle>
      </CardHeader>
      <CardContent>{children}</CardContent>
      <CardFooter className="flex justify-between flex-col gap-2">
        <Button onClick={submitButtonOnClick}>{submitButtonText}</Button>
        <Button onClick={navigationButtonOnClick}>
          {navigationButtonText}
        </Button>
      </CardFooter>
    </Card>
  );
}
