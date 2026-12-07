import { Box, Flex } from "@chakra-ui/react";
import type { ReactNode } from "react";
import { Sidebar, type SidebarProps } from "~/components/organisms/Sidebar";

export interface ToolLayoutProps {
  children: ReactNode;
  sidebarProps?: SidebarProps;
}

export function ToolLayout({ children, sidebarProps }: ToolLayoutProps) {
  return (
    <Flex minH="100vh" bg="bg">
      <Sidebar {...sidebarProps} />
      <Box as="main" flex="1" p={6} overflowY="auto">
        {children}
      </Box>
    </Flex>
  );
}
