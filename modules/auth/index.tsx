"use client";
import { Button } from "@/components/ui/button";
import AppLogo from "@/components/ui/logo";
import { authClient } from "@/lib/auth-client";
import { GithubIcon, GoogleIcon } from "@hugeicons/core-free-icons";
import { HugeiconsIcon } from "@hugeicons/react";

const AuthPage = () => {
  async function authSocial(social: "google" | "github") {
    await authClient.signIn.social({
      provider: social,
      callbackURL: "/app",
      errorCallbackURL: "/auth",
    });
  }
  return (
    <div className="gap-2 flex-1 h-full flex items-center justify-center flex-col">
      <AppLogo />
      <h2 className="font-heading text-2xl mt-4">Sign in to your account</h2>
      <p className="text-sm text-muted-foreground">
        Authenticate your account to get started.
      </p>

      <div className="space-y-4 mt-4">
        <Button
          className="w-full"
          size={"lg"}
          type="button"
          onClick={() => authSocial("google")}
        >
          <HugeiconsIcon icon={GoogleIcon} /> Sign In with Google
        </Button>
        <Button
          variant={"outline"}
          className="w-full"
          size={"lg"}
          type="button"
          onClick={() => authSocial("github")}
        >
          <HugeiconsIcon icon={GithubIcon} /> Sign In with GitHub
        </Button>
      </div>
      <div className="flex items-center justify-center mt-2">
        <p className="text-center text-xs text-muted-foreground">
          Choose your preferred authentication method to continue.
        </p>
      </div>
    </div>
  );
};

export default AuthPage;
