"use client";

import {
  ClientOnly,
  Icon,
  IconButton,
  Menu,
  Portal,
  Skeleton,
} from "@chakra-ui/react";
import { useTheme } from "next-themes";
import { LuCheck, LuMonitor, LuMoon, LuSun } from "react-icons/lu";

const THEME_OPTIONS = [
  { value: "light", label: "라이트", icon: LuSun },
  { value: "dark", label: "블랙", icon: LuMoon },
  { value: "system", label: "시스템", icon: LuMonitor },
] as const;

export interface ThemeMenuProps {
  collapsed?: boolean;
}

export function ThemeMenu({ collapsed = false }: ThemeMenuProps) {
  const { theme = "system", setTheme } = useTheme();
  const current =
    THEME_OPTIONS.find((opt) => opt.value === theme) ?? THEME_OPTIONS[2];

  return (
    <ClientOnly fallback={<Skeleton h="8" w="8" borderRadius="md" />}>
      <Menu.Root
        positioning={{ placement: collapsed ? "right-end" : "top-end" }}
      >
        <Menu.Trigger asChild>
          <IconButton
            variant="outline"
            size="xs"
            aria-label={`테마 변경 (${current.label})`}
            title={`테마: ${current.label}`}
          >
            <Icon as={current.icon} boxSize={3.5} />
          </IconButton>
        </Menu.Trigger>
        <Portal>
          <Menu.Positioner>
            <Menu.Content minW="130px">
              <Menu.RadioItemGroup
                value={theme}
                onValueChange={(e) => setTheme(e.value)}
              >
                {THEME_OPTIONS.map((opt) => (
                  <Menu.RadioItem key={opt.value} value={opt.value}>
                    <Icon as={opt.icon} boxSize={3.5} />
                    {opt.label}
                    <Menu.ItemIndicator>
                      <LuCheck />
                    </Menu.ItemIndicator>
                  </Menu.RadioItem>
                ))}
              </Menu.RadioItemGroup>
            </Menu.Content>
          </Menu.Positioner>
        </Portal>
      </Menu.Root>
    </ClientOnly>
  );
}
