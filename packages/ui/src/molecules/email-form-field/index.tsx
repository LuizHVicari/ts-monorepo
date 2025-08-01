import { forwardRef } from "react";
import { Input } from "@workspace/ui/components/input";
import FormFieldBase from "@workspace/ui/molecules/form-field-base";

interface EmailFormFieldProps {
  label?: string;
  placeholder?: string;
  value?: string;
  onChange?: (e: React.ChangeEvent<HTMLInputElement>) => void;
  onBlur?: () => void;
  name?: string;
  required?: boolean;
}

const EmailFormField = forwardRef<HTMLInputElement, EmailFormFieldProps>(
  (
    {
      label = "E-mail",
      placeholder = "email@example.com",
      value,
      onChange,
      onBlur,
      name,
      required,
    },
    ref,
  ) => {
    return (
      <FormFieldBase label={label}>
        <Input
          name={name}
          placeholder={placeholder}
          ref={ref}
          required={required}
          type="email"
          value={value}
          onBlur={onBlur}
          onChange={onChange}
        />
      </FormFieldBase>
    );
  },
);

EmailFormField.displayName = "EmailFormField";

export default EmailFormField;
