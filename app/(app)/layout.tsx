import AppSidebar from "@/components/layout/sidebar";
import { SidebarProvider } from "@/components/ui/sidebar";
import { ReactNode } from "react";

export default function AppLayout({ children }: { children: ReactNode }) {
  return (
    <SidebarProvider>
      <main className="flex">
        <AppSidebar />
        <div className="flex-1">{children}</div>
      </main>
    </SidebarProvider>
  );
}
