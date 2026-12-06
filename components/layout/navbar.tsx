"use client";
import { HugeiconsIcon } from "@hugeicons/react";
import { Input } from "../ui/input";
import {
  Bell,
  Moon02Icon,
  SearchIcon,
  Sun03Icon,
} from "@hugeicons/core-free-icons";
import { Button } from "../ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "../ui/avatar";
import { useSession } from "@/lib/auth-client";
import { Switch } from "../ui/switch";
import { useTheme } from "next-themes";

const Navbar = () => {
  const { data } = useSession();
  const { resolvedTheme, setTheme } = useTheme();
  const isDark = resolvedTheme === "dark";
  return (
    <nav className="flex items-center justify-between gap-4 px-4 sm:px-6 py-4 bg-sidebar border-b w-full">
      <div className="flex items-center relative flex-1 max-w-lg">
        <HugeiconsIcon
          icon={SearchIcon}
          className="absolute left-4"
          size={16}
        />
        <Input placeholder="Search anything..." className="pl-10 h-11" />
      </div>
      <div className="flex items-center gap-3">
        <Switch
          size="lg"
          checked={isDark}
          onCheckedChange={(checked) => setTheme(checked ? "dark" : "light")}
          aria-label="Toggle theme"
          thumbContent={
            isDark ? (
              <HugeiconsIcon
                icon={Moon02Icon}
                className="size-3 text-foreground"
              />
            ) : (
              <HugeiconsIcon
                icon={Sun03Icon}
                className="size-3 text-foreground"
              />
            )
          }
        />
        <Button variant={"ghost"} size={"icon-lg"}>
          <HugeiconsIcon icon={Bell} />
        </Button>
        <Avatar className="size-9">
          <AvatarImage src={data?.user.image ?? undefined} />
          <AvatarFallback>{data?.user.name?.[0] ?? "U"}</AvatarFallback>
        </Avatar>
      </div>
    </nav>
  );
};

export default Navbar;
