import { Field } from "@chakra-ui/react";
import { AppInput, type AppInputProps } from "~/components/atoms/AppInput";

export interface FormFieldProps extends AppInputProps {
  label: string;
  errorText?: string;
}

export function FormField({ label, errorText, ...inputProps }: FormFieldProps) {
  return (
    <Field.Root invalid={Boolean(errorText)}>
      <Field.Label>{label}</Field.Label>
      <AppInput {...inputProps} />
      {errorText && <Field.ErrorText>{errorText}</Field.ErrorText>}
    </Field.Root>
  );
}
