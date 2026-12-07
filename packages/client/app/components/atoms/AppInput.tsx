import { Input, type InputProps } from "@chakra-ui/react";

export type AppInputProps = InputProps;

export function AppInput(props: AppInputProps) {
  return <Input {...props} />;
}
