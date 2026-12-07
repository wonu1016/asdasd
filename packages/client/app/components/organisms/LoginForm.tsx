import { Card, Icon, Stack } from "@chakra-ui/react";
import { LuGithub } from "react-icons/lu";
import { AppButton } from "~/components/atoms/AppButton";

export interface LoginFormProps {
  onGitHubLogin?: () => void | Promise<void>;
  isLoading?: boolean;
}

export function LoginForm({
  onGitHubLogin,
  isLoading = false,
}: LoginFormProps) {
  return (
    <Card.Root w="full" maxW="sm" variant="outline">
      <Card.Header textAlign="center">
        <Card.Title fontSize="xl">로그인</Card.Title>
        <Card.Description>GitHub 계정으로 계속하세요.</Card.Description>
      </Card.Header>
      <Card.Body>
        <Stack gap={3}>
          <AppButton
            type="button"
            variant="solid"
            w="full"
            loading={isLoading}
            onClick={onGitHubLogin}
          >
            <Icon as={LuGithub} boxSize={4} />
            GitHub로 로그인
          </AppButton>
        </Stack>
      </Card.Body>
    </Card.Root>
  );
}
