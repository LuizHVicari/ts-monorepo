"use client";

import { useState } from "react";
import { EyeIcon, EyeOffIcon } from "lucide-react";
import { Input } from "@workspace/ui/components/input";
import { Button } from "@workspace/ui/components/button";
import React, { JSX } from "react";

interface PasswordInputProps
  extends Omit<React.InputHTMLAttributes<HTMLInputElement>, "type"> {
  value?: string;
  onChange?: (e: React.ChangeEvent<HTMLInputElement>) => void;
}

export default function PasswordInput({
  className,
  ...props
}: PasswordInputProps): JSX.Element {
  const [showPassword, setShowPassword] = useState(false);

  return (
    <div className="relative">
      <Input
        className={className}
        type={showPassword ? "text" : "password"}
        {...props}
      />
      <Button
        className="absolute right-2 top-1/2 -translate-y-1/2 hover:bg-transparent p-1 h-auto"
        type="button"
        variant="ghost"
        onClick={() => setShowPassword(!showPassword)}
      >
        {showPassword ? (
          <EyeIcon className="h-4 w-4 text-gray-500" />
        ) : (
          <EyeOffIcon className="h-4 w-4 text-gray-500" />
        )}
      </Button>
    </div>
  );
}
