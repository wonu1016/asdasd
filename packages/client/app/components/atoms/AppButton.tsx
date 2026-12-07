import { Button, type ButtonProps } from "@chakra-ui/react";

export type AppButtonProps = ButtonProps;

export function AppButton({ children, ...props }: AppButtonProps) {
  return <Button {...props}>{children}</Button>;
}
