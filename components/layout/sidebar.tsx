"use client";
import { useSession } from "@/lib/auth-client";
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
  BellDotIcon,
  BookBookmark01Icon,
  Calendar02Icon,
  Chart01Icon,
  CheckmarkSquare02Icon,
  Home04Icon,
  PreferenceVerticalIcon,
  Target01Icon,
  TimerIcon,
} from "@hugeicons/core-free-icons";
import { usePathname } from "next/navigation";

const AppSidebar = () => {
  const { data } = useSession();

  const navLinks = [
    {
      icon: Home04Icon,
      label: "Home",
      href: "/app",
    },
    {
      icon: TimerIcon,
      label: "Tracking",
      href: "/tracking",
    },
    {
      icon: Calendar02Icon,
      label: "Logs",
      href: "/logs",
    },
    {
      icon: CheckmarkSquare02Icon,
      label: "Tasks",
      href: "/tasks",
    },
    {
      icon: Target01Icon,
      label: "Goals & Habits",
      href: "/goals",
    },
    {
      icon: Chart01Icon,
      label: "Analytics",
      href: "/analytics",
    },
    {
      icon: BookBookmark01Icon,
      label: "Journal",
      href: "/journal",
    },
    {
      icon: BellDotIcon,
      label: "Reminders",
      href: "/reminders",
    },
  ];

  const pathname = usePathname();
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
                  size={"lg"}
                  isActive={pathname.startsWith(link.href)}
                >
                  <HugeiconsIcon icon={link.icon} /> {link.label}
                </SidebarMenuButton>
              </SidebarMenuItem>
            ))}
          </SidebarMenu>
        </SidebarGroup>
      </SidebarContent>
      <SidebarFooter>
        <Button
          size={"lg"}
          variant={"ghost"}
          className="flex items-center justify-between"
        >
          <div className="flex items-center gap-1 flex-1">
            <Avatar>
              <AvatarImage src={data?.user.image ?? undefined} />
              <AvatarFallback>{data?.user.name[0]}</AvatarFallback>
            </Avatar>
            <span className="w-full overflow-hidden text-left text-ellipsis">
              {data?.user.name}
            </span>
          </div>
          <HugeiconsIcon icon={PreferenceVerticalIcon} size={18} />
        </Button>
      </SidebarFooter>
    </Sidebar>
  );
};

export default AppSidebar;
