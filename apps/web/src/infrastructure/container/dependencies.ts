import { useSignUp as useSignUpViewModel } from "../../presentation/view-models/use-sign-up";
import { useSignUpForm } from "../../presentation/hooks/use-sign-up-form";

const useSignUp = (): ReturnType<typeof useSignUpViewModel> => {
  return useSignUpViewModel({ useSignUpFormHook: useSignUpForm });
};

export const dependencies = {
  useSignUp,
};
