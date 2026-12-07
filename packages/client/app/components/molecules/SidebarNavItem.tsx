import { Flex, Icon, Text } from "@chakra-ui/react";
import { Link as RouterLink, useLocation } from "react-router";
import type { ElementType } from "react";

export interface SidebarNavItemProps {
  to: string;
  label: string;
  icon: ElementType;
  collapsed?: boolean;
}

export function SidebarNavItem({
  to,
  label,
  icon,
  collapsed = false,
}: SidebarNavItemProps) {
  const { pathname } = useLocation();
  const isActive = pathname === to;

  return (
    <RouterLink
      to={to}
      title={collapsed ? label : undefined}
      style={{ textDecoration: "none", width: "100%" }}
    >
      <Flex
        align="center"
        justify={collapsed ? "center" : "flex-start"}
        gap={3}
        px={collapsed ? 2 : 3}
        py={2}
        borderRadius="md"
        fontSize="sm"
        fontWeight={isActive ? "semibold" : "medium"}
        bg={isActive ? "bg.emphasized" : "transparent"}
        color={isActive ? "fg" : "fg.muted"}
        _hover={{ bg: "bg.muted", color: "fg" }}
        transition="background 0.15s"
      >
        <Icon as={icon} boxSize={4} flexShrink={0} />
        {!collapsed && <Text truncate>{label}</Text>}
      </Flex>
    </RouterLink>
  );
}
