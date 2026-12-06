"use client";

import { authClient, useSession } from "@/lib/auth-client";
import { Avatar, AvatarFallback, AvatarImage } from "../ui/avatar";
import { Button } from "../ui/button";
import AppLogo from "../ui/logo";
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
} from "../ui/sidebar";
import { HugeiconsIcon } from "@hugeicons/react";
import {
  AccessibilityIcon,
  BellDotIcon,
  BookBookmark01Icon,
  Calendar02Icon,
  Chart01Icon,
  CheckmarkSquare02Icon,
  Home04Icon,
  LockIcon,
  LogOutIcon,
  PaintBoardIcon,
  PreferenceVerticalIcon,
  Target01Icon,
  TimerIcon,
  UserCircleIcon,
} from "@hugeicons/core-free-icons";
import { usePathname, useRouter } from "next/navigation";
import { ReactNode, useState } from "react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogTitle,
  DialogTrigger,
} from "../ui/dialog";
import AccountPanel from "@/modules/settings/account-panel";
import Link from "next/link";

const SettingsDialog = ({ children }: { children: ReactNode }) => {
  const [activeTab, setActiveTab] = useState("general");
  const router = useRouter();

  const tabs = [
    {
      icon: PreferenceVerticalIcon,
      label: "General",
      key: "general",
      component: () => <h1>General</h1>,
    },
    {
      icon: PaintBoardIcon,
      label: "Appearance",
      key: "appearance",
      component: () => <h1>Appearance</h1>,
    },
    {
      icon: UserCircleIcon,
      label: "Account",
      key: "account",
      component: AccountPanel,
    },
    {
      icon: LockIcon,
      label: "Privacy",
      key: "privacy",
      component: () => <h1>Privacy</h1>,
    },
    {
      icon: AccessibilityIcon,
      label: "Accessibility",
      key: "accessibility",
      component: () => <h1>Accessibiity</h1>,
    },
  ];

  const currentTab = tabs.find((t) => t.key === activeTab) ?? tabs[0];
  const ActiveComponent = currentTab.component;

  async function logout() {
    await authClient.signOut();
    router.replace("/auth");
  }
  return (
    <Dialog>
      <DialogTrigger asChild>{children}</DialogTrigger>

      <DialogContent className="p-0 overflow-hidden sm:max-w-3xl h-[550px] flex flex-col md:flex-row gap-0">
        <DialogTitle className="sr-only">Settings</DialogTitle>
        <DialogDescription className="sr-only">
          Manage your account settings and preferences.
        </DialogDescription>

        <aside className="w-full md:w-60 bg-muted/40 border-b md:border-b-0 md:border-r p-4 flex flex-col justify-between shrink-0">
          <nav className="flex md:flex-col gap-1 overflow-x-auto flex-1">
            {tabs.map((tab) => {
              const isActive = activeTab === tab.key;
              return (
                <Button
                  key={tab.key}
                  variant={isActive ? "default" : "ghost"}
                  onClick={() => setActiveTab(tab.key)}
                  className="justify-start rounded-xl"
                >
                  <HugeiconsIcon icon={tab.icon} size={18} />
                  {tab.label}
                </Button>
              );
            })}
          </nav>

          <div className="hidden md:block pt-3 border-t">
            <Button
              variant="destructive"
              size="lg"
              className="w-full justify-start gap-2"
              onClick={logout}
            >
              <HugeiconsIcon icon={LogOutIcon} size={16} />
              Logout
            </Button>
          </div>
        </aside>

        <main className="flex-1 p-6 overflow-y-auto">
          <h2 className="text-lg font-semibold capitalize">
            {activeTab} Settings
          </h2>
          <p className="text-sm text-muted-foreground mb-8">
            Configure your {activeTab} preferences here.
          </p>
          <ActiveComponent />
        </main>
      </DialogContent>
    </Dialog>
  );
};

const AppSidebar = () => {
  const { data } = useSession();
  const pathname = usePathname();

  const navLinks = [
    { icon: Home04Icon, label: "Home", href: "/app" },
    { icon: TimerIcon, label: "Tracking", href: "/tracking" },
    { icon: Calendar02Icon, label: "Logs", href: "/logs" },
    { icon: CheckmarkSquare02Icon, label: "Tasks", href: "/tasks" },
    { icon: Target01Icon, label: "Goals & Habits", href: "/goals" },
    { icon: Chart01Icon, label: "Analytics", href: "/analytics" },
    { icon: BookBookmark01Icon, label: "Journal", href: "/journal" },
    { icon: BellDotIcon, label: "Reminders", href: "/reminders" },
  ];

  return (
    <Sidebar>
      <SidebarHeader>
        <AppLogo showTitle />
      </SidebarHeader>
      <SidebarContent>
        <SidebarGroup>
          <SidebarMenu>
            {navLinks.map((link, i) => (
              <SidebarMenuItem key={i}>
                <SidebarMenuButton
                  asChild
                  size="lg"
                  isActive={pathname.startsWith(link.href)}
                >
                  <Link href={link.href}>
                    <HugeiconsIcon icon={link.icon} />
                    {link.label}
                  </Link>
                </SidebarMenuButton>
              </SidebarMenuItem>
            ))}
          </SidebarMenu>
        </SidebarGroup>
      </SidebarContent>
      <SidebarFooter>
        <SettingsDialog>
          <Button
            size="lg"
            variant="ghost"
            className="flex items-center justify-between w-full px-2"
          >
            <div className="flex items-center gap-2 flex-1 min-w-0">
              <Avatar className="size-7">
                <AvatarImage src={data?.user.image ?? undefined} />
                <AvatarFallback>{data?.user.name?.[0] ?? "U"}</AvatarFallback>
              </Avatar>
              <span className="truncate text-left text-sm">
                {data?.user.name}
              </span>
            </div>
            <HugeiconsIcon
              icon={PreferenceVerticalIcon}
              size={18}
              className="shrink-0 text-muted-foreground"
            />
          </Button>
        </SettingsDialog>
      </SidebarFooter>
    </Sidebar>
  );
};

export default AppSidebar;
