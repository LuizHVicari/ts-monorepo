import { forwardRef } from "react";
import PasswordInput from "@workspace/ui/molecules/password-input";
import FormFieldBase from "@workspace/ui/molecules/form-field-base";

interface PasswordFormFieldProps {
  label?: string;
  placeholder?: string;
  value?: string;
  onChange?: (e: React.ChangeEvent<HTMLInputElement>) => void;
  onBlur?: () => void;
  name?: string;
  required?: boolean;
}

const PasswordFormField = forwardRef<HTMLInputElement, PasswordFormFieldProps>(
  (
    {
      label = "Senha",
      placeholder = "Digite sua senha",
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
        <PasswordInput
          name={name}
          placeholder={placeholder}
          ref={ref}
          required={required}
          value={value}
          onBlur={onBlur}
          onChange={onChange}
        />
      </FormFieldBase>
    );
  },
);

PasswordFormField.displayName = "PasswordFormField";

export default PasswordFormField;
