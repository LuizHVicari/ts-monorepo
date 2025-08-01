"use client";

import { useState, useCallback } from "react";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { SignUpFormData } from "../../domain/types/auth";

interface UseSignUpType {
  isLoading: boolean;
  error: string | null;
  form: ReturnType<typeof useForm<SignUpFormData>>;
  handleSignUp: (data: SignUpFormData) => Promise<void>;
  handleSignInNavigation: () => void;
  handleFormSubmit: () => void;
}

interface UseSignUpProps {
  useSignUpFormHook: () => {
    form: ReturnType<typeof useForm<SignUpFormData>>;
    handleFormSubmit: (onSubmit: (data: SignUpFormData) => void) => () => void;
  };
}

export function useSignUp({
  useSignUpFormHook,
}: UseSignUpProps): UseSignUpType {
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const router = useRouter();

  const { form, handleFormSubmit } = useSignUpFormHook();
  const handleSignUp = useCallback(
    async (data: SignUpFormData): Promise<void> => {
      setIsLoading(true);
      setError(null);

      try {
        console.log("Sign up data:", data);
        await new Promise((resolve) => setTimeout(resolve, 1000));
        router.push("/auth/sign-in");
      } catch (err) {
        setError(err instanceof Error ? err.message : "Erro ao criar conta");
      } finally {
        setIsLoading(false);
      }
    },
    [router],
  );

  const handleFormSubmitCallback = useCallback(() => {
    return handleFormSubmit(handleSignUp)();
  }, [handleFormSubmit, handleSignUp]);

  const handleSignInNavigation = useCallback(() => {
    router.push("/auth/sign-in");
  }, [router]);

  return {
    isLoading,
    error,
    form,
    handleSignUp,
    handleFormSubmit: handleFormSubmitCallback,
    handleSignInNavigation,
  };
}
