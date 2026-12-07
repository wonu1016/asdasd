import { Heading, Stack, Text } from "@chakra-ui/react";
import type { Route } from "./+types/home";
import { ToolLayout } from "~/components/templates/ToolLayout";

export function meta({}: Route.MetaArgs) {
  return [
    { title: "devlog" },
    { name: "description", content: "devlog" },
  ];
}

export default function Home() {
  return (
    <ToolLayout>
      <Stack gap={2}>
        <Heading size="lg">대시보드</Heading>
        <Text color="fg.muted" fontSize="sm">
          대시보드임        
        </Text>
      </Stack>
    </ToolLayout>
  );
}
