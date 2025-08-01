"use client";

import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@workspace/ui/components/card";
import { Form } from "@workspace/ui/components/form";
import SignUpForm from "@workspace/ui/organisms/sign-up-form";
import { dependencies } from "../../infrastructure/container/dependencies";
import { JSX } from "react";

export default function SignUpScreen(): JSX.Element {
  const { isLoading, error, form, handleFormSubmit, handleSignInNavigation } =
    dependencies.useSignUp();

  return (
    <Card className="w-1/3 p-6">
      <CardHeader>
        <CardTitle className="text-center text-2xl mb-4">Cadastre-se</CardTitle>
      </CardHeader>
      <CardContent>
        {error && (
          <div className="bg-red-50 border border-red-200 text-red-600 px-4 py-2 rounded mb-4">
            {error}
          </div>
        )}
        <Form {...form}>
          <SignUpForm
            control={form.control}
            isLoading={isLoading}
            onSignInClick={handleSignInNavigation}
            onSubmit={handleFormSubmit}
          />
        </Form>
      </CardContent>
    </Card>
  );
}
