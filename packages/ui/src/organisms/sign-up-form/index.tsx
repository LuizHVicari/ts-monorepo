"use client";

import { Control } from "react-hook-form";
import { FormField } from "@workspace/ui/components/form";
import { Input } from "@workspace/ui/components/input";
import { Button } from "@workspace/ui/components/button";
import PasswordInput from "@workspace/ui/molecules/password-input";
import FormFieldBase from "@workspace/ui/molecules/form-field-base";
import { JSX } from "react";

interface SignUpFormData {
  email: string;
  password: string;
  confirmPassword: string;
}

interface SignUpFormProps {
  control: Control<SignUpFormData>;
  onSubmit: () => void;
  onSignInClick: () => void;
  isLoading?: boolean;
}

export default function SignUpForm({
  control,
  onSubmit,
  onSignInClick,
  isLoading = false,
}: SignUpFormProps): JSX.Element {
  return (
    <form className="flex-1 flex flex-col gap-4" onSubmit={onSubmit}>
      <FormField
        control={control}
        name="email"
        render={({ field }) => (
          <FormFieldBase label="E-mail">
            <Input required placeholder="email@example.com" {...field} />
          </FormFieldBase>
        )}
      />

      <FormField
        control={control}
        name="password"
        render={({ field }) => (
          <FormFieldBase label="Senha">
            <PasswordInput required placeholder="Digite sua senha" {...field} />
          </FormFieldBase>
        )}
      />

      <FormField
        control={control}
        name="confirmPassword"
        render={({ field }) => (
          <FormFieldBase label="Confirme a senha">
            <PasswordInput
              required
              placeholder="Confirme sua senha"
              {...field}
            />
          </FormFieldBase>
        )}
      />

      <div className="flex flex-col gap-2 items-center">
        <Button className="w-full mt-4" disabled={isLoading} type="submit">
          {isLoading ? "Cadastrando..." : "Cadastrar"}
        </Button>
        <p className="text-muted-foreground text-sm p-0 mt-2">
          Já tem uma conta?{" "}
        </p>
        <Button
          className="w-full"
          type="button"
          variant="secondary"
          onClick={onSignInClick}
        >
          Entrar
        </Button>
      </div>
    </form>
  );
}
