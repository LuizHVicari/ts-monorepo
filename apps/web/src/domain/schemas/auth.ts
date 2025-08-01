import { z } from "zod";

export const signUpFormSchema = z
  .object({
    email: z
      .string({ message: "Informe um email" })
      .email({ message: "Email inválido" }),
    password: z
      .string({ message: "Informe a senha" })
      .min(8, { message: "A senha deve ter pelo menos 8 caracteres" }),
    confirmPassword: z.string({ message: "Confirme sua senha" }).min(8),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: "As senhas não conferem",
    path: ["confirmPassword"],
  });

export type SignUpFormData = z.infer<typeof signUpFormSchema>;
