import { JSX, ReactNode } from "react";
import {
  FormControl,
  FormItem,
  FormLabel,
  FormMessage,
} from "@workspace/ui/components/form";

interface FormFieldBaseProps {
  label: string;
  children: ReactNode;
}

export default function FormFieldBase({
  label,
  children,
}: FormFieldBaseProps): JSX.Element {
  return (
    <FormItem>
      <FormLabel>{label}</FormLabel>
      <FormControl>{children}</FormControl>
      <FormMessage />
    </FormItem>
  );
}
