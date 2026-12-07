import { Box, Button, Flex, Icon } from "@chakra-ui/react";
import type { ReactNode } from "react";
import { LuArrowLeft } from "react-icons/lu";
import { Link as RouterLink } from "react-router";

export interface AuthLayoutProps {
  children: ReactNode;
}

export function AuthLayout({ children }: AuthLayoutProps) {
  return (
    <Flex
      position="relative"
      minH="100vh"
      bg="bg"
      align="center"
      justify="center"
      px={4}
      py={8}
    >
      <Box position="absolute" top={4} left={4}>
        <Button asChild variant="ghost" size="sm" gap={1.5}>
          <RouterLink to="/">
            <Icon as={LuArrowLeft} boxSize={4} />
            홈으로
          </RouterLink>
        </Button>
      </Box>
      {children}
    </Flex>
  );
}
