import Navbar from "@/components/layout/navbar";
import AppSidebar from "@/components/layout/sidebar";
import { SidebarProvider } from "@/components/ui/sidebar";
import { ReactNode } from "react";

export default function AppLayout({ children }: { children: ReactNode }) {
  return (
    <SidebarProvider>
      <main className="flex w-dvw min-h-screen">
        <AppSidebar />
        <div className="flex-1 flex flex-col w-full">
          <Navbar />
          {children}
        </div>
      </main>
    </SidebarProvider>
  );
}
