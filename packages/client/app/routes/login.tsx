import type { Route } from "./+types/login";
import { AuthLayout } from "~/components/templates/AuthLayout";
import { LoginForm } from "~/components/organisms/LoginForm";

export function meta({}: Route.MetaArgs) {
  return [
    { title: "로그인" },
    { name: "description", content: "GitHub 계정으로 로그인하세요." },
  ];
}

export default function LoginPage() {
  const handleGitHubLogin = () => {
    // TODO: GitHub OAuth 로그인 연동
    console.log("github login");
  };

  return (
    <AuthLayout>
      <LoginForm onGitHubLogin={handleGitHubLogin} />
    </AuthLayout>
  );
}
