"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { SignUpFormData } from "../../domain/types/auth";
import { signUpFormSchema } from "../../domain/schemas/auth";

interface UseSignUpFormType {
  form: ReturnType<typeof useForm<SignUpFormData>>;
  handleFormSubmit: (onSubmit: (data: SignUpFormData) => void) => () => void;
}

export function useSignUpForm(): UseSignUpFormType {
  const form = useForm<SignUpFormData>({
    resolver: zodResolver(signUpFormSchema),
    mode: "onSubmit",
    defaultValues: {
      email: "",
      password: "",
      confirmPassword: "",
    },
  });

  const handleFormSubmit = (
    onSubmit: (data: SignUpFormData) => void,
  ): (() => void) => {
    return form.handleSubmit(onSubmit);
  };

  return {
    form,
    handleFormSubmit,
  };
}
