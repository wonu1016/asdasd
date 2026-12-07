import { useState } from "react";
import {
  Box,
  Button,
  Flex,
  Heading,
  Icon,
  IconButton,
  Separator,
  Stack,
} from "@chakra-ui/react";
import { Link as RouterLink } from "react-router";
import {
  LuLayoutDashboard,
  LuLogIn,
  LuPanelLeftClose,
  LuPanelLeftOpen,
} from "react-icons/lu";
import { ThemeMenu } from "~/components/molecules/ThemeMenu";
import {
  SidebarNavItem,
  type SidebarNavItemProps,
} from "~/components/molecules/SidebarNavItem";

export interface SidebarProps {
  title?: string;
  items?: SidebarNavItemProps[];
}

const DEFAULT_NAV_ITEMS: SidebarNavItemProps[] = [
  { to: "/", label: "대시보드", icon: LuLayoutDashboard },
];

export function Sidebar({
  title = "DEVLOG",
  items = DEFAULT_NAV_ITEMS,
}: SidebarProps) {
  const [collapsed, setCollapsed] = useState(false);

  return (
    <Flex
      as="aside"
      direction="column"
      w={collapsed ? "64px" : "240px"}
      shrink={0}
      h="100vh"
      position="sticky"
      top={0}
      borderRight="1px solid"
      borderColor="border"
      bg="bg.subtle"
      px={collapsed ? 2 : 3}
      py={4}
      transition="width 0.2s ease"
      overflow="hidden"
    >
      {/* 상단 툴 타이틀 + 접기 버튼 */}
      <Flex
        align="center"
        justify={collapsed ? "center" : "space-between"}
        px={collapsed ? 0 : 2}
        mb={4}
      >
        {!collapsed && (
          <Heading size="sm" letterSpacing="tight" truncate>
            {title}
          </Heading>
        )}
        <IconButton
          variant="ghost"
          size="xs"
          aria-label={collapsed ? "사이드바 펼치기" : "사이드바 접기"}
          title={collapsed ? "사이드바 펼치기" : "사이드바 접기"}
          onClick={() => setCollapsed((prev) => !prev)}
        >
          <Icon
            as={collapsed ? LuPanelLeftOpen : LuPanelLeftClose}
            boxSize={4}
          />
        </IconButton>
      </Flex>

      {/* 네비게이션 메뉴 */}
      <Stack as="nav" gap={1} flex="1" overflowY="auto">
        {items.map((item) => (
          <SidebarNavItem key={item.to} {...item} collapsed={collapsed} />
        ))}
      </Stack>

      {/* 하단 계정/테마 영역 */}
      <Box pt={3}>
        <Separator mb={3} borderColor="border" />
        <Flex
          direction={collapsed ? "column" : "row"}
          align="center"
          justify={collapsed ? "center" : "space-between"}
          gap={collapsed ? 2 : 0}
          px={collapsed ? 0 : 1}
        >
          {collapsed ? (
            <IconButton
              asChild
              variant="outline"
              size="xs"
              aria-label="로그인"
              title="로그인"
            >
              <RouterLink to="/login">
                <Icon as={LuLogIn} boxSize={3.5} />
              </RouterLink>
            </IconButton>
          ) : (
            <Button asChild variant="outline" size="xs" gap={1.5}>
              <RouterLink to="/login">
                <Icon as={LuLogIn} boxSize={3.5} />
                로그인
              </RouterLink>
            </Button>
          )}
          <ThemeMenu collapsed={collapsed} />
        </Flex>
      </Box>
    </Flex>
  );
}
