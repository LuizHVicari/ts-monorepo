import { JSX } from "react";

type Props = {
  children?: React.ReactNode;
};

export default function AuthLayout({ children }: Props): JSX.Element {
  return (
    <div className="h-screen w-screen flex items-center justify-center">
      {children}
    </div>
  );
}
